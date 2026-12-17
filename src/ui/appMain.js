(function () {
  if (typeof window === 'undefined') return;

  function bootAirBrain() {
    const AB = window.AirBrain;
    if (!AB) return;

    const NAV_ITEMS = [
      { id: 'home', label: 'Home', icon: '🏠' },
      { id: 'play', label: 'Play', icon: '🎮' },
      { id: 'workout', label: 'Daily Workout', icon: '📅' },
      { id: 'academy', label: 'Academy', icon: '🎓' },
      { id: 'palace', label: 'Palace', icon: '🏛️' },
      { id: 'study', label: 'Study Tools', icon: '📚' },
      { id: 'research', label: 'Research', icon: '🔬' },
      { id: 'challenges', label: 'Challenges', icon: '🏆' },
      { id: 'progress', label: 'Progress', icon: '📈' },
      { id: 'profile', label: 'Profile', icon: '⚙️' }
    ];

    function defaultState() {
      const starterCards = [
        AB.fsrsScheduler.createCard('What does the Testing Effect (Roediger & Karpicke, 2006) show?', 'Active retrieval practice produces stronger long-term retention than repeated passive reading.', 'Learning Science'),
        AB.fsrsScheduler.createCard('Major System digits: 0, 1, 2, 3, 4', '0=S/Z, 1=T/D, 2=N, 3=M, 4=R', 'Memory Systems'),
        AB.fsrsScheduler.createCard('What brain sleep stage actively consolidates declarative memories (Rasch & Born, 2013)?', 'Slow-Wave Sleep (SWS) reactivates hippocampal traces; REM helps stabilize them.', 'Neuroscience')
      ];
      return {
        profile: {
          name: 'Learner',
          ageGroup: 'adult',
          theme: 'light',
          xp: 0,
          level: 1,
          accessibility: { sound: true, reducedMotion: false, highContrast: false, dailyLimitMin: 30 }
        },
        games: JSON.parse(JSON.stringify(AB.GAMES_CATALOG)),
        papers: JSON.parse(JSON.stringify(AB.RESEARCH_PAPERS)),
        palaces: JSON.parse(JSON.stringify(AB.PREBUILT_PALACES)),
        flashcards: starterCards,
        sessions: [],
        baselines: [],
        academyMastery: {},
        realWorldLogs: [],
        errorLogs: [],
        conceptLinks: [{ a: 'Spaced Repetition', rel: 'strengthens', b: 'Long-Term Consolidation' }],
        achievements: [],
        adaptiveStates: {},
        ui: {
          tab: 'home',
          diffMode: 'intermediate',
          customLevel: 3,
          playFilter: { cat: 'all', ev: 'all', q: '' },
          activeProgramme: 'brain_30',
          workoutMinutes: 15,
          activeTechnique: 'method_of_loci',
          activePalace: 'palace_home',
          palaceRecall: null,
          activeStudyTool: 'srs_fsrs',
          showCardBack: false,
          studyNotes: '',
          researchQuery: '',
          researchTopic: 'all',
          mobileMenuOpen: false
        }
      };
    }

    let state = defaultState();
    let activeGameCtrl = null;
    let activeGameObj = null;
    let activeBaselineCtx = null;
    let gameStartTime = 0;
    let chartInstances = [];

    const appEl = document.getElementById('airbrain-app');

    function showToast(msg, kind = 'info') {
      const box = document.getElementById('ab-toast');
      if (!box) return;
      const colors = { info: 'bg-slate-900 text-white', ok: 'bg-emerald-600 text-white', warn: 'bg-amber-600 text-white', err: 'bg-rose-600 text-white' };
      box.textContent = msg;
      box.className = `fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg transition-opacity duration-200 ${colors[kind] || colors.info}`;
      box.style.opacity = '1';
      clearTimeout(box._tid);
      box._tid = setTimeout(() => { box.style.opacity = '0'; }, 3000);
    }

    function addXP(pts) {
      state.profile.xp += pts;
      state.profile.level = Math.max(1, Math.floor(state.profile.xp / 250) + 1);
    }

    function unlockAchievement(id) {
      if (!state.achievements.includes(id)) {
        state.achievements.push(id);
        const a = AB.ACHIEVEMENTS.find((x) => x.id === id);
        if (a) { addXP(a.xp); showToast(`🏅 Achievement Unlocked: ${a.title} (+${a.xp} XP)`, 'ok'); }
      }
    }

    function persist() {
      state.adaptiveStates = AB.adaptiveEngine.exportStates();
      AB.storage.save({
        profile: state.profile,
        palaces: state.palaces,
        flashcards: state.flashcards,
        sessions: state.sessions,
        baselines: state.baselines,
        academyMastery: state.academyMastery,
        realWorldLogs: state.realWorldLogs,
        errorLogs: state.errorLogs,
        conceptLinks: state.conceptLinks,
        achievements: state.achievements,
        adaptiveStates: state.adaptiveStates,
        papers: state.papers
      });
    }

    function applyThemeAndA11y() {
      const html = document.documentElement;
      const t = state.profile.theme;
      html.classList.toggle('dark', t === 'dark' || t === 'ocean');
      document.body.classList.toggle('reduce-motion', Boolean(state.profile.accessibility.reducedMotion));
      document.body.classList.toggle('high-contrast', Boolean(state.profile.accessibility.highContrast));
      AB.audioEngine.setEnabled(state.profile.accessibility.sound);
    }

    function render() {
      applyThemeAndA11y();
      chartInstances.forEach((ch) => { try { ch.destroy(); } catch (_) {} });
      chartInstances = [];

      const viewFn = AB.VIEWS[state.ui.tab] || AB.VIEWS.home;
      appEl.innerHTML = `
        <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          <header class="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
            <div class="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
              <button data-nav="home" class="flex items-center gap-2 font-black text-lg tracking-tight text-indigo-600 dark:text-indigo-400 shrink-0">
                <span>🧠</span><span>AirBrain</span>
              </button>
              <nav class="hidden lg:flex items-center gap-1 overflow-x-auto">
                ${NAV_ITEMS.map((it) => `<button data-nav="${it.id}" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${state.ui.tab === it.id ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}">${it.icon} ${it.label}</button>`).join('')}
              </nav>
              <div class="flex items-center gap-2">
                <a href="./index.html" class="text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0">← AirGames</a>
                <button id="hdr-theme" title="Toggle Dark Mode" class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm">${state.profile.theme === 'dark' ? '☀️' : '🌙'}</button>
                <button id="hdr-sound" title="Toggle Sound" class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm">${state.profile.accessibility.sound ? '🔊' : '🔇'}</button>
                <button id="hdr-menu" class="lg:hidden px-3 h-9 rounded-xl bg-indigo-600 text-white text-xs font-bold">Menu</button>
              </div>
            </div>
            ${state.ui.mobileMenuOpen ? `<div class="lg:hidden px-4 pb-3 grid grid-cols-2 sm:grid-cols-5 gap-1.5 border-t border-slate-200 dark:border-slate-800 pt-2.5 bg-white dark:bg-slate-900">
              ${NAV_ITEMS.map((it) => `<button data-nav="${it.id}" class="px-3 py-2 rounded-xl text-xs font-semibold text-left ${state.ui.tab === it.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}">${it.icon} ${it.label}</button>`).join('')}
            </div>` : ''}
          </header>

          <main class="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
            ${viewFn(state, AB)}
          </main>

          <footer class="border-t border-slate-200 dark:border-slate-800 py-5 px-4 text-center text-xs text-slate-500 space-y-1">
            <div class="font-bold text-slate-700 dark:text-slate-300">AirBrain — Train Your Brain. Master Your Memory.</div>
            <div>Made with ❤️ by Air • Local-first & scientifically grounded • Informal training platform, not a clinical or IQ diagnostic.</div>
          </footer>
        </div>

        <!-- Game Arena Modal -->
        <div id="game-modal" class="hidden fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
          <div id="game-modal-card" class="w-full max-w-2xl max-h-[94vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 space-y-4">
            <div class="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h2 id="gm-title" class="text-xl font-black"></h2>
                <div id="gm-meta" class="text-xs text-slate-500 mt-0.5"></div>
              </div>
              <div class="flex items-center gap-1.5">
                <button id="gm-pause" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold">Pause</button>
                <button id="gm-fs" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold">⛶</button>
                <button id="gm-close" class="px-3 py-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 text-xs font-bold">✕</button>
              </div>
            </div>
            <div id="gm-stage" class="min-h-[260px] flex flex-col justify-center"></div>
          </div>
        </div>

        <!-- Confirm Wipe Modal -->
        <div id="wipe-modal" class="hidden fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4">
          <div class="max-w-sm w-full p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 class="font-bold text-base">Delete All Local Data?</h3>
            <p class="text-xs text-slate-500">This permanently clears your sessions, flashcards, custom Memory Palaces, and settings from this browser.</p>
            <div class="flex justify-end gap-2">
              <button id="wipe-cancel" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">Cancel</button>
              <button id="wipe-confirm" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Delete Everything</button>
            </div>
          </div>
        </div>

        <div id="ab-toast" style="opacity:0" class="fixed bottom-5 right-5 z-50 pointer-events-none"></div>
      `;

      bindEvents();
      if (state.ui.tab === 'progress') renderCharts();
      if (state.ui.tab === 'study') bindDrawingCanvas();
    }

    function launchGame(gameId, baselineCtx = null) {
      const game = state.games.find((g) => g.id === Number(gameId));
      if (!game) return;
      const engineFn = AB.ENGINES[game.engine];
      if (!engineFn) { showToast('Game engine unavailable', 'err'); return; }

      if (activeGameCtrl && activeGameCtrl.destroy) activeGameCtrl.destroy();
      activeGameObj = game;
      activeBaselineCtx = baselineCtx;
      const modal = document.getElementById('game-modal');
      const stage = document.getElementById('gm-stage');
      const st = AB.adaptiveEngine.getState(game.id, state.ui.diffMode, state.ui.customLevel);
      const params = AB.adaptiveEngine.getParameters(st.level);

      document.getElementById('gm-title').textContent = `#${game.id} ${game.title}`;
      document.getElementById('gm-meta').textContent = `Level ${st.level} (${state.ui.diffMode}) • ${game.evidenceNote}`;
      modal.classList.remove('hidden');

      stage.innerHTML = `
        <div class="max-w-lg mx-auto text-center space-y-4 py-4">
          <div class="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-sm leading-relaxed">${game.instructions}</div>
          <div class="text-xs text-slate-500"><strong>Scientific Basis:</strong> ${game.evidenceNote}</div>
          <button id="gm-start-now" class="px-8 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md transition">Start Game ▶</button>
        </div>
      `;

      document.getElementById('gm-start-now').addEventListener('click', () => {
        AB.audioEngine.init();
        gameStartTime = Date.now();
        let isPaused = false;
        const pauseBtn = document.getElementById('gm-pause');
        pauseBtn.textContent = 'Pause';

        activeGameCtrl = engineFn(game, stage, {
          level: st.level,
          mode: state.ui.diffMode,
          params,
          audio: AB.audioEngine,
          onFinish(res) {
            if (activeGameCtrl && activeGameCtrl.destroy) activeGameCtrl.destroy();
            activeGameCtrl = null;
            const durationSec = Math.max(3, Math.round((Date.now() - gameStartTime) / 1000));
            const adapt = AB.adaptiveEngine.recordPerformance(game.id, {
              accuracy: res.accuracy,
              avgReactionMs: res.avgReactionMs || 1200,
              mode: state.ui.diffMode,
              customFixed: state.ui.diffMode === 'custom'
            });
            const xpEarned = Math.round(25 + adapt.normalizedScore * 0.5);
            addXP(xpEarned);
            state.sessions.push({
              gameId: game.id,
              title: game.title,
              category: game.category,
              accuracy: res.accuracy,
              avgReactionMs: res.avgReactionMs || 0,
              maxSequenceLength: res.maxSequenceLength || 0,
              normalizedScore: adapt.normalizedScore,
              levelAfter: adapt.newLevel,
              durationSec,
              isUnfamiliar: Boolean(activeBaselineCtx),
              playedAt: new Date().toISOString()
            });

            if (activeBaselineCtx) {
              let latest = state.baselines[state.baselines.length - 1];
              if (!latest || latest.form !== activeBaselineCtx.form) {
                latest = { form: activeBaselineCtx.form, takenAt: new Date().toISOString(), scores: {} };
                state.baselines.push(latest);
              }
              latest.scores[activeBaselineCtx.domain] = adapt.normalizedScore;
              if (Object.keys(latest.scores).length >= 8) unlockAchievement('baseline_done');
            }

            unlockAchievement('first_session');
            const uniqueCats = new Set(state.sessions.map((s) => s.category));
            if (uniqueCats.size >= 5) unlockAchievement('five_domains');
            persist();

            stage.innerHTML = `
              <div class="max-w-md mx-auto text-center space-y-4 py-4">
                <div class="text-4xl">${res.accuracy >= 0.8 ? '🎉' : res.accuracy >= 0.5 ? '👍' : '💪'}</div>
                <h3 class="text-xl font-black">Session Complete!</h3>
                <p class="text-sm text-slate-600 dark:text-slate-300">${res.details || ''}</p>
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-800"><div class="text-[11px] text-slate-500">Accuracy</div><div class="text-lg font-black text-indigo-600">${Math.round(res.accuracy * 100)}%</div></div>
                  <div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-800"><div class="text-[11px] text-slate-500">Task Score</div><div class="text-lg font-black text-emerald-600">${adapt.normalizedScore}/100</div></div>
                  <div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-800"><div class="text-[11px] text-slate-500">Adaptive Lv</div><div class="text-lg font-black">${adapt.newLevel} <span class="text-xs ${adapt.delta >= 0 ? 'text-emerald-600' : 'text-amber-600'}">(${adapt.delta >= 0 ? '+' : ''}${adapt.delta})</span></div></div>
                </div>
                <div class="text-xs font-bold text-indigo-600">+${xpEarned} XP earned</div>
                <div class="flex justify-center gap-2.5 pt-2">
                  <button id="gm-replay" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold">Replay ↻</button>
                  <button id="gm-done" class="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-sm font-bold">Back to Platform</button>
                </div>
              </div>
            `;
            document.getElementById('gm-replay').addEventListener('click', () => launchGame(game.id, activeBaselineCtx));
            document.getElementById('gm-done').addEventListener('click', closeGameModal);
          }
        });
        activeGameCtrl.start();

        pauseBtn.onclick = () => {
          if (!activeGameCtrl) return;
          isPaused = !isPaused;
          pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
          if (isPaused && activeGameCtrl.pause) activeGameCtrl.pause();
          else if (!isPaused && activeGameCtrl.resume) activeGameCtrl.resume();
        };
      });
    }

    function closeGameModal() {
      if (activeGameCtrl && activeGameCtrl.destroy) activeGameCtrl.destroy();
      activeGameCtrl = null;
      activeGameObj = null;
      const m = document.getElementById('game-modal');
      if (m) m.classList.add('hidden');
      render();
    }

    function bindDrawingCanvas() {
      const cv = document.getElementById('study-draw-cv');
      if (!cv) return;
      const ctx = cv.getContext('2d');
      ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#1e293b';
      let drawing = false;
      const pos = (e) => {
        const r = cv.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return [((cx - r.left) / r.width) * cv.width, ((cy - r.top) / r.height) * cv.height];
      };
      const start = (e) => { drawing = true; const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); };
      const move = (e) => { if (!drawing) return; e.preventDefault(); const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); };
      const end = () => { drawing = false; };
      cv.addEventListener('mousedown', start); cv.addEventListener('mousemove', move); window.addEventListener('mouseup', end);
      cv.addEventListener('touchstart', start, { passive: false }); cv.addEventListener('touchmove', move, { passive: false }); cv.addEventListener('touchend', end);
      const clr = document.getElementById('draw-clear');
      if (clr) clr.addEventListener('click', () => ctx.clearRect(0, 0, cv.width, cv.height));
    }

    function renderCharts() {
      if (typeof Chart === 'undefined') return;
      const trendEl = document.getElementById('chart-trend');
      const radarEl = document.getElementById('chart-radar');
      if (trendEl) {
        const recent = state.sessions.slice(-12);
        const labels = recent.length ? recent.map((s, i) => `#${i + 1}`) : ['Start'];
        const accData = recent.length ? recent.map((s) => Math.round(s.accuracy * 100)) : [0];
        const scoreData = recent.length ? recent.map((s) => s.normalizedScore) : [0];
        chartInstances.push(new Chart(trendEl, {
          type: 'line',
          data: {
            labels,
            datasets: [
              { label: 'Accuracy (%)', data: accData, borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,0.12)', fill: true, tension: 0.3 },
              { label: 'Normalized Score', data: scoreData, borderColor: '#10b981', tension: 0.3 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100 } } }
        }));
      }
      if (radarEl) {
        const labels = AB.GAME_CATEGORIES.map((c) => c.name.split(' ')[0]);
        const vals = AB.GAME_CATEGORIES.map((c) => {
          const cs = state.sessions.filter((s) => s.category === c.id);
          return cs.length ? Math.round(cs.reduce((a, b) => a + b.normalizedScore, 0) / cs.length) : 0;
        });
        chartInstances.push(new Chart(radarEl, {
          type: 'radar',
          data: { labels, datasets: [{ label: 'Domain Task Proficiency', data: vals, backgroundColor: 'rgba(79,70,229,0.2)', borderColor: '#4f46e5', pointBackgroundColor: '#4f46e5' }] },
          options: { responsive: true, maintainAspectRatio: false, scales: { r: { min: 0, max: 100 } } }
        }));
      }
    }

    function bindEvents() {
      // Navigation
      appEl.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => {
        state.ui.tab = b.dataset.nav; state.ui.mobileMenuOpen = false; render();
      }));
      appEl.querySelectorAll('[data-cat-jump]').forEach((b) => b.addEventListener('click', () => {
        state.ui.tab = 'play'; state.ui.playFilter.cat = b.dataset.catJump; render();
      }));
      const menuBtn = document.getElementById('hdr-menu');
      if (menuBtn) menuBtn.addEventListener('click', () => { state.ui.mobileMenuOpen = !state.ui.mobileMenuOpen; render(); });
      document.getElementById('hdr-theme').addEventListener('click', () => {
        state.profile.theme = state.profile.theme === 'dark' ? 'light' : 'dark'; persist(); render();
      });
      document.getElementById('hdr-sound').addEventListener('click', () => {
        state.profile.accessibility.sound = !state.profile.accessibility.sound; persist(); render();
      });

      // Play view filters & launch
      const ps = document.getElementById('play-search');
      if (ps) ps.addEventListener('input', (e) => { state.ui.playFilter.q = e.target.value; render(); document.getElementById('play-search')?.focus(); });
      const pe = document.getElementById('play-ev');
      if (pe) pe.addEventListener('change', (e) => { state.ui.playFilter.ev = e.target.value; render(); });
      const pm = document.getElementById('play-mode');
      if (pm) pm.addEventListener('change', (e) => { state.ui.diffMode = e.target.value; render(); });
      const pc = document.getElementById('play-custom-lv');
      if (pc) pc.addEventListener('input', (e) => { state.ui.customLevel = Number(e.target.value); render(); });
      appEl.querySelectorAll('.cat-pill').forEach((b) => b.addEventListener('click', () => { state.ui.playFilter.cat = b.dataset.cat; render(); }));
      appEl.querySelectorAll('[data-play-game]').forEach((b) => b.addEventListener('click', () => launchGame(Number(b.dataset.playGame))));
      appEl.querySelectorAll('[data-baseline-game]').forEach((b) => b.addEventListener('click', () => launchGame(Number(b.dataset.baselineGame), { domain: b.dataset.baselineDomain, form: b.dataset.baselineForm })));

      // Game modal controls
      document.getElementById('gm-close')?.addEventListener('click', closeGameModal);
      document.getElementById('gm-fs')?.addEventListener('click', () => {
        const card = document.getElementById('game-modal-card');
        if (card) card.classList.toggle('max-w-full');
      });

      // Daily Workout
      appEl.querySelectorAll('.dur-btn').forEach((b) => b.addEventListener('click', () => { state.ui.workoutMinutes = Number(b.dataset.dur); render(); }));
      document.getElementById('custom-dur')?.addEventListener('change', (e) => { state.ui.workoutMinutes = Math.max(3, Math.min(90, Number(e.target.value) || 15)); render(); });
      appEl.querySelectorAll('.prog-card').forEach((b) => b.addEventListener('click', () => { state.ui.activeProgramme = b.dataset.prog; render(); }));

      // Memory Academy
      appEl.querySelectorAll('[data-tech]').forEach((b) => b.addEventListener('click', () => { state.ui.activeTechnique = b.dataset.tech; render(); }));
      appEl.querySelectorAll('.ac-opt').forEach((b) => b.addEventListener('click', () => {
        const ok = b.dataset.acOk === '1';
        const tid = b.dataset.acTech;
        if (ok) {
          AB.audioEngine.playCorrect();
          state.academyMastery[tid] = Math.min(100, (state.academyMastery[tid] || 0) + Number(b.dataset.acPts));
          addXP(30);
          if (Object.values(state.academyMastery).filter(v => v >= 50).length >= 3) unlockAchievement('academy_initiate');
          persist(); showToast('✓ Correct! Technique mastery increased.', 'ok'); render();
        } else { AB.audioEngine.playWrong(); showToast('Not quite—review the tutorial steps and try again!', 'warn'); }
      }));

      // Memory Palace Builder
      appEl.querySelectorAll('[data-pal-id]').forEach((b) => b.addEventListener('click', () => { state.ui.activePalace = b.dataset.palId; state.ui.palaceRecall = null; render(); }));
      appEl.querySelectorAll('[data-pal-recall]').forEach((b) => b.addEventListener('click', () => { state.ui.palaceRecall = b.dataset.palRecall === 'explore' ? null : b.dataset.palRecall; render(); }));
      document.getElementById('pal-new-btn')?.addEventListener('click', () => {
        const id = 'pal_' + Date.now();
        state.palaces.push({ id, title: `Custom Palace #${state.palaces.length + 1}`, subject: 'Personal Study', env: 'custom', stations: [] });
        state.ui.activePalace = id; state.ui.palaceRecall = null; persist(); render();
        showToast('Created new Memory Palace! Click the floorplan to place stations.', 'ok');
      });
      const palMap = document.getElementById('pal-map');
      if (palMap) palMap.addEventListener('click', (e) => {
        if (e.target.closest('.pal-pin')) return;
        const r = palMap.getBoundingClientRect();
        const x = Math.round(((e.clientX - r.left) / r.width) * 100);
        const y = Math.round(((e.clientY - r.top) / r.height) * 100);
        const pal = state.palaces.find((p) => p.id === state.ui.activePalace);
        if (pal) {
          pal.stations.push({ id: 'st_' + Date.now(), name: `Station ${pal.stations.length + 1}`, x, y, item: 'New Concept', cue: 'Add vivid visual cue', note: '' });
          persist(); render(); showToast('Added station on map!', 'ok');
        }
      });
      document.getElementById('pal-add-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const pal = state.palaces.find((p) => p.id === state.ui.activePalace);
        if (!pal) return;
        pal.stations.push({
          id: 'st_' + Date.now(),
          name: document.getElementById('st-name').value.trim(),
          item: document.getElementById('st-item').value.trim(),
          cue: document.getElementById('st-cue').value.trim() || 'Vivid image',
          x: 15 + ((pal.stations.length * 19) % 70),
          y: 22 + ((pal.stations.length * 23) % 60)
        });
        persist(); render(); showToast('Station added to Memory Palace!', 'ok');
      });
      appEl.querySelectorAll('[data-del-st]').forEach((b) => b.addEventListener('click', () => {
        const pal = state.palaces.find((p) => p.id === state.ui.activePalace);
        if (pal) { pal.stations = pal.stations.filter((s) => s.id !== b.dataset.delSt); persist(); render(); }
      }));
      appEl.querySelectorAll('.pal-rev-btn').forEach((b) => b.addEventListener('click', () => showToast(b.dataset.revealText, 'info')));
      document.getElementById('pal-grade-btn')?.addEventListener('click', () => {
        const inputs = Array.from(appEl.querySelectorAll('.pal-rec-in'));
        let hits = 0;
        inputs.forEach((inp) => {
          const ans = inp.dataset.revAns.toLowerCase();
          const val = inp.value.trim().toLowerCase();
          if (val && (ans.includes(val) || val.includes(ans.split(' ')[0]))) hits++;
        });
        addXP(40); unlockAchievement('palace_architect'); persist();
        showToast(`Palace Recall Graded: ${hits}/${inputs.length} stations matched!`, 'ok');
      });

      // Study Tools (FSRS, Leitner, Blurting, Notes, Errors, Concept Map)
      appEl.querySelectorAll('[data-study-tool]').forEach((b) => b.addEventListener('click', () => { state.ui.activeStudyTool = b.dataset.studyTool; state.ui.showCardBack = false; render(); }));
      document.getElementById('fc-flip')?.addEventListener('click', () => { state.ui.showCardBack = true; render(); });
      appEl.querySelectorAll('[data-fsrs-rate]').forEach((b) => b.addEventListener('click', () => {
        const due = state.flashcards.filter((c) => c.dueAt <= Date.now());
        const cur = due[0] || state.flashcards[0];
        if (!cur) return;
        const updated = AB.fsrsScheduler.review(cur, Number(b.dataset.fsrsRate));
        const idx = state.flashcards.findIndex((c) => c.id === cur.id);
        if (idx >= 0) state.flashcards[idx] = updated;
        state.ui.showCardBack = false; addXP(15);
        if (state.flashcards.reduce((a, c) => a + c.reps, 0) >= 5) unlockAchievement('fsrs_scholar');
        persist(); AB.audioEngine.playCorrect(); render();
      }));
      document.getElementById('fc-add-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        state.flashcards.push(AB.fsrsScheduler.createCard(document.getElementById('fc-front').value.trim(), document.getElementById('fc-back').value.trim(), document.getElementById('fc-deck').value.trim() || 'General'));
        persist(); render(); showToast('Added FSRS flashcard!', 'ok');
      });
      document.getElementById('fc-bulk-btn')?.addEventListener('click', () => {
        const lines = document.getElementById('fc-bulk').value.split('\n').map(l => l.trim()).filter(Boolean);
        let added = 0;
        lines.forEach((l) => {
          const [front, back] = l.split('|').map(x => (x || '').trim());
          if (front && back) { state.flashcards.push(AB.fsrsScheduler.createCard(front, back, 'Imported')); added++; }
        });
        state.ui.studyNotes = document.getElementById('fc-bulk').value;
        persist(); render(); showToast(`Imported ${added} flashcards!`, 'ok');
      });
      document.getElementById('study-check-gaps')?.addEventListener('click', () => {
        const txt = document.getElementById('study-work-area')?.value.trim() || '';
        const words = txt.split(/\s+/).filter(Boolean).length;
        const out = document.getElementById('study-gap-out');
        if (out) out.innerHTML = `<div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold">Active recall logged (${words} words produced). Compare with your source notes to highlight any missed concepts!</div>`;
        addXP(25); persist();
      });
      document.getElementById('err-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        state.errorLogs.unshift({ topic: document.getElementById('err-topic').value.trim(), type: document.getElementById('err-cat').value, at: new Date().toISOString() });
        persist(); render();
      });
      document.getElementById('cm-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        state.conceptLinks.push({ a: document.getElementById('cm-a').value.trim(), rel: document.getElementById('cm-rel').value.trim(), b: document.getElementById('cm-b').value.trim() });
        persist(); render();
      });

      // Research
      document.getElementById('res-search')?.addEventListener('input', (e) => { state.ui.researchQuery = e.target.value; render(); document.getElementById('res-search')?.focus(); });
      document.getElementById('res-topic')?.addEventListener('change', (e) => { state.ui.researchTopic = e.target.value; render(); });

      // Challenges & Real-World Exercises
      document.getElementById('copy-friend-code')?.addEventListener('click', () => {
        const el = document.getElementById('friend-code');
        if (el) { el.select(); try { document.execCommand('copy'); } catch (_) {} showToast('Challenge code copied!', 'ok'); }
      });
      appEl.querySelectorAll('[data-rw-log]').forEach((b) => b.addEventListener('click', () => {
        state.realWorldLogs.push({ exerciseId: b.dataset.rwLog, loggedAt: new Date().toISOString() });
        addXP(40); unlockAchievement('real_world_hero'); persist(); render();
        showToast('Logged real-world brain exercise (+40 XP)!', 'ok');
      }));

      // Profile & Privacy
      appEl.querySelectorAll('[data-set-theme]').forEach((b) => b.addEventListener('click', () => { state.profile.theme = b.dataset.setTheme; persist(); render(); }));
      document.getElementById('set-sound')?.addEventListener('change', (e) => { state.profile.accessibility.sound = e.target.checked; persist(); applyThemeAndA11y(); });
      document.getElementById('set-motion')?.addEventListener('change', (e) => { state.profile.accessibility.reducedMotion = e.target.checked; persist(); applyThemeAndA11y(); });
      document.getElementById('set-contrast')?.addEventListener('change', (e) => { state.profile.accessibility.highContrast = e.target.checked; persist(); applyThemeAndA11y(); });
      document.getElementById('set-limit')?.addEventListener('change', (e) => { state.profile.accessibility.dailyLimitMin = Number(e.target.value) || 30; persist(); });
      document.getElementById('set-age')?.addEventListener('change', (e) => { state.profile.ageGroup = e.target.value; persist(); });
      document.getElementById('btn-export-json')?.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'airbrain-backup.json'; a.click();
        URL.revokeObjectURL(url); showToast('Exported AirBrain JSON backup!', 'ok');
      });
      document.getElementById('btn-wipe-data')?.addEventListener('click', () => document.getElementById('wipe-modal')?.classList.remove('hidden'));
      document.getElementById('wipe-cancel')?.addEventListener('click', () => document.getElementById('wipe-modal')?.classList.add('hidden'));
      document.getElementById('wipe-confirm')?.addEventListener('click', async () => {
        await AB.storage.clearAll();
        state = defaultState(); AB.adaptiveEngine.loadStates({});
        render(); showToast('All local data permanently deleted.', 'info');
      });

      // Admin Console
      document.getElementById('adm-paper-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        state.papers.unshift({
          id: 'custom_' + Date.now(),
          title: document.getElementById('ap-title').value.trim(),
          authors: document.getElementById('ap-authors').value.trim(),
          year: Number(document.getElementById('ap-year').value) || 2024,
          journal: 'Peer-Reviewed Entry',
          doi: document.getElementById('ap-doi').value.trim(),
          url: document.getElementById('ap-url').value.trim(),
          topic: 'Cognitive Training',
          studyDesign: 'Published Study',
          population: 'General',
          sampleSize: 'Reported in source',
          findings: document.getElementById('ap-find').value.trim(),
          limitations: 'See original publication.',
          evidence: 'moderate',
          applications: 'Added via AirBrain Admin Console.',
          relatedGames: [],
          relatedTechniques: []
        });
        persist(); render(); showToast('Research paper published to library!', 'ok');
      });
      appEl.querySelectorAll('.adm-ev-sel').forEach((sel) => sel.addEventListener('change', (e) => {
        const g = state.games.find((x) => x.id === Number(sel.dataset.admEv));
        if (g) { g.evidence = e.target.value; persist(); showToast(`Updated evidence rating for ${g.title}`, 'ok'); }
      }));
      appEl.querySelectorAll('[data-adm-toggle]').forEach((b) => b.addEventListener('click', () => {
        const g = state.games.find((x) => x.id === Number(b.dataset.admToggle));
        if (g) { g.disabled = !g.disabled; persist(); render(); }
      }));
    }

    // Automatic pause on tab switch / blur
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && activeGameCtrl && activeGameCtrl.pause) {
        activeGameCtrl.pause();
        const pb = document.getElementById('gm-pause');
        if (pb) pb.textContent = 'Resume';
      }
    });

    // Hydrate from IndexedDB / localStorage
    AB.storage.load().then((saved) => {
      if (saved) {
        if (saved.profile) state.profile = Object.assign(state.profile, saved.profile);
        if (saved.palaces) state.palaces = saved.palaces;
        if (saved.flashcards) state.flashcards = saved.flashcards;
        if (saved.sessions) state.sessions = saved.sessions;
        if (saved.baselines) state.baselines = saved.baselines;
        if (saved.academyMastery) state.academyMastery = saved.academyMastery;
        if (saved.realWorldLogs) state.realWorldLogs = saved.realWorldLogs;
        if (saved.errorLogs) state.errorLogs = saved.errorLogs;
        if (saved.conceptLinks) state.conceptLinks = saved.conceptLinks;
        if (saved.achievements) state.achievements = saved.achievements;
        if (saved.papers) state.papers = saved.papers;
        if (saved.adaptiveStates) AB.adaptiveEngine.loadStates(saved.adaptiveStates);
      }
      const params = new URLSearchParams(window.location.search);
      const category = params.get('category');
      const gameParam = params.get('game');
      if (category && AB.GAME_CATEGORIES.some((item) => item.id === category)) {
        state.ui.tab = 'play'; state.ui.playFilter.cat = category;
      }
      const requestedGame = gameParam ? AB.GAMES_CATALOG.find((item) => item.id === Number(gameParam)) : null;
      if (requestedGame) { state.ui.tab = 'play'; state.ui.playFilter.cat = requestedGame.category; }
      render();
      if (requestedGame) launchGame(requestedGame.id);
    });
  }

  window.addEventListener('DOMContentLoaded', bootAirBrain);
})();
