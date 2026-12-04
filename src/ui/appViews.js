(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function evBadge(evKey, AB) {
    const ev = AB.EVIDENCE_LEVELS[evKey] || AB.EVIDENCE_LEVELS.task_specific;
    const map = {
      emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
      sky: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
      violet: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300',
      amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
      rose: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
      indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300'
    };
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${map[ev.color] || map.indigo}">${esc(ev.label)}</span>`;
  }

  const VIEWS = {
    home(state, AB) {
      const dueCards = state.flashcards.filter((c) => c.dueAt <= Date.now()).length;
      const totalMins = Math.round(state.sessions.reduce((a, s) => a + (s.durationSec || 60), 0) / 60);
      const recent = state.sessions.slice(-4).reverse();
      return `
        <div class="space-y-6">
          <div class="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 text-white shadow-lg">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="space-y-2 max-w-2xl">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">🧠 Scientifically Informed • Offline-First • 100 Playable Games</div>
                <h1 class="text-3xl sm:text-4xl font-black tracking-tight">AirBrain</h1>
                <p class="text-blue-100 text-base sm:text-lg font-medium">Train Your Brain. Master Your Memory.</p>
                <p class="text-xs sm:text-sm text-blue-100/90">Combine 100 adaptive cognitive exercises with proven learning tools—FSRS spaced repetition, Memory Palaces, and peer-reviewed memory techniques.</p>
              </div>
              <div class="flex flex-wrap gap-2.5">
                <button data-nav="workout" class="px-5 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm shadow hover:bg-blue-50 transition">Start Daily Workout</button>
                <button data-nav="play" class="px-5 py-3 rounded-xl bg-indigo-900/40 border border-white/30 text-white font-bold text-sm hover:bg-indigo-900/60 transition">Browse 100 Games</button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div class="text-xs text-slate-500">Level & XP</div>
              <div class="text-2xl font-black mt-1 text-indigo-600 dark:text-indigo-400">Lv. ${state.profile.level} <span class="text-sm font-semibold text-slate-400">(${state.profile.xp} XP)</span></div>
            </div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div class="text-xs text-slate-500">Sessions Completed</div>
              <div class="text-2xl font-black mt-1">${state.sessions.length} <span class="text-xs font-medium text-slate-400">(${totalMins} min)</span></div>
            </div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div class="text-xs text-slate-500">FSRS Cards Due</div>
              <div class="text-2xl font-black mt-1 text-emerald-600 dark:text-emerald-400">${dueCards}</div>
            </div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div class="text-xs text-slate-500">Memory Palaces</div>
              <div class="text-2xl font-black mt-1 text-amber-600 dark:text-amber-400">${state.palaces.length}</div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div class="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div class="flex items-center justify-between">
                <h2 class="text-lg font-bold">8 Cognitive Training Domains</h2>
                <button data-nav="play" class="text-xs font-semibold text-indigo-600 hover:underline">View all 100 →</button>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${AB.GAME_CATEGORIES.map((cat) => {
                  const cnt = state.games.filter((g) => g.category === cat.id).length;
                  return `<button data-cat-jump="${cat.id}" class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-slate-700 text-left transition">
                    <div class="flex items-center gap-3"><span class="text-2xl">${cat.icon}</span><div><div class="text-sm font-bold">${esc(cat.name)}</div><div class="text-xs text-slate-500">${cnt} interactive games</div></div></div>
                    <span class="text-slate-400">→</span>
                  </button>`;
                }).join('')}
              </div>
            </div>

            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 class="text-lg font-bold">Scientific Integrity Pledge</h2>
              <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                AirBrain clearly separates <strong>task-specific cognitive drills</strong> (like N-Back) from <strong>strong-evidence learning methods</strong> (spaced repetition, active recall, Method of Loci). We never fabricate IQ scores, brain age, or clinical diagnoses.
              </p>
              <div class="space-y-2">
                <button data-nav="academy" class="w-full p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-semibold text-xs text-left hover:opacity-90">🎓 Explore 20 Memory Techniques →</button>
                <button data-nav="palace" class="w-full p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-semibold text-xs text-left hover:opacity-90">🏛️ Build an Interactive Memory Palace →</button>
                <button data-nav="study" class="w-full p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-semibold text-xs text-left hover:opacity-90">📚 Open 19 Scientific Study Tools (FSRS) →</button>
                <button data-nav="research" class="w-full p-3 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 font-semibold text-xs text-left hover:opacity-90">🔬 Read Verified Research & Myths →</button>
              </div>
              ${recent.length ? `<div class="pt-2 border-t border-slate-200 dark:border-slate-800"><div class="text-xs font-bold text-slate-500 mb-2">Recent Sessions</div><div class="space-y-1.5">${recent.map((s) => `<div class="flex justify-between text-xs"><span class="truncate pr-2 font-medium">${esc(s.title)}</span><span class="font-bold text-indigo-600">${Math.round(s.accuracy * 100)}%</span></div>`).join('')}</div></div>` : ''}
            </div>
          </div>
        </div>
      `;
    },

    play(state, AB) {
      const f = state.ui.playFilter;
      const filtered = state.games.filter((g) => {
        if (g.disabled) return false;
        if (f.cat !== 'all' && g.category !== f.cat) return false;
        if (f.ev !== 'all' && g.evidence !== f.ev) return false;
        if (f.q && !g.title.toLowerCase().includes(f.q.toLowerCase()) && !g.instructions.toLowerCase().includes(f.q.toLowerCase())) return false;
        return true;
      });
      return `
        <div class="space-y-5">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-black">Play — 100 Cognitive Games</h1>
              <p class="text-xs text-slate-500">Every game includes real interactive logic, adaptive difficulty, instructions, evidence classification, and local tracking.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <select id="play-mode" class="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold">
                ${Object.entries(AB.DIFFICULTY_MODES).map(([k, v]) => `<option value="${k}" ${state.ui.diffMode === k ? 'selected' : ''}>Mode: ${v.label}</option>`).join('')}
              </select>
              ${state.ui.diffMode === 'custom' ? `<input id="play-custom-lv" type="range" min="1" max="12" value="${state.ui.customLevel}" class="w-24"/><span class="text-xs font-bold">Lv ${state.ui.customLevel}</span>` : ''}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2.5">
            <input id="play-search" type="search" value="${esc(f.q)}" placeholder="Search 100 games (e.g. Dual N-Back, Sudoku, Speed Cards, Stroop)..." class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"/>
            <select id="play-ev" class="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold">
              <option value="all">All Evidence Levels</option>
              ${Object.entries(AB.EVIDENCE_LEVELS).map(([k, v]) => `<option value="${k}" ${f.ev === k ? 'selected' : ''}>${v.label}</option>`).join('')}
            </select>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <button data-cat="all" class="cat-pill px-3 py-1.5 rounded-full text-xs font-semibold transition ${f.cat === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'}">All (${state.games.filter(g=>!g.disabled).length})</button>
            ${AB.GAME_CATEGORIES.map((c) => `<button data-cat="${c.id}" class="cat-pill px-3 py-1.5 rounded-full text-xs font-semibold transition ${f.cat === c.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'}">${c.icon} ${esc(c.name)}</button>`).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            ${filtered.map((g) => {
              const st = AB.adaptiveEngine.getState(g.id, state.ui.diffMode, state.ui.customLevel);
              const cat = AB.GAME_CATEGORIES.find((c) => c.id === g.category);
              return `
                <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 shadow-sm flex flex-col justify-between gap-3 transition">
                  <div class="space-y-2">
                    <div class="flex items-start justify-between gap-2">
                      <span class="text-xs font-mono text-slate-400">#${g.id} ${cat ? cat.icon : ''}</span>
                      ${evBadge(g.evidence, AB)}
                    </div>
                    <h3 class="font-bold text-base leading-snug">${esc(g.title)}</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">${esc(g.instructions)}</p>
                  </div>
                  <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div class="text-[11px] text-slate-500">Lv <strong>${st.level}</strong> • Best <strong>${st.bestNormalizedScore}</strong></div>
                    <button data-play-game="${g.id}" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">Play ▶</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          ${!filtered.length ? '<div class="text-center py-10 text-slate-500 text-sm">No games match your current filter.</div>' : ''}
        </div>
      `;
    },

    workout(state, AB) {
      const prog = AB.TRAINING_PROGRAMMES.find((p) => p.id === state.ui.activeProgramme) || AB.TRAINING_PROGRAMMES[0];
      const dur = state.ui.workoutMinutes;
      const gamesNeeded = Math.max(2, Math.min(8, Math.round(dur / 3)));
      const queue = prog.gameIds.slice(0, gamesNeeded).map((id) => state.games.find((g) => g.id === id)).filter(Boolean);
      const lastBase = state.baselines[state.baselines.length - 1];
      const nextForm = lastBase && lastBase.form === 'A' ? 'B' : 'A';
      return `
        <div class="space-y-6">
          <div>
            <h1 class="text-2xl font-black">Daily Workout & Personalised Programmes</h1>
            <p class="text-xs text-slate-500">Select a structured training plan and daily duration to generate a balanced workout.</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div class="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-bold text-lg">Today's Generated Workout (${dur} min)</h2>
                <div class="flex flex-wrap gap-1.5">
                  ${[5, 10, 15, 20, 30].map((m) => `<button data-dur="${m}" class="dur-btn px-2.5 py-1 rounded-lg text-xs font-bold ${dur === m ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}">${m}m</button>`).join('')}
                  <input id="custom-dur" type="number" min="3" max="90" value="${dur}" class="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-center"/>
                </div>
              </div>
              <div class="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-xs">
                <strong>${esc(prog.name)}</strong> (${prog.days} days) — ${esc(prog.focus)}
              </div>
              <div class="space-y-2.5">
                ${queue.map((g, idx) => `
                  <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                    <div>
                      <div class="text-sm font-bold">${idx + 1}. ${esc(g.title)}</div>
                      <div class="text-xs text-slate-500">${esc(g.instructions)}</div>
                    </div>
                    <button data-play-game="${g.id}" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shrink-0">Start ▶</button>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 class="font-bold text-lg">Cognitive Baseline Assessment</h2>
              <p class="text-xs text-slate-600 dark:text-slate-400">
                Optional 8-domain informal training baseline using alternating Form A / Form B sets every 30 days to reduce practice effects and personalize difficulty.
              </p>
              <div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-200">
                <strong>Notice:</strong> This is an informal training assessment only—not a clinical evaluation, medical diagnosis, or validated IQ test.
              </div>
              <div class="space-y-1.5">
                ${AB.BASELINE_DOMAINS.map((d) => {
                  const gid = nextForm === 'A' ? d.gameIdA : d.gameIdB;
                  const sc = lastBase ? lastBase.scores[d.id] : null;
                  return `<div class="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                    <span><strong>${esc(d.label)}</strong> (${esc(d.desc)})</span>
                    <button data-baseline-domain="${d.id}" data-baseline-game="${gid}" data-baseline-form="${nextForm}" class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold">${sc != null ? `${sc}/100 ↻` : `Test (${nextForm})`}</button>
                  </div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <h2 class="text-lg font-bold">All 10 Structured Training Programmes</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${AB.TRAINING_PROGRAMMES.map((p) => `
                <button data-prog="${p.id}" class="prog-card p-4 rounded-2xl text-left border transition ${p.id === prog.id ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400'}">
                  <div class="flex justify-between items-center"><span class="font-bold text-sm">${esc(p.name)}</span><span class="text-xs font-semibold text-indigo-600">${p.days}d</span></div>
                  <p class="text-xs text-slate-500 mt-1">${esc(p.focus)}</p>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    },

    academy(state, AB) {
      const activeId = state.ui.activeTechnique || AB.ACADEMY_TECHNIQUES[0].id;
      const tech = AB.ACADEMY_TECHNIQUES.find((t) => t.id === activeId) || AB.ACADEMY_TECHNIQUES[0];
      const mastery = state.academyMastery[tech.id] || 0;
      return `
        <div class="space-y-5">
          <div>
            <h1 class="text-2xl font-black">Memory Techniques Academy (20 Systems)</h1>
            <p class="text-xs text-slate-500">Interactive tutorials, scientific foundations, demonstrations, beginner & advanced exercises, and mastery tracking.</p>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div class="space-y-1.5 max-h-[640px] overflow-y-auto pr-1">
              ${AB.ACADEMY_TECHNIQUES.map((t, i) => {
                const m = state.academyMastery[t.id] || 0;
                return `<button data-tech="${t.id}" class="w-full p-3 rounded-xl text-left border transition flex items-center justify-between ${t.id === tech.id ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300'}">
                  <div><div class="text-xs font-bold">${i + 1}. ${esc(t.name)}</div><div class="text-[11px] text-slate-500">${esc(t.category)}</div></div>
                  <span class="text-xs font-bold ${m >= 100 ? 'text-emerald-600' : 'text-indigo-600'}">${m}%</span>
                </button>`;
              }).join('')}
            </div>

            <div class="lg:col-span-2 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 class="text-xl font-black">${esc(tech.name)}</h2>
                  <div class="flex items-center gap-2 mt-1">${evBadge(tech.evidence, AB)} <span class="text-xs text-slate-500">${esc(tech.category)}</span></div>
                </div>
                <div class="text-right"><div class="text-xs text-slate-500">Mastery</div><div class="text-lg font-black text-indigo-600">${mastery}%</div></div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70"><div class="font-bold mb-1">📜 History & Origin</div><p class="text-slate-600 dark:text-slate-300">${esc(tech.history)}</p></div>
                <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70"><div class="font-bold mb-1">🔬 Scientific Explanation</div><p class="text-slate-600 dark:text-slate-300">${esc(tech.science)}</p></div>
              </div>

              <div>
                <h3 class="text-sm font-bold mb-2">Step-by-Step Tutorial</h3>
                <ol class="list-decimal list-inside space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  ${tech.steps.map((s) => `<li>${esc(s)}</li>`).join('')}
                </ol>
              </div>

              <div class="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 space-y-1.5">
                <div class="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">Interactive Demonstration</div>
                <div class="text-sm font-bold">${esc(tech.demo.prompt)}</div>
                <div class="text-xs text-slate-600 dark:text-slate-300"><strong>Cue:</strong> ${esc(tech.demo.cue)}</div>
                <div class="text-xs text-slate-700 dark:text-slate-200"><strong>Vivid Encoding:</strong> ${esc(tech.demo.image)}</div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${[['beginnerEx', 'Guided Beginner Exercise', 50], ['advancedEx', 'Advanced Exercise', 50]].map(([key, label, pts]) => {
                  const ex = tech[key];
                  return `<div class="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                    <div class="text-xs font-bold text-indigo-600">${label}</div>
                    <p class="text-xs font-medium">${esc(ex.q)}</p>
                    <div class="space-y-1.5">
                      ${ex.options.map((opt, oi) => `<button data-ac-tech="${tech.id}" data-ac-ok="${oi === ex.answer ? 1 : 0}" data-ac-pts="${pts}" class="ac-opt w-full text-left p-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition">${esc(opt)}</button>`).join('')}
                    </div>
                  </div>`;
                }).join('')}
              </div>

              <div class="text-xs text-slate-500 flex flex-wrap justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span><strong>Real-World Applications:</strong> ${esc(tech.applications)}</span>
                <span><strong>References:</strong> ${tech.refs.map((rid) => { const p = AB.RESEARCH_PAPERS.find(x => x.id === rid); return p ? `<a href="${p.url}" target="_blank" rel="noopener" class="text-indigo-600 underline">${esc(p.authors.split(',')[0])} (${p.year})</a>` : ''; }).join(', ')}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    palace(state, AB) {
      const activeId = state.ui.activePalace || state.palaces[0].id;
      const pal = state.palaces.find((p) => p.id === activeId) || state.palaces[0];
      const recallMode = state.ui.palaceRecall;
      return `
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-black">Interactive Memory Palace Builder</h1>
              <p class="text-xs text-slate-500">Create virtual houses, rooms & journeys, click the map to place custom loci, and test forward, backward, or random recall.</p>
            </div>
            <button id="pal-new-btn" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">+ New Memory Palace</button>
          </div>

          <div class="flex flex-wrap gap-2">
            ${state.palaces.map((p) => `<button data-pal-id="${p.id}" class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${p.id === pal.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'}">🏛️ ${esc(p.title)} (${p.stations.length})</button>`).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div class="lg:col-span-2 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div><h2 class="font-bold">${esc(pal.title)}</h2><div class="text-xs text-slate-500">Subject: ${esc(pal.subject)} • Click anywhere on floorplan to add a station</div></div>
                <div class="flex gap-1.5">
                  <button data-pal-recall="explore" class="px-2.5 py-1.5 rounded-lg text-xs font-bold ${!recallMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}">Explore</button>
                  <button data-pal-recall="forward" class="px-2.5 py-1.5 rounded-lg text-xs font-bold ${recallMode === 'forward' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}">Forward Test</button>
                  <button data-pal-recall="backward" class="px-2.5 py-1.5 rounded-lg text-xs font-bold ${recallMode === 'backward' ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}">Backward Test</button>
                  <button data-pal-recall="random" class="px-2.5 py-1.5 rounded-lg text-xs font-bold ${recallMode === 'random' ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}">Random Test</button>
                </div>
              </div>

              <div id="pal-map" class="relative w-full h-72 sm:h-80 rounded-2xl bg-gradient-to-br from-slate-100 to-indigo-50 dark:from-slate-800 dark:to-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-700 overflow-hidden cursor-crosshair">
                <svg viewBox="0 0 100 100" class="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                  <rect x="6" y="8" width="88" height="84" rx="4" fill="none" stroke="currentColor" stroke-width="0.8"/>
                  <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" stroke-dasharray="2 2" stroke-width="0.6"/>
                  <line x1="6" y1="50" x2="94" y2="50" stroke="currentColor" stroke-dasharray="2 2" stroke-width="0.6"/>
                  ${pal.stations.slice(1).map((s, i) => `<line x1="${pal.stations[i].x}" y1="${pal.stations[i].y}" x2="${s.x}" y2="${s.y}" stroke="#4f46e5" stroke-width="0.9" stroke-dasharray="2 1.5"/>`).join('')}
                </svg>
                ${pal.stations.map((s, idx) => `
                  <button data-st-click="${s.id}" style="left:${s.x}%;top:${s.y}%" class="pal-pin absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold shadow-md hover:scale-110 transition">
                    ${idx + 1}. ${esc(s.name)}
                  </button>
                `).join('')}
              </div>

              ${recallMode ? `<div id="pal-recall-box" class="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2.5">
                <div class="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">Active Recall Mode (${recallMode.toUpperCase()}) — Items Hidden!</div>
                <div class="space-y-2">
                  ${(recallMode === 'backward' ? pal.stations.slice().reverse() : recallMode === 'random' ? pal.stations.slice().sort((a,b)=>a.name.localeCompare(b.name)) : pal.stations).map((s) => `
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <span class="text-xs font-bold">📍 ${esc(s.name)}</span>
                      <div class="flex items-center gap-2">
                        <input data-rev-ans="${esc(s.item)}" class="pal-rec-in px-2.5 py-1 rounded border text-xs bg-slate-50 dark:bg-slate-800" placeholder="Type hidden item..."/>
                        <button data-reveal-text="${esc(s.item + ' — ' + s.cue)}" class="pal-rev-btn px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-[11px] font-semibold">Reveal</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
                <button id="pal-grade-btn" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Grade Recall Test</button>
              </div>` : ''}
            </div>

            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 class="font-bold text-sm">Palace Stations (${pal.stations.length})</h3>
              <div class="space-y-2 max-h-[340px] overflow-y-auto">
                ${pal.stations.map((s, i) => `
                  <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                    <div class="flex justify-between items-center">
                      <span class="font-bold text-indigo-600 dark:text-indigo-400">${i + 1}. ${esc(s.name)}</span>
                      <button data-del-st="${s.id}" class="text-rose-500 hover:underline text-[11px]">Remove</button>
                    </div>
                    ${recallMode ? '<div class="italic text-slate-400">Hidden during recall test</div>' : `<div><strong>Item:</strong> ${esc(s.item)}</div><div class="text-slate-500"><strong>Imagery:</strong> ${esc(s.cue)}</div><div class="text-slate-400">${esc(s.note || '')}</div>`}
                  </div>
                `).join('')}
              </div>
              <form id="pal-add-form" class="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div class="text-xs font-bold">Add Custom Station</div>
                <input id="st-name" required placeholder="Location (e.g. Bookshelf)" class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"/>
                <input id="st-item" required placeholder="Study Item / Number / Word" class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"/>
                <input id="st-cue" placeholder="Vivid visual interaction cue" class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"/>
                <button type="submit" class="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Add Station</button>
              </form>
            </div>
          </div>
        </div>
      `;
    },

    study(state, AB) {
      const activeTool = state.ui.activeStudyTool || 'srs_fsrs';
      const due = state.flashcards.filter((c) => c.dueAt <= Date.now());
      const curCard = due[0] || state.flashcards[0];
      const intervals = curCard ? AB.fsrsScheduler.previewIntervals(curCard) : null;

      return `
        <div class="space-y-5">
          <div>
            <h1 class="text-2xl font-black">Scientific Learning Tools (19 Evidence-Based Methods)</h1>
            <p class="text-xs text-slate-500">Learn real-world subjects using FSRS-4.5 spaced repetition, Leitner boxes, Blurting, Feynman, Dual Coding drawing, Generation Effect, and Error Analysis.</p>
          </div>

          <div class="flex flex-wrap gap-1.5">
            ${AB.STUDY_TOOLS.map((t) => `<button data-study-tool="${t.id}" class="px-3 py-1.5 rounded-full text-xs font-semibold transition ${activeTool === t.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'}">${esc(t.name)}</button>`).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div class="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              ${(() => {
                const toolObj = AB.STUDY_TOOLS.find((t) => t.id === activeTool) || AB.STUDY_TOOLS[0];
                const hdr = `<div class="flex items-center justify-between gap-2"><div><h2 class="text-lg font-bold">${esc(toolObj.name)}</h2><p class="text-xs text-slate-500">${esc(toolObj.desc)}</p></div>${evBadge(toolObj.evidence, AB)}</div>`;

                if (toolObj.interactive === 'flashcards' || toolObj.interactive === 'leitner' || toolObj.interactive === 'interleaving') {
                  return `${hdr}
                    ${toolObj.interactive === 'leitner' ? `<div class="grid grid-cols-6 gap-1.5 text-center text-[11px]">${[1,2,3,4,5,6].map((b)=>`<div class="p-2 rounded-xl bg-slate-100 dark:bg-slate-800"><div class="font-bold">Box ${b}</div><div class="text-indigo-600 font-black">${state.flashcards.filter(c=>c.leitnerBox===b).length}</div></div>`).join('')}</div>` : ''}
                    ${curCard ? `
                      <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-3">
                        <div class="text-[11px] font-semibold text-slate-400">Deck: ${esc(curCard.deck)} • Box ${curCard.leitnerBox} • Stability: ${curCard.stability.toFixed(1)}d • Due Now: ${due.length}</div>
                        <div class="text-xl font-bold">${esc(curCard.front)}</div>
                        ${state.ui.showCardBack ? `<div class="pt-3 border-t border-slate-200 dark:border-slate-700 text-base text-emerald-700 dark:text-emerald-300 font-semibold">${esc(curCard.back)}</div>
                          <div class="grid grid-cols-4 gap-2 pt-2">
                            <button data-fsrs-rate="1" class="py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Again<br/><span class="font-normal opacity-80">15m</span></button>
                            <button data-fsrs-rate="2" class="py-2 rounded-xl bg-amber-600 text-white text-xs font-bold">Hard<br/><span class="font-normal opacity-80">${intervals[2]}d</span></button>
                            <button data-fsrs-rate="3" class="py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Good<br/><span class="font-normal opacity-80">${intervals[3]}d</span></button>
                            <button data-fsrs-rate="4" class="py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Easy<br/><span class="font-normal opacity-80">${intervals[4]}d</span></button>
                          </div>`
                          : `<button id="fc-flip" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold">Show Answer</button>`}
                      </div>` : '<div class="text-sm text-slate-500">Add a flashcard on the right to begin!</div>'}
                  `;
                }

                if (toolObj.interactive === 'drawing') {
                  return `${hdr}
                    <div class="space-y-2.5">
                      <div class="flex flex-wrap items-center gap-2 text-xs">
                        <input id="draw-topic" placeholder="Concept to sketch (e.g. Synapse / Water Cycle)" class="flex-1 px-3 py-1.5 rounded-lg border bg-white dark:bg-slate-950"/>
                        <button id="draw-clear" class="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold">Clear Canvas</button>
                      </div>
                      <canvas id="study-draw-cv" width="520" height="240" class="w-full rounded-2xl bg-white border-2 border-slate-300 dark:border-slate-700 cursor-crosshair touch-none"></canvas>
                      <textarea id="draw-notes" rows="2" placeholder="Write concise dual-coded verbal explanation beside your sketch..." class="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 text-xs"></textarea>
                    </div>
                  `;
                }

                if (toolObj.interactive === 'blurting' || toolObj.interactive === 'feynman' || toolObj.interactive === 'recall' || toolObj.interactive === 'generation' || toolObj.interactive === 'quiz') {
                  const genText = state.ui.studyNotes || 'Spaced repetition strengthens long-term retention by spacing retrieval sessions right before forgetting occurs.';
                  const masked = genText.split(' ').map((w, i) => (w.length > 4 && i % 3 === 1) ? w[0] + '_'.repeat(Math.min(5, w.length - 1)) : w).join(' ');
                  return `${hdr}
                    <div class="space-y-3">
                      ${toolObj.interactive === 'generation' ? `<div class="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-sm font-mono leading-relaxed">${esc(masked)}</div>` : ''}
                      <textarea id="study-work-area" rows="5" placeholder="${toolObj.interactive === 'feynman' ? 'Explain this concept as simply as possible (as if teaching a 12-year-old)...' : 'Write everything you recall from memory without peeking at your notes...'}" class="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"></textarea>
                      <div class="flex flex-wrap gap-2">
                        <button id="study-check-gaps" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Compare Against Notes & Score Recall</button>
                      </div>
                      <div id="study-gap-out" class="text-xs text-slate-600 dark:text-slate-300"></div>
                    </div>
                  `;
                }

                if (toolObj.interactive === 'error_log') {
                  return `${hdr}
                    <form id="err-form" class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input id="err-topic" required placeholder="Question / Topic" class="px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-950"/>
                      <select id="err-cat" class="px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-950"><option>Conceptual Gap</option><option>Retrieval Lapse</option><option>Misread Prompt</option><option>Careless Slip</option></select>
                      <button class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Log Error</button>
                    </form>
                    <div class="space-y-1.5">${state.errorLogs.map((e)=>`<div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs flex justify-between"><span><strong>${esc(e.topic)}</strong></span><span class="text-rose-500 font-semibold">${esc(e.type)}</span></div>`).join('') || '<div class="text-xs text-slate-400">No study errors logged yet.</div>'}</div>
                  `;
                }

                if (toolObj.interactive === 'concept_map') {
                  return `${hdr}
                    <form id="cm-form" class="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <input id="cm-a" required placeholder="Concept A" class="px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-950"/>
                      <input id="cm-rel" required placeholder="Relation (e.g. causes)" class="px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-950"/>
                      <input id="cm-b" required placeholder="Concept B" class="px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-950"/>
                      <button class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Link Nodes</button>
                    </form>
                    <div class="flex flex-wrap gap-2">${state.conceptLinks.map((l)=>`<div class="px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold">${esc(l.a)} <span class="text-indigo-500">— ${esc(l.rel)} →</span> ${esc(l.b)}</div>`).join('')}</div>
                  `;
                }

                return `${hdr}
                  <div class="space-y-2.5">
                    ${(toolObj.steps || ['Review your material actively', 'Test recall without looking', 'Schedule spaced follow-up']).map((s, i) => `<label class="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs"><input type="checkbox" class="rounded text-indigo-600"/><span><strong>Step ${i+1}:</strong> ${esc(s)}</span></label>`).join('')}
                  </div>
                `;
              })()}
            </div>

            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 class="font-bold text-sm">Add Flashcards & Import Study Notes</h3>
              <form id="fc-add-form" class="space-y-2">
                <input id="fc-deck" placeholder="Deck (e.g. Biology)" value="General" class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"/>
                <input id="fc-front" required placeholder="Front / Question" class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"/>
                <input id="fc-back" required placeholder="Back / Answer" class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"/>
                <button type="submit" class="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Add FSRS Card</button>
              </form>
              <div class="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div class="text-xs font-bold">Bulk Import Notes (Front | Back per line)</div>
                <textarea id="fc-bulk" rows="3" placeholder="Ohm's Law | V = I × R&#10;Hippocampus | Consolidates episodic & spatial memory" class="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"></textarea>
                <button id="fc-bulk-btn" class="w-full py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Import & Generate Cards</button>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    research(state, AB) {
      const rq = state.ui.researchQuery || '';
      const rTopic = state.ui.researchTopic || 'all';
      const topics = [...new Set(state.papers.map((p) => p.topic))];
      const list = state.papers.filter((p) => {
        if (rTopic !== 'all' && p.topic !== rTopic) return false;
        if (rq && !(p.title + p.authors + p.findings + p.topic).toLowerCase().includes(rq.toLowerCase())) return false;
        return true;
      });
      return `
        <div class="space-y-6">
          <div>
            <h1 class="text-2xl font-black">Scientific Research Library & Evidence System</h1>
            <p class="text-xs text-slate-500">Peer-reviewed neuroscience & learning science studies with verified DOIs and source links—zero fabricated citations.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${Object.entries(AB.EVIDENCE_LEVELS).map(([k, v]) => `<div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">${evBadge(k, AB)}<p class="text-[11px] text-slate-500">${esc(v.desc)}</p></div>`).join('')}
          </div>

          <div class="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 space-y-3">
            <h2 class="text-base font-black text-amber-900 dark:text-amber-200">Brain-Training Myths vs. Scientific Consensus</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${AB.BRAIN_TRAINING_MYTHS.map((m) => `
                <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/70 dark:border-slate-800 space-y-1.5 text-xs">
                  <div class="font-bold text-rose-600 dark:text-rose-400">Myth: "${esc(m.myth)}"</div>
                  <div class="text-slate-700 dark:text-slate-300"><strong>Evidence:</strong> ${esc(m.reality)}</div>
                  <div class="text-emerald-700 dark:text-emerald-400"><strong>What Works:</strong> ${esc(m.whatWorks)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2">
            <input id="res-search" value="${esc(rq)}" placeholder="Search papers by author, title, topic, or finding..." class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"/>
            <select id="res-topic" class="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold">
              <option value="all">All Topics (${state.papers.length})</option>
              ${topics.map((t) => `<option value="${esc(t)}" ${rTopic === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
          </div>

          <div class="space-y-3">
            ${list.map((p) => `
              <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div class="space-y-0.5">
                    <a href="${esc(p.url)}" target="_blank" rel="noopener" class="font-bold text-base text-indigo-600 dark:text-indigo-400 hover:underline">${esc(p.title)} ↗</a>
                    <div class="text-xs text-slate-500">${esc(p.authors)} (${p.year}) • <em>${esc(p.journal)}</em> • DOI: <span class="font-mono">${esc(p.doi)}</span></div>
                  </div>
                  ${evBadge(p.evidence, AB)}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl">
                  <div><strong>Design:</strong> ${esc(p.studyDesign)}</div>
                  <div><strong>Population:</strong> ${esc(p.population)}</div>
                  <div><strong>Sample:</strong> ${esc(p.sampleSize)}</div>
                </div>
                <p class="text-xs text-slate-700 dark:text-slate-300"><strong>Findings:</strong> ${esc(p.findings)}</p>
                <p class="text-xs text-slate-500"><strong>Limitations:</strong> ${esc(p.limitations)}</p>
                <p class="text-xs text-emerald-700 dark:text-emerald-400"><strong>Practical Application:</strong> ${esc(p.applications)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    challenges(state, AB) {
      const dailyGame = state.games[(new Date().getDate() * 7) % state.games.length];
      return `
        <div class="space-y-6">
          <div>
            <h1 class="text-2xl font-black">Challenges, Achievements & Real-World Exercises</h1>
            <p class="text-xs text-slate-500">Mindful motivation without toxic streaks—plus 13 offline real-world cognitive exercises.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-5 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white space-y-3">
              <div class="text-xs font-bold uppercase opacity-90">Daily Focus Challenge</div>
              <div class="text-xl font-black">${esc(dailyGame.title)}</div>
              <p class="text-xs text-amber-50">${esc(dailyGame.instructions)}</p>
              <button data-play-game="${dailyGame.id}" class="px-4 py-2 rounded-xl bg-white text-orange-700 font-bold text-xs">Accept Challenge (+75 XP)</button>
            </div>
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div class="text-sm font-bold">Private Friend Challenge Code</div>
              <p class="text-xs text-slate-500">Generate a shareable challenge code for a friend—no account required.</p>
              <div class="flex gap-2">
                <input id="friend-code" readonly value="AIR-${dailyGame.id}-LV${state.profile.level}-${state.profile.xp}" class="flex-1 px-3 py-2 rounded-xl border bg-slate-50 dark:bg-slate-800 font-mono text-xs font-bold"/>
                <button id="copy-friend-code" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Copy</button>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <h2 class="text-lg font-bold">Achievements (${state.achievements.length} / ${AB.ACHIEVEMENTS.length})</h2>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${AB.ACHIEVEMENTS.map((a) => {
                const unlocked = state.achievements.includes(a.id);
                return `<div class="p-3.5 rounded-2xl border ${unlocked ? 'border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 opacity-65'}">
                  <div class="text-2xl">${a.icon}</div>
                  <div class="text-xs font-bold mt-1">${esc(a.title)}</div>
                  <div class="text-[11px] text-slate-500">${esc(a.desc)}</div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div class="space-y-3">
            <h2 class="text-lg font-bold">13 Real-World Brain Exercises</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              ${AB.REAL_WORLD_EXERCISES.map((ex) => {
                const count = state.realWorldLogs.filter((l) => l.exerciseId === ex.id).length;
                return `<div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3">
                  <div class="space-y-1.5">
                    <div class="flex justify-between text-[11px] font-semibold text-indigo-600"><span>${esc(ex.domain)}</span><span>~${ex.duration} min • Logged ${count}×</span></div>
                    <h3 class="font-bold text-sm">${esc(ex.name)}</h3>
                    <p class="text-xs text-slate-500">${esc(ex.instructions)}</p>
                  </div>
                  <button data-rw-log="${ex.id}" class="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Log Practice & Reflection (+40 XP)</button>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    },

    progress(state, AB) {
      const practised = state.sessions.filter((s) => !s.isUnfamiliar);
      const avgAcc = practised.length ? Math.round((practised.reduce((a, s) => a + s.accuracy, 0) / practised.length) * 100) : 0;
      const avgRt = practised.length ? Math.round(practised.reduce((a, s) => a + (s.avgReactionMs || 0), 0) / practised.length) : 0;
      const maxSeq = practised.reduce((m, s) => Math.max(m, s.maxSequenceLength || 0), 0);
      const days = Array.from({ length: 28 }, (_, i) => {
        const d = new Date(Date.now() - (27 - i) * 86400000).toISOString().slice(0, 10);
        const cnt = state.sessions.filter((s) => (s.playedAt || '').slice(0, 10) === d).length;
        return { d, cnt };
      });
      return `
        <div class="space-y-6">
          <div>
            <h1 class="text-2xl font-black">Progress Tracking & Analytics</h1>
            <p class="text-xs text-slate-500">Transparent domain metrics separating practised-game improvement from baseline/unfamiliar tasks and real-world learning—no fabricated IQ or brain age.</p>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-xs text-slate-500">Practised Accuracy</div><div class="text-2xl font-black text-indigo-600">${avgAcc}%</div></div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-xs text-slate-500">Mean Reaction Time</div><div class="text-2xl font-black">${avgRt ? avgRt + ' ms' : '—'}</div></div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-xs text-slate-500">Max Sequence Span</div><div class="text-2xl font-black text-emerald-600">${maxSeq || '—'}</div></div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-xs text-slate-500">Real-World & FSRS Logs</div><div class="text-2xl font-black text-amber-600">${state.realWorldLogs.length + state.flashcards.reduce((a,c)=>a+c.reps,0)}</div></div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <h2 class="font-bold text-sm">Accuracy & Score Trend (Practised Games)</h2>
              <div class="relative h-72"><canvas id="chart-trend"></canvas></div>
            </div>
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <h2 class="font-bold text-sm">8-Domain Skill Radar</h2>
              <div class="relative h-72"><canvas id="chart-radar"></canvas></div>
            </div>
          </div>

          <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 class="font-bold text-sm">28-Day Practice Consistency Heatmap</h2>
            <div class="grid grid-cols-7 sm:grid-cols-14 gap-1.5">
              ${days.map((x) => `<div title="${x.d}: ${x.cnt} sessions" class="h-7 rounded-md ${x.cnt === 0 ? 'bg-slate-100 dark:bg-slate-800' : x.cnt === 1 ? 'bg-emerald-300 dark:bg-emerald-800' : 'bg-emerald-500'} flex items-center justify-center text-[10px] font-bold ${x.cnt > 0 ? 'text-white' : 'text-slate-400'}">${x.cnt || ''}</div>`).join('')}
            </div>
          </div>
        </div>
      `;
    },

    profile(state, AB) {
      const p = state.profile;
      const a = p.accessibility;
      return `
        <div class="space-y-6 max-w-3xl">
          <div>
            <h1 class="text-2xl font-black">Profile, Accessibility & Privacy</h1>
            <p class="text-xs text-slate-500">All training data is stored locally in your browser by default. Export or wipe your data anytime.</p>
          </div>

          <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 class="font-bold text-base">Appearance & Unlockable Themes</h2>
            <div class="flex flex-wrap gap-2">
              ${AB.UNLOCKABLE_THEMES.map((th) => {
                const locked = p.level < th.minLevel;
                return `<button data-set-theme="${th.id}" ${locked ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${p.theme === th.id ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300' : 'border-slate-200 dark:border-slate-700'} ${locked ? 'opacity-45 cursor-not-allowed' : ''}">${esc(th.name)} ${locked ? `(Lv ${th.minLevel})` : ''}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-sm">
            <h2 class="font-bold text-base">Accessibility & Healthy Limits</h2>
            <label class="flex items-center justify-between"><span>Sound Effects & Web Audio Cues</span><input id="set-sound" type="checkbox" ${a.sound ? 'checked' : ''} class="w-4 h-4"/></label>
            <label class="flex items-center justify-between"><span>Reduced Motion (Disable Transitions)</span><input id="set-motion" type="checkbox" ${a.reducedMotion ? 'checked' : ''} class="w-4 h-4"/></label>
            <label class="flex items-center justify-between"><span>High Contrast Mode</span><input id="set-contrast" type="checkbox" ${a.highContrast ? 'checked' : ''} class="w-4 h-4"/></label>
            <label class="flex items-center justify-between"><span>Configurable Daily Training Limit (minutes)</span><input id="set-limit" type="number" min="5" max="120" value="${a.dailyLimitMin}" class="w-20 px-2 py-1 rounded-lg border bg-white dark:bg-slate-950 text-center text-xs font-bold"/></label>
            <label class="flex items-center justify-between"><span>Age-Appropriate Mode</span><select id="set-age" class="px-3 py-1 rounded-lg border bg-white dark:bg-slate-950 text-xs font-bold"><option value="youth" ${p.ageGroup==='youth'?'selected':''}>Youth</option><option value="adult" ${p.ageGroup==='adult'?'selected':''}>Adult</option><option value="older_adult" ${p.ageGroup==='older_adult'?'selected':''}>Older Adult</option></select></label>
          </div>

          <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 class="font-bold text-base">Privacy & Data Portability</h2>
            <p class="text-xs text-slate-500">Zero tracking, zero data selling. Cloud sync (Supabase/PostgreSQL) is strictly optional via self-hosted deployment.</p>
            <div class="flex flex-wrap gap-2.5">
              <button id="btn-export-json" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Export Data (JSON)</button>
              <button id="btn-wipe-data" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Delete All Local Data</button>
              <button data-nav="admin" class="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">Open Admin Console</button>
            </div>
          </div>
        </div>
      `;
    },

    admin(state, AB) {
      return `
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <div><h1 class="text-2xl font-black">Administration Console</h1><p class="text-xs text-slate-500">Manage games catalog, evidence classifications, research references, and consent-based local telemetry.</p></div>
            <button data-nav="profile" class="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">← Back</button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 class="font-bold text-sm">Add Peer-Reviewed Research Reference</h2>
              <form id="adm-paper-form" class="space-y-2">
                <input id="ap-title" required placeholder="Paper Title" class="w-full px-3 py-2 rounded-lg border text-xs bg-white dark:bg-slate-950"/>
                <input id="ap-authors" required placeholder="Authors" class="w-full px-3 py-2 rounded-lg border text-xs bg-white dark:bg-slate-950"/>
                <div class="grid grid-cols-2 gap-2">
                  <input id="ap-year" type="number" required value="2024" class="px-3 py-2 rounded-lg border text-xs bg-white dark:bg-slate-950"/>
                  <input id="ap-doi" required placeholder="DOI (e.g. 10.1037/...)" class="px-3 py-2 rounded-lg border text-xs bg-white dark:bg-slate-950"/>
                </div>
                <input id="ap-url" required placeholder="https://pubmed.ncbi.nlm.nih.gov/..." class="w-full px-3 py-2 rounded-lg border text-xs bg-white dark:bg-slate-950"/>
                <textarea id="ap-find" required rows="2" placeholder="Verified key findings..." class="w-full p-2.5 rounded-lg border text-xs bg-white dark:bg-slate-950"></textarea>
                <button type="submit" class="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Publish Reference</button>
              </form>
            </div>

            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 class="font-bold text-sm">Manage Game Evidence & Availability</h2>
              <div class="max-h-72 overflow-y-auto space-y-1.5">
                ${state.games.slice(0, 25).map((g) => `
                  <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs">
                    <span class="truncate pr-2 font-medium">#${g.id} ${esc(g.title)}</span>
                    <div class="flex items-center gap-1.5">
                      <select data-adm-ev="${g.id}" class="adm-ev-sel px-1.5 py-1 rounded border bg-white dark:bg-slate-900 text-[11px]">
                        ${Object.keys(AB.EVIDENCE_LEVELS).map(k=>`<option value="${k}" ${g.evidence===k?'selected':''}>${k}</option>`).join('')}
                      </select>
                      <button data-adm-toggle="${g.id}" class="px-2 py-1 rounded text-[11px] font-bold ${g.disabled ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">${g.disabled ? 'Off' : 'On'}</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = { VIEWS };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.VIEWS = VIEWS; }
})();
