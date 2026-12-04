(function () {
  const DIFFICULTY_MODES = {
    beginner: { label: 'Beginner', baseLevel: 1, minLevel: 1, maxLevel: 4, stepUp: 0.4, stepDown: 0.6 },
    intermediate: { label: 'Intermediate', baseLevel: 3, minLevel: 1, maxLevel: 7, stepUp: 0.5, stepDown: 0.5 },
    advanced: { label: 'Advanced', baseLevel: 5, minLevel: 2, maxLevel: 10, stepUp: 0.6, stepDown: 0.45 },
    expert: { label: 'Expert', baseLevel: 7, minLevel: 4, maxLevel: 12, stepUp: 0.7, stepDown: 0.4 },
    custom: { label: 'Custom', baseLevel: 3, minLevel: 1, maxLevel: 12, stepUp: 0.5, stepDown: 0.5 }
  };

  class AdaptiveDifficultyEngine {
    constructor() {
      this.states = {};
    }

    loadStates(saved) {
      if (saved && typeof saved === 'object') this.states = JSON.parse(JSON.stringify(saved));
    }

    exportStates() {
      return JSON.parse(JSON.stringify(this.states));
    }

    getState(gameId, mode = 'intermediate', customLevel = null) {
      const cfg = DIFFICULTY_MODES[mode] || DIFFICULTY_MODES.intermediate;
      if (!this.states[gameId]) {
        this.states[gameId] = {
          gameId,
          mode,
          level: customLevel || cfg.baseLevel,
          consecutiveCorrect: 0,
          consecutiveErrors: 0,
          recentAccuracies: [],
          recentReactionMs: [],
          errorPatterns: { omission: 0, commission: 0, timeout: 0, order: 0 },
          sessionsCompleted: 0,
          bestLevel: customLevel || cfg.baseLevel,
          bestNormalizedScore: 0
        };
      }
      const s = this.states[gameId];
      if (mode && s.mode !== mode) {
        s.mode = mode;
        if (mode === 'custom' && customLevel) s.level = Math.max(1, Math.min(12, Number(customLevel)));
        else s.level = Math.max(cfg.minLevel, Math.min(cfg.maxLevel, s.level || cfg.baseLevel));
      }
      return s;
    }

    /**
     * Updates difficulty state after a trial or session based on accuracy,
     * response time, recall duration, consecutive correct answers, error patterns, and history.
     */
    recordPerformance(gameId, metrics) {
      const {
        accuracy = 0, // 0..1
        avgReactionMs = 1500,
        targetReactionMs = 2000,
        recallDurationMs = 0,
        streak = 0,
        errorType = null,
        mode = 'intermediate',
        customFixed = false
      } = metrics || {};

      const cfg = DIFFICULTY_MODES[mode] || DIFFICULTY_MODES.intermediate;
      const state = this.getState(gameId, mode);
      state.sessionsCompleted += 1;
      state.recentAccuracies.push(accuracy);
      if (state.recentAccuracies.length > 12) state.recentAccuracies.shift();
      if (avgReactionMs > 0) {
        state.recentReactionMs.push(avgReactionMs);
        if (state.recentReactionMs.length > 12) state.recentReactionMs.shift();
      }
      if (errorType && state.errorPatterns[errorType] !== undefined) {
        state.errorPatterns[errorType] += 1;
      }

      if (accuracy >= 0.85) {
        state.consecutiveCorrect = Math.max(state.consecutiveCorrect + 1, streak > 0 ? 1 : 0);
        state.consecutiveErrors = 0;
      } else if (accuracy < 0.6) {
        state.consecutiveErrors += 1;
        state.consecutiveCorrect = 0;
      } else {
        state.consecutiveErrors = 0;
      }

      const prevLevel = state.level;
      let delta = 0;
      if (!customFixed) {
        const speedBonus = avgReactionMs > 0 && avgReactionMs < targetReactionMs * 0.85 ? 0.2 : 0;
        const streakBonus = state.consecutiveCorrect >= 2 ? 0.25 : 0;
        const rollingAvg = state.recentAccuracies.reduce((a, b) => a + b, 0) / state.recentAccuracies.length;

        if (accuracy >= 0.85 && rollingAvg >= 0.78) {
          delta = cfg.stepUp + speedBonus + streakBonus;
        } else if (accuracy < 0.55 || state.consecutiveErrors >= 2) {
          delta = -(cfg.stepDown + (accuracy < 0.35 ? 0.35 : 0));
        } else if (accuracy >= 0.75 && speedBonus > 0) {
          delta = 0.2;
        }
        state.level = Math.round(Math.max(cfg.minLevel, Math.min(cfg.maxLevel, state.level + delta)) * 10) / 10;
      }

      // Normalized task-specific proficiency index (0-100) — never a raw cross-task IQ score
      const speedFactor = avgReactionMs > 0 ? Math.min(1.15, targetReactionMs / Math.max(250, avgReactionMs)) : 1.0;
      const levelWeight = 0.55 + (state.level / 12) * 0.45;
      const normalizedScore = Math.round(Math.min(100, Math.max(0, accuracy * 100 * levelWeight * Math.min(1.05, speedFactor))));

      if (state.level > state.bestLevel) state.bestLevel = state.level;
      if (normalizedScore > state.bestNormalizedScore) state.bestNormalizedScore = normalizedScore;

      return {
        previousLevel: prevLevel,
        newLevel: state.level,
        delta: Math.round((state.level - prevLevel) * 10) / 10,
        normalizedScore,
        state
      };
    }

    /**
     * Converts current numeric level (1..12) into concrete task parameters
     */
    getParameters(level = 3) {
      const L = Math.max(1, Math.min(12, Math.round(level)));
      return {
        level: L,
        nBack: Math.min(5, Math.max(1, Math.floor((L + 1) / 2))),
        sequenceLength: Math.min(15, 3 + L),
        objectCount: Math.min(20, 4 + L),
        gridSize: L <= 2 ? 3 : L <= 5 ? 4 : L <= 8 ? 5 : 6,
        exposureMs: Math.max(450, 2200 - L * 145),
        distractors: Math.min(18, 2 + Math.floor(L * 1.4)),
        recallDelaySec: Math.min(45, 3 + L * 2),
        timeLimitSec: Math.max(25, 95 - L * 5),
        patternComplexity: Math.min(5, Math.ceil(L / 2.4)),
        trials: Math.min(24, 8 + L)
      };
    }
  }

  const adaptiveEngine = new AdaptiveDifficultyEngine();
  if (typeof module !== 'undefined' && module.exports) module.exports = { AdaptiveDifficultyEngine, adaptiveEngine, DIFFICULTY_MODES };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.AdaptiveDifficultyEngine = AdaptiveDifficultyEngine; window.AirBrain.adaptiveEngine = adaptiveEngine; window.AirBrain.DIFFICULTY_MODES = DIFFICULTY_MODES; }
})();
