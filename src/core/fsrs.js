(function () {
  // FSRS-4.5 inspired weights (documented open spaced-repetition scheduler)
  const FSRS_W = [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61];
  const LEITNER_INTERVALS_DAYS = [1, 2, 4, 7, 14, 30];

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  class FSRSScheduler {
    constructor(requestRetention = 0.9) {
      this.requestRetention = requestRetention;
    }

    createCard(front, back, deck = 'General', tags = []) {
      const now = Date.now();
      return {
        id: 'card_' + now + '_' + Math.random().toString(36).slice(2, 7),
        front,
        back,
        deck,
        tags,
        stability: 0,
        difficulty: 5.0,
        elapsedDays: 0,
        scheduledDays: 0,
        reps: 0,
        lapses: 0,
        leitnerBox: 1,
        state: 'new', // new, learning, review, relearning
        dueAt: now,
        lastReviewedAt: null
      };
    }

    retrievability(elapsedDays, stability) {
      if (!stability || stability <= 0) return 0;
      return Math.pow(1 + elapsedDays / (9 * stability), -1);
    }

    nextIntervalDays(stability) {
      const ivl = Math.round(9 * stability * (1 / this.requestRetention - 1));
      return Math.max(1, Math.min(365, ivl));
    }

    /**
     * rating: 1=Again, 2=Hard, 3=Good, 4=Easy
     */
    review(card, rating, nowMs = Date.now()) {
      const r = clamp(Math.round(rating), 1, 4);
      const updated = Object.assign({}, card);
      const elapsedDays = updated.lastReviewedAt
        ? Math.max(0, (nowMs - updated.lastReviewedAt) / 86400000)
        : 0;
      updated.elapsedDays = Math.round(elapsedDays * 100) / 100;
      updated.reps += 1;
      updated.lastReviewedAt = nowMs;

      if (updated.state === 'new' || updated.stability <= 0) {
        updated.stability = FSRS_W[r - 1];
        updated.difficulty = clamp(FSRS_W[4] - (r - 3) * FSRS_W[5], 1, 10);
        if (r === 1) {
          updated.state = 'learning';
          updated.lapses += 1;
          updated.scheduledDays = 0.01; // ~15 min
          updated.leitnerBox = 1;
        } else {
          updated.state = 'review';
          updated.scheduledDays = this.nextIntervalDays(updated.stability);
          updated.leitnerBox = r === 4 ? 3 : 2;
        }
      } else {
        const R = this.retrievability(elapsedDays, updated.stability);
        updated.difficulty = clamp(updated.difficulty - FSRS_W[6] * (r - 3), 1, 10);
        if (r === 1) {
          updated.lapses += 1;
          updated.state = 'relearning';
          updated.stability = Math.max(0.2, FSRS_W[11] * Math.pow(updated.difficulty, -FSRS_W[12]) * (Math.pow(updated.stability + 1, FSRS_W[13]) - 1));
          updated.scheduledDays = 0.01;
          updated.leitnerBox = 1;
        } else {
          const hardPenalty = r === 2 ? FSRS_W[15] : 1;
          const easyBonus = r === 4 ? FSRS_W[16] : 1;
          const growth = 1 + Math.exp(FSRS_W[8]) * (11 - updated.difficulty) * Math.pow(updated.stability, -FSRS_W[9]) * (Math.exp((1 - R) * FSRS_W[10]) - 1) * hardPenalty * easyBonus;
          updated.stability = Math.round(updated.stability * growth * 100) / 100;
          updated.state = 'review';
          updated.scheduledDays = this.nextIntervalDays(updated.stability);
          updated.leitnerBox = clamp(updated.leitnerBox + (r === 4 ? 2 : 1), 1, LEITNER_INTERVALS_DAYS.length);
        }
      }

      updated.dueAt = nowMs + Math.round(updated.scheduledDays * 86400000);
      return updated;
    }

    previewIntervals(card, nowMs = Date.now()) {
      return {
        1: this.review(card, 1, nowMs).scheduledDays,
        2: this.review(card, 2, nowMs).scheduledDays,
        3: this.review(card, 3, nowMs).scheduledDays,
        4: this.review(card, 4, nowMs).scheduledDays
      };
    }

    leitnerNextDays(box) {
      return LEITNER_INTERVALS_DAYS[clamp(box, 1, LEITNER_INTERVALS_DAYS.length) - 1];
    }
  }

  const fsrsScheduler = new FSRSScheduler(0.9);
  if (typeof module !== 'undefined' && module.exports) module.exports = { FSRSScheduler, fsrsScheduler, LEITNER_INTERVALS_DAYS };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.FSRSScheduler = FSRSScheduler; window.AirBrain.fsrsScheduler = fsrsScheduler; }
})();
