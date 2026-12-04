(function () {
  const WORDS_BANK = [
    'compass','lantern','glacier','violin','harbor','canyon','phoenix','telescope','marble','orchard',
    'prism','anchor','volcano','velvet','falcon','crystal','bridge','meadow','horizon','quartz',
    'feather','beacon','citadel','aurora','pendulum','mosaic','cypress','comet','emerald','whisper',
    'cascade','labyrinth','summit','solstice','tapestry','nebula','kestrel','obsidian','saffron','voyage'
  ];
  const OBJECTS_BANK = [
    { icon: '🧭', name: 'Compass', color: 'gold' }, { icon: '🔑', name: 'Key', color: 'gold' },
    { icon: '🍎', name: 'Apple', color: 'red' }, { icon: '📘', name: 'Book', color: 'blue' },
    { icon: '🎸', name: 'Guitar', color: 'amber' }, { icon: '⏰', name: 'Clock', color: 'red' },
    { icon: '🔭', name: 'Telescope', color: 'blue' }, { icon: '🌿', name: 'Leaf', color: 'green' },
    { icon: '🕯️', name: 'Candle', color: 'amber' }, { icon: '💎', name: 'Gem', color: 'blue' },
    { icon: '🎩', name: 'Hat', color: 'dark' }, { icon: '☕', name: 'Mug', color: 'amber' },
    { icon: '🪶', name: 'Feather', color: 'teal' }, { icon: '📷', name: 'Camera', color: 'dark' },
    { icon: '🔔', name: 'Bell', color: 'gold' }, { icon: '☂️', name: 'Umbrella', color: 'violet' },
    { icon: '🧩', name: 'Puzzle', color: 'green' }, { icon: '🪁', name: 'Kite', color: 'red' }
  ];
  const COLORS_META = [
    { name: 'Red', hex: '#ef4444', shape: '●' },
    { name: 'Blue', hex: '#3b82f6', shape: '■' },
    { name: 'Green', hex: '#10b981', shape: '▲' },
    { name: 'Amber', hex: '#f59e0b', shape: '◆' },
    { name: 'Violet', hex: '#8b5cf6', shape: '★' },
    { name: 'Teal', hex: '#14b8a6', shape: '✚' }
  ];
  const FIRST_NAMES = ['Aarav','Maya','Liam','Sofia','Kenji','Elena','Noah','Priya','Lucas','Nadia','Omar','Clara','Ethan','Zara','Mateo','Hana'];
  const LAST_NAMES = ['Patel','Chen','Rivera','Novak','Sato','Brooks','Mehta','Kim','Silva','Okafor','Vance','Singh'];

  function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // Procedural Original SVG Portrait Generator (no external images, distinct features)
  function generateFaceSVG(seed) {
    const skins = ['#f6d5b8', '#e5b887', '#c68642', '#8d5524', '#f1c27d', '#d8a47f'];
    const hairs = ['#1e293b', '#78350f', '#d97706', '#475569', '#92400e', '#0f172a'];
    const shirts = ['#2563eb', '#059669', '#dc2626', '#7c3aed', '#d97706', '#0891b2'];
    const skin = skins[seed % skins.length];
    const hair = hairs[(seed * 3) % hairs.length];
    const shirt = shirts[(seed * 5) % shirts.length];
    const hasGlasses = seed % 3 === 0;
    const smile = seed % 2 === 0 ? 'M38,64 Q50,74 62,64' : 'M40,66 Q50,68 60,66';
    const hairStyle = seed % 4;
    let hairSvg = `<path d="M22,42 Q24,14 50,14 Q76,14 78,42 Q66,28 50,28 Q34,28 22,42Z" fill="${hair}"/>`;
    if (hairStyle === 1) hairSvg = `<circle cx="50" cy="30" r="28" fill="${hair}"/>`;
    if (hairStyle === 2) hairSvg = `<rect x="22" y="14" width="56" height="22" rx="10" fill="${hair}"/>`;
    if (hairStyle === 3) hairSvg = `<path d="M20,48 Q20,10 50,12 Q80,10 80,48 L74,34 Q50,24 26,34 Z" fill="${hair}"/>`;
    return `<svg viewBox="0 0 100 100" class="w-full h-full rounded-xl bg-slate-100 dark:bg-slate-800">
      <path d="M18,100 Q50,76 82,100 Z" fill="${shirt}"/>
      ${hairSvg}
      <circle cx="50" cy="52" r="24" fill="${skin}"/>
      <circle cx="41" cy="48" r="3" fill="#0f172a"/>
      <circle cx="59" cy="48" r="3" fill="#0f172a"/>
      ${hasGlasses ? '<rect x="33" y="42" width="15" height="11" rx="3" fill="none" stroke="#1e293b" stroke-width="2"/><rect x="52" y="42" width="15" height="11" rx="3" fill="none" stroke="#1e293b" stroke-width="2"/><line x1="48" y1="47" x2="52" y2="47" stroke="#1e293b" stroke-width="2"/>' : ''}
      <path d="${smile}" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  // Procedural Abstract Geometric Art SVG Generator (for Abstract Image Memorisation)
  function generateAbstractSVG(seed) {
    const palette = ['#2563eb', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#ef4444'];
    const c1 = palette[seed % palette.length];
    const c2 = palette[(seed * 3 + 2) % palette.length];
    const c3 = palette[(seed * 7 + 4) % palette.length];
    const rot = (seed * 37) % 360;
    return `<svg viewBox="0 0 100 100" class="w-full h-full rounded-xl bg-slate-900">
      <g transform="rotate(${rot} 50 50)">
        <rect x="16" y="16" width="68" height="68" rx="${(seed % 5) * 8}" fill="${c1}" opacity="0.35"/>
        <circle cx="${30 + (seed % 40)}" cy="${30 + ((seed * 7) % 40)}" r="${14 + (seed % 14)}" fill="${c2}"/>
        <polygon points="50,14 ${20 + (seed % 25)},84 ${80 - (seed % 25)},84" fill="${c3}" opacity="0.8"/>
        <line x1="10" y1="${20 + (seed % 60)}" x2="90" y2="${80 - (seed % 60)}" stroke="#fff" stroke-width="3" opacity="0.7"/>
      </g>
    </svg>`;
  }

  // Shared helper for timer-safe sessions
  function makeTimerManager() {
    const timers = new Set();
    const intervals = new Set();
    const rafs = new Set();
    const listeners = [];
    return {
      setTimeout(fn, ms) {
        const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
        timers.add(id);
        return id;
      },
      setInterval(fn, ms) {
        const id = setInterval(fn, ms);
        intervals.add(id);
        return id;
      },
      raf(fn) {
        const id = requestAnimationFrame(fn);
        rafs.add(id);
        return id;
      },
      on(target, ev, fn) {
        target.addEventListener(ev, fn);
        listeners.push([target, ev, fn]);
      },
      clearAll() {
        timers.forEach((id) => clearTimeout(id));
        intervals.forEach((id) => clearInterval(id));
        rafs.forEach((id) => cancelAnimationFrame(id));
        listeners.forEach(([t, e, f]) => t.removeEventListener(e, f));
        timers.clear(); intervals.clear(); rafs.clear(); listeners.length = 0;
      }
    };
  }

  const ENGINES_PART1 = {
    // 1. N-BACK ENGINE (Single, Dual, Triple N-Back)
    nback(game, container, opts) {
      const tm = makeTimerManager();
      const channels = game.config.channels || 1;
      const n = Math.min(4, Math.max(1, opts.params.nBack || 2));
      const totalTrials = Math.min(20, Math.max(12, opts.params.trials + n));
      const letters = ['C', 'H', 'K', 'L', 'Q', 'R', 'S', 'T'];
      const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899'];
      const seq = [];
      for (let i = 0; i < totalTrials; i++) {
        const pos = i >= n && Math.random() < 0.34 ? seq[i - n].pos : randInt(0, 8);
        const letter = i >= n && Math.random() < 0.34 ? seq[i - n].letter : pick(letters);
        const color = i >= n && Math.random() < 0.34 ? seq[i - n].color : pick(colors);
        seq.push({ pos, letter, color });
      }

      let idx = -1, paused = false, destroyed = false;
      let pressed = { pos: false, audio: false, color: false };
      let hits = 0, totalTargets = 0, falseAlarms = 0, correctRejects = 0;
      const rts = [];
      let trialStart = 0;
      const stepMs = Math.max(1500, opts.params.exposureMs + 900);

      container.innerHTML = `
        <div class="max-w-lg mx-auto text-center space-y-4">
          <div class="flex justify-between items-center text-sm font-medium text-slate-600 dark:text-slate-300">
            <span>Mode: <strong>${n}-Back</strong> (${channels} channel${channels > 1 ? 's' : ''})</span>
            <span id="nb-progress">Trial 0 / ${totalTrials}</span>
          </div>
          <div id="nb-grid" class="grid grid-cols-3 gap-2.5 max-w-xs mx-auto aspect-square p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            ${Array.from({ length: 9 }, (_, i) => `<div data-cell="${i}" class="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-2xl font-bold transition-all duration-150"></div>`).join('')}
          </div>
          <div id="nb-audio-badge" class="h-7 text-sm font-semibold text-indigo-600 dark:text-indigo-400"></div>
          <div class="flex flex-wrap justify-center gap-2">
            <button id="nb-btn-pos" class="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition">Position Match (A)</button>
            ${channels >= 2 ? '<button id="nb-btn-aud" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition">Audio Match (L)</button>' : ''}
            ${channels >= 3 ? '<button id="nb-btn-col" class="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-sm transition">Colour Match (S)</button>' : ''}
          </div>
          <div id="nb-fb" class="h-6 text-sm font-medium"></div>
        </div>
      `;

      const cells = Array.from(container.querySelectorAll('[data-cell]'));
      const progEl = container.querySelector('#nb-progress');
      const audEl = container.querySelector('#nb-audio-badge');
      const fbEl = container.querySelector('#nb-fb');

      function scoreTrial() {
        if (idx < n) return;
        const cur = seq[idx], prev = seq[idx - n];
        const checks = [['pos', cur.pos === prev.pos]];
        if (channels >= 2) checks.push(['audio', cur.letter === prev.letter]);
        if (channels >= 3) checks.push(['color', cur.color === prev.color]);
        checks.forEach(([key, isTarget]) => {
          if (isTarget) {
            totalTargets++;
            if (pressed[key]) hits++;
          } else {
            if (pressed[key]) falseAlarms++;
            else correctRejects++;
          }
        });
      }

      function handleMatch(type) {
        if (paused || idx < n || pressed[type]) return;
        pressed[type] = true;
        rts.push(Date.now() - trialStart);
        const cur = seq[idx], prev = seq[idx - n];
        const ok = (type === 'pos' && cur.pos === prev.pos) ||
                   (type === 'audio' && cur.letter === prev.letter) ||
                   (type === 'color' && cur.color === prev.color);
        fbEl.textContent = ok ? '✓ Match!' : '✗ No match';
        fbEl.className = 'h-6 text-sm font-semibold ' + (ok ? 'text-emerald-600' : 'text-rose-500');
        ok ? opts.audio.playCorrect() : opts.audio.playWrong();
      }

      container.querySelector('#nb-btn-pos').addEventListener('click', () => handleMatch('pos'));
      if (channels >= 2) container.querySelector('#nb-btn-aud').addEventListener('click', () => handleMatch('audio'));
      if (channels >= 3) container.querySelector('#nb-btn-col').addEventListener('click', () => handleMatch('color'));
      tm.on(window, 'keydown', (e) => {
        if (paused) return;
        const k = e.key.toLowerCase();
        if (k === 'a' || (channels === 1 && k === ' ')) { e.preventDefault(); handleMatch('pos'); }
        if (k === 'l' && channels >= 2) handleMatch('audio');
        if (k === 's' && channels >= 3) handleMatch('color');
      });

      function nextStep() {
        if (destroyed || paused) return;
        if (idx >= 0) scoreTrial();
        idx++;
        if (idx >= totalTrials) {
          const totalChecks = Math.max(1, totalTargets + falseAlarms + correctRejects);
          const acc = Math.max(0, Math.min(1, (hits + correctRejects) / totalChecks));
          const avgRt = rts.length ? Math.round(rts.reduce((a, b) => a + b, 0) / rts.length) : 1200;
          opts.onFinish({ accuracy: acc, avgReactionMs: avgRt, maxSequenceLength: n, details: `${hits}/${totalTargets} target matches hit, ${falseAlarms} false alarms.` });
          return;
        }
        pressed = { pos: false, audio: false, color: false };
        fbEl.textContent = '';
        progEl.textContent = `Trial ${idx + 1} / ${totalTrials}`;
        const item = seq[idx];
        cells.forEach((c) => { c.style.backgroundColor = ''; c.textContent = ''; c.classList.remove('scale-105', 'shadow-lg'); });
        const active = cells[item.pos];
        active.style.backgroundColor = channels >= 3 ? item.color : '#2563eb';
        active.classList.add('scale-105', 'shadow-lg');
        if (channels >= 2) {
          audEl.textContent = `Audio cue: "${item.letter}"`;
          opts.audio.speak(item.letter, 1.15);
        } else {
          opts.audio.playTick();
        }
        trialStart = Date.now();
        tm.setTimeout(() => {
          if (destroyed) return;
          active.style.backgroundColor = '';
          active.classList.remove('scale-105', 'shadow-lg');
        }, Math.round(stepMs * 0.55));
        tm.setTimeout(nextStep, stepMs);
      }

      return {
        start() { tm.setTimeout(nextStep, 500); },
        pause() { paused = true; tm.clearAll(); },
        resume() { if (paused && !destroyed) { paused = false; tm.setTimeout(nextStep, 600); } },
        destroy() { destroyed = true; tm.clearAll(); }
      };
    },

    // 2. SPAN ENGINE (Forward/Backward Digit, Letter-Number, Running, Auditory, Reconstruct, Colour, Spoken, Long, Alphabet)
    span(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      const rounds = mode === 'long_number' ? 1 : 3;
      let round = 0, correctRounds = 0, maxSpan = 0, paused = false, destroyed = false;
      const baseLen = mode === 'long_number' ? Math.min(24, 10 + opts.params.level * 2) : Math.min(10, Math.max(4, opts.params.sequenceLength - 1));
      const rts = [];

      function buildRound() {
        const len = baseLen + (round > 0 && mode !== 'long_number' ? round : 0);
        if (mode === 'auditory_tones') {
          const items = Array.from({ length: len }, () => randInt(0, 5));
          return { items, expected: items.map(String), type: 'tones' };
        }
        if (mode === 'color_seq') {
          const items = Array.from({ length: len }, () => randInt(0, 5));
          return { items, expected: items.map(String), type: 'colors' };
        }
        if (mode === 'reconstruct') {
          const pool = shuffle(['★','▲','●','◆','✚','☀','☾','⚓','⚡','❄']).slice(0, Math.min(8, len));
          return { items: pool, expected: pool, type: 'tiles' };
        }
        if (mode === 'letter_number') {
          const half = Math.max(2, Math.floor(len / 2));
          const nums = shuffle(['1','2','3','4','5','6','7','8','9']).slice(0, half);
          const lets = shuffle(['A','B','C','D','E','F','G','H','K','M','P','R']).slice(0, half);
          const items = shuffle([...nums, ...lets]);
          const expected = [...nums.sort(), ...lets.sort()];
          return { items, expected, type: 'text', hint: 'Type numbers ascending, then letters alphabetically (no spaces).' };
        }
        if (mode === 'alpha_seq') {
          const lets = Array.from({ length: len }, () => pick(['A','B','C','D','E','F','G','H','J','K','L','M','N','P','R','S','T','V','W','Z']));
          return { items: lets, expected: lets, type: 'text', hint: 'Type the exact letter sequence.' };
        }
        if (mode === 'running') {
          const totalStream = len + randInt(3, 5);
          const k = Math.min(5, Math.max(3, Math.floor(len * 0.65)));
          const items = Array.from({ length: totalStream }, () => String(randInt(0, 9)));
          return { items, expected: items.slice(-k), type: 'text', hint: `Recall ONLY the last ${k} digits in order.` };
        }
        const digits = Array.from({ length: len }, () => String(randInt(0, 9)));
        const expected = mode === 'backward_digit' ? digits.slice().reverse() : digits;
        return {
          items: digits,
          expected,
          type: 'text',
          spoken: mode === 'spoken_numbers',
          chunked: mode === 'long_number',
          hint: mode === 'backward_digit' ? 'Enter the digits in REVERSE order.' : 'Enter the exact digits in forward order.'
        };
      }

      function runRound() {
        if (destroyed) return;
        const r = buildRound();
        container.innerHTML = `
          <div class="max-w-lg mx-auto text-center space-y-5">
            <div class="flex justify-between text-sm text-slate-500 dark:text-slate-400">
              <span>Round ${round + 1} / ${rounds}</span>
              <span>Length: <strong>${r.expected.length}</strong></span>
            </div>
            <div id="sp-stage" class="min-h-[140px] flex flex-col items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6">
              <div id="sp-stimulus" class="text-4xl font-extrabold tracking-widest text-indigo-600 dark:text-indigo-400">Get Ready...</div>
              <p id="sp-sub" class="text-xs text-slate-500 mt-2">${r.hint || 'Watch & listen carefully'}</p>
            </div>
            <div id="sp-input-area" class="hidden space-y-3"></div>
          </div>
        `;
        const stimEl = container.querySelector('#sp-stimulus');
        const inputArea = container.querySelector('#sp-input-area');

        if (r.chunked) {
          const chunks = r.items.join('').match(/.{1,4}/g).join('  ');
          stimEl.className = 'text-2xl sm:text-3xl font-mono font-bold tracking-wider text-indigo-600 dark:text-indigo-400';
          stimEl.textContent = chunks;
          const studyMs = Math.max(5000, r.items.length * 750);
          tm.setTimeout(() => showInput(r, stimEl, inputArea), studyMs);
          return;
        }

        let i = 0;
        const showInterval = Math.max(550, Math.min(1100, opts.params.exposureMs * 0.75));
        function showNext() {
          if (destroyed || paused) return;
          if (i >= r.items.length) {
            showInput(r, stimEl, inputArea);
            return;
          }
          const val = r.items[i];
          if (r.type === 'tones') {
            stimEl.textContent = `♪ Tone ${val + 1}`;
            opts.audio.playNoteIndex(val, 0.35);
          } else if (r.type === 'colors') {
            const cm = COLORS_META[val];
            stimEl.innerHTML = `<span class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white text-2xl shadow" style="background:${cm.hex}">${cm.shape} ${cm.name}</span>`;
            opts.audio.playNoteIndex(val, 0.22);
          } else {
            stimEl.textContent = val;
            if (r.spoken) opts.audio.speak(val, 1.0);
            else opts.audio.playTick();
          }
          i++;
          tm.setTimeout(() => {
            if (destroyed) return;
            stimEl.textContent = '•';
            tm.setTimeout(showNext, 220);
          }, showInterval);
        }
        tm.setTimeout(showNext, 600);
      }

      function showInput(r, stimEl, inputArea) {
        if (destroyed) return;
        const t0 = Date.now();
        stimEl.textContent = 'Recall Now';
        inputArea.classList.remove('hidden');

        if (r.type === 'tones' || r.type === 'colors' || r.type === 'tiles') {
          const userSeq = [];
          const buttons = r.type === 'tiles'
            ? shuffle(r.items).map((sym) => ({ val: sym, label: sym, style: '' }))
            : r.type === 'tones'
              ? [0,1,2,3,4,5].map((n) => ({ val: String(n), label: `♪ ${n + 1}`, style: '' }))
              : COLORS_META.map((c, idx) => ({ val: String(idx), label: `${c.shape} ${c.name}`, style: `background:${c.hex};color:#fff;` }));

          inputArea.innerHTML = `
            <div id="sp-picked" class="min-h-[40px] flex flex-wrap justify-center gap-1.5 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-lg font-bold"></div>
            <div class="grid grid-cols-3 gap-2">
              ${buttons.map((b) => `<button data-val="${b.val}" style="${b.style}" class="sp-pick py-3 rounded-xl font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:opacity-90 transition">${b.label}</button>`).join('')}
            </div>
          `;
          const pickedEl = inputArea.querySelector('#sp-picked');
          inputArea.querySelectorAll('.sp-pick').forEach((btn) => {
            btn.addEventListener('click', () => {
              const v = btn.dataset.val;
              if (r.type === 'tones') opts.audio.playNoteIndex(Number(v), 0.25);
              else opts.audio.playTick();
              userSeq.push(v);
              pickedEl.textContent = userSeq.map((u) => r.type === 'colors' ? COLORS_META[Number(u)].name : r.type === 'tones' ? `♪${Number(u)+1}` : u).join(' → ');
              if (userSeq.length === r.expected.length) {
                rts.push(Date.now() - t0);
                finishRound(userSeq, r.expected, stimEl);
              }
            });
          });
        } else {
          inputArea.innerHTML = `
            <form id="sp-form" class="flex flex-col sm:flex-row gap-2 justify-center">
              <input id="sp-inp" type="text" autocomplete="off" placeholder="Type sequence..." class="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-center text-xl font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
              <button type="submit" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">Submit</button>
            </form>
          `;
          const inp = inputArea.querySelector('#sp-inp');
          inp.focus();
          inputArea.querySelector('#sp-form').addEventListener('submit', (e) => {
            e.preventDefault();
            rts.push(Date.now() - t0);
            const clean = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, '').split('');
            finishRound(clean, r.expected, stimEl);
          });
        }
      }

      function finishRound(userArr, expArr, stimEl) {
        let matches = 0;
        expArr.forEach((v, i) => { if (userArr[i] === v) matches++; });
        const ratio = matches / Math.max(1, expArr.length);
        if (ratio === 1) {
          correctRounds += 1;
          maxSpan = Math.max(maxSpan, expArr.length);
          opts.audio.playCorrect();
          stimEl.textContent = `✓ Exact! (${matches}/${expArr.length})`;
        } else {
          correctRounds += ratio * 0.7;
          opts.audio.playWrong();
          stimEl.textContent = `${matches}/${expArr.length} matched (Ans: ${expArr.join('')})`;
        }
        round++;
        tm.setTimeout(() => {
          if (round >= rounds) {
            const avgRt = rts.length ? Math.round(rts.reduce((a, b) => a + b, 0) / rts.length) : 2000;
            opts.onFinish({
              accuracy: Math.min(1, correctRounds / rounds),
              avgReactionMs: avgRt,
              maxSequenceLength: maxSpan || expArr.length,
              details: `Completed ${rounds} span round(s). Max exact span: ${maxSpan || 0}.`
            });
          } else runRound();
        }, 1200);
      }

      return {
        start() { runRound(); },
        pause() { paused = true; tm.clearAll(); },
        resume() { if (paused && !destroyed) { paused = false; runRound(); } },
        destroy() { destroyed = true; tm.clearAll(); }
      };
    },

    // 3. COMPLEX SPAN (Operation Span, Reading Span, Mental Arithmetic Memory)
    complex_span(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      const steps = Math.min(6, Math.max(3, Math.floor(opts.params.level / 2) + 2));
      let destroyed = false;

      if (mode === 'mental_arith') {
        let total = randInt(5, 18);
        const ops = [{ text: `Start: ${total}`, val: total }];
        for (let i = 0; i < steps; i++) {
          const add = Math.random() < 0.65;
          const n = randInt(2, 9 + opts.params.level);
          total = add ? total + n : total - n;
          ops.push({ text: add ? `+ ${n}` : `− ${n}`, val: total });
        }
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div id="ma-disp" class="h-36 flex items-center justify-center text-5xl font-black rounded-2xl bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400">Ready...</div><form id="ma-form" class="hidden flex gap-2 justify-center"><input id="ma-inp" type="number" class="w-36 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-center text-2xl font-bold"/><button type="submit" class="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold">Check</button></form></div>`;
        const disp = container.querySelector('#ma-disp');
        const form = container.querySelector('#ma-form');
        let idx = 0;
        function nextOp() {
          if (destroyed) return;
          if (idx >= ops.length) {
            disp.textContent = '= ?';
            form.classList.remove('hidden');
            form.querySelector('#ma-inp').focus();
            const t0 = Date.now();
            form.addEventListener('submit', (e) => {
              e.preventDefault();
              const guess = Number(form.querySelector('#ma-inp').value);
              const ok = guess === total;
              ok ? opts.audio.playCorrect() : opts.audio.playWrong();
              opts.onFinish({ accuracy: ok ? 1 : Math.max(0, 1 - Math.abs(guess - total) / 20), avgReactionMs: Date.now() - t0, maxSequenceLength: steps, details: `Your answer: ${guess} | Exact total: ${total}` });
            });
            return;
          }
          disp.textContent = ops[idx].text;
          opts.audio.playTick();
          idx++;
          tm.setTimeout(nextOp, Math.max(950, opts.params.exposureMs));
        }
        return { start() { tm.setTimeout(nextOp, 600); }, pause() { tm.clearAll(); }, resume() { nextOp(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Operation Span & Reading Span
      const sentences = [
        { s: 'The bright silver moon orbits quietly around the ocean.', ok: false, word: 'OCEAN' },
        { s: 'Bakers knead warm dough before placing bread into the oven.', ok: true, word: 'OVEN' },
        { s: 'Libraries lend out bicycles made of melting strawberry ice.', ok: false, word: 'ICE' },
        { s: 'Astronomers point powerful telescopes toward distant glowing stars.', ok: true, word: 'STARS' },
        { s: 'Carpenters use sharp saws to cut timber for sturdy tables.', ok: true, word: 'TABLES' },
        { s: 'Penguins drive yellow buses across the dry desert sand.', ok: false, word: 'SAND' },
        { s: 'Musicians tune wooden violins carefully before every evening concert.', ok: true, word: 'CONCERT' }
      ];
      const letters = shuffle(['B','F','H','J','L','M','Q','R','X','K']);
      const items = Array.from({ length: steps }, (_, i) => {
        if (mode === 'rspan') {
          const item = sentences[i % sentences.length];
          return { prompt: item.s, isTrue: item.ok, target: item.word };
        }
        const a = randInt(2, 9), b = randInt(2, 7), c = randInt(1, 6);
        const real = a * b + c;
        const isTrue = Math.random() < 0.5;
        const shown = isTrue ? real : real + pick([-3, -2, 2, 3]);
        return { prompt: `(${a} × ${b}) + ${c} = ${shown}`, isTrue, target: letters[i] };
      });

      let step = 0, procCorrect = 0;
      const rts = [];

      function renderStep() {
        if (destroyed) return;
        if (step >= items.length) {
          const t0 = Date.now();
          container.innerHTML = `
            <div class="max-w-md mx-auto text-center space-y-4">
              <h3 class="text-lg font-bold">Recall all ${items.length} target ${mode === 'rspan' ? 'final words' : 'letters'} in order</h3>
              <form id="cs-rec" class="space-y-3">
                <input id="cs-inp" type="text" placeholder="${mode === 'rspan' ? 'word1, word2, ...' : 'e.g. BFHL'}" class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-center text-lg font-semibold"/>
                <button type="submit" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Submit Recall</button>
              </form>
            </div>
          `;
          container.querySelector('#cs-inp').focus();
          container.querySelector('#cs-rec').addEventListener('submit', (e) => {
            e.preventDefault();
            rts.push(Date.now() - t0);
            const raw = container.querySelector('#cs-inp').value.trim().toUpperCase();
            const userTokens = mode === 'rspan' ? raw.split(/[\s,]+/).filter(Boolean) : raw.replace(/[^A-Z]/g, '').split('');
            let memCorrect = 0;
            items.forEach((it, idx) => { if (userTokens[idx] === it.target) memCorrect++; });
            const acc = (memCorrect / items.length) * 0.7 + (procCorrect / items.length) * 0.3;
            opts.onFinish({
              accuracy: acc,
              avgReactionMs: Math.round(rts.reduce((a, b) => a + b, 0) / Math.max(1, rts.length)),
              maxSequenceLength: memCorrect,
              details: `Recalled ${memCorrect}/${items.length} items (${items.map(i => i.target).join(' ')}) | Verification: ${procCorrect}/${items.length}`
            });
          });
          return;
        }
        const cur = items[step];
        const t0 = Date.now();
        container.innerHTML = `
          <div class="max-w-lg mx-auto text-center space-y-5">
            <div class="text-xs uppercase tracking-wide text-slate-500">Step ${step + 1} of ${items.length}</div>
            <div class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xl font-bold">${cur.prompt}</div>
            <div class="flex justify-center gap-3">
              <button id="cs-t" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">${mode === 'rspan' ? 'Makes Sense' : 'True'}</button>
              <button id="cs-f" class="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold">${mode === 'rspan' ? 'Nonsense' : 'False'}</button>
            </div>
          </div>
        `;
        const judge = (ans) => {
          rts.push(Date.now() - t0);
          if (ans === cur.isTrue) { procCorrect++; opts.audio.playCorrect(); } else opts.audio.playWrong();
          container.innerHTML = `<div class="max-w-md mx-auto text-center py-10 space-y-2"><div class="text-xs uppercase text-slate-500">Remember this ${mode === 'rspan' ? 'word' : 'letter'}</div><div class="text-5xl font-black text-indigo-600 dark:text-indigo-400">${cur.target}</div></div>`;
          step++;
          tm.setTimeout(renderStep, 1100);
        };
        container.querySelector('#cs-t').addEventListener('click', () => judge(true));
        container.querySelector('#cs-f').addEventListener('click', () => judge(false));
      }

      return { start() { renderStep(); }, pause() { tm.clearAll(); }, resume() { renderStep(); }, destroy() { destroyed = true; tm.clearAll(); } };
    },

    // 4. GRID MEMORY ENGINE (Memory Matrix, Corsi Block Tapping, Simon Sequence, Object Location, Pattern Reconstruction)
    grid_memory(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      let destroyed = false;

      if (mode === 'simon') {
        const pads = [
          { id: 0, name: 'Green', bg: '#10b981', freq: 329.63 },
          { id: 1, name: 'Red', bg: '#ef4444', freq: 440.00 },
          { id: 2, name: 'Amber', bg: '#f59e0b', freq: 554.37 },
          { id: 3, name: 'Blue', bg: '#3b82f6', freq: 659.25 }
        ];
        const targetLen = Math.min(9, Math.max(4, opts.params.sequenceLength));
        const seq = Array.from({ length: targetLen }, () => randInt(0, 3));
        let curLen = 3, inputIdx = 0, locked = true, maxCleared = 0;

        container.innerHTML = `
          <div class="max-w-sm mx-auto text-center space-y-4">
            <div id="sim-status" class="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Watch the sequence...</div>
            <div class="grid grid-cols-2 gap-3 aspect-square">
              ${pads.map((p) => `<button data-pad="${p.id}" style="background:${p.bg}" class="sim-pad rounded-2xl opacity-70 hover:opacity-100 text-white font-bold text-lg shadow-md transition transform active:scale-95">${p.name}</button>`).join('')}
            </div>
          </div>
        `;
        const statusEl = container.querySelector('#sim-status');
        const padBtns = Array.from(container.querySelectorAll('.sim-pad'));

        function flash(id, ms = 380) {
          const btn = padBtns[id];
          btn.classList.remove('opacity-70');
          btn.classList.add('opacity-100', 'ring-4', 'ring-white', 'scale-105');
          opts.audio.tone(pads[id].freq, ms / 1000, 'sine');
          tm.setTimeout(() => { btn.classList.add('opacity-70'); btn.classList.remove('opacity-100', 'ring-4', 'ring-white', 'scale-105'); }, ms);
        }

        function playSequence() {
          locked = true; inputIdx = 0;
          statusEl.textContent = `Watch sequence (${curLen} steps)...`;
          for (let i = 0; i < curLen; i++) {
            tm.setTimeout(() => { if (!destroyed) flash(seq[i], 360); }, 500 + i * 560);
          }
          tm.setTimeout(() => { if (!destroyed) { locked = false; statusEl.textContent = `Your turn! Repeat ${curLen} steps`; } }, 500 + curLen * 560);
        }

        padBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            if (locked) return;
            const id = Number(btn.dataset.pad);
            flash(id, 220);
            if (id === seq[inputIdx]) {
              inputIdx++;
              if (inputIdx === curLen) {
                maxCleared = curLen;
                if (curLen >= targetLen) {
                  opts.audio.playComplete();
                  opts.onFinish({ accuracy: 1, avgReactionMs: 650, maxSequenceLength: maxCleared, details: `Cleared full Simon sequence of ${maxCleared} steps!` });
                } else {
                  curLen++;
                  tm.setTimeout(playSequence, 700);
                }
              }
            } else {
              opts.audio.playWrong();
              opts.onFinish({ accuracy: maxCleared / targetLen, avgReactionMs: 800, maxSequenceLength: maxCleared, details: `Reached ${maxCleared}/${targetLen} Simon steps.` });
            }
          });
        });

        return { start() { playSequence(); }, pause() { locked = true; tm.clearAll(); }, resume() { playSequence(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Memory Matrix, Corsi Block Tapping, Object Location, Pattern Reconstruction
      const size = mode === 'object_location' ? 4 : Math.min(5, Math.max(3, opts.params.gridSize));
      const totalCells = size * size;
      const count = Math.min(totalCells - 2, Math.max(3, Math.floor(opts.params.level / 1.5) + 3));
      const targetCells = shuffle(Array.from({ length: totalCells }, (_, i) => i)).slice(0, count);
      const cellColors = targetCells.map((_, i) => COLORS_META[i % 3]);
      const cellObjects = shuffle(OBJECTS_BANK).slice(0, count);
      let activeColorIdx = 0;
      let phase = 'study';
      const selected = new Map();
      const corsiUser = [];
      let objIdx = 0, objCorrect = 0;

      container.innerHTML = `
        <div class="max-w-md mx-auto text-center space-y-4">
          <div id="gm-status" class="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Memorize the grid...</div>
          ${mode === 'pattern_reconstruct' ? `<div id="gm-palette" class="hidden flex justify-center gap-2">${COLORS_META.slice(0,3).map((c,i)=>`<button data-c="${i}" style="background:${c.hex}" class="gm-col px-3 py-1.5 rounded-lg text-white text-xs font-bold ${i===0?'ring-2 ring-slate-900 dark:ring-white':''}">${c.name}</button>`).join('')}</div>` : ''}
          <div id="gm-grid" class="grid gap-2 mx-auto max-w-xs aspect-square p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" style="grid-template-columns: repeat(${size}, minmax(0, 1fr));">
            ${Array.from({ length: totalCells }, (_, i) => `<button data-i="${i}" class="gm-cell rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-2xl font-bold flex items-center justify-center transition"></button>`).join('')}
          </div>
          <button id="gm-submit" class="hidden px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">Check Pattern</button>
        </div>
      `;
      const statusEl = container.querySelector('#gm-status');
      const cells = Array.from(container.querySelectorAll('.gm-cell'));
      const submitBtn = container.querySelector('#gm-submit');

      if (mode === 'pattern_reconstruct') {
        container.querySelectorAll('.gm-col').forEach((b) => {
          b.addEventListener('click', () => {
            activeColorIdx = Number(b.dataset.c);
            container.querySelectorAll('.gm-col').forEach((x) => x.classList.remove('ring-2', 'ring-slate-900', 'dark:ring-white'));
            b.classList.add('ring-2', 'ring-slate-900', 'dark:ring-white');
          });
        });
      }

      let t0 = Date.now();
      function beginRecall() {
        if (destroyed) return;
        phase = 'recall';
        t0 = Date.now();
        cells.forEach((c) => { c.style.backgroundColor = ''; c.textContent = ''; });
        if (mode === 'object_location') {
          statusEl.innerHTML = `Where was the <span class="text-2xl">${cellObjects[0].icon}</span> <strong>${cellObjects[0].name}</strong>?`;
        } else if (mode === 'corsi') {
          statusEl.textContent = `Tap the ${count} blocks in the EXACT order they lit up!`;
        } else if (mode === 'pattern_reconstruct') {
          container.querySelector('#gm-palette').classList.remove('hidden');
          submitBtn.classList.remove('hidden');
          statusEl.textContent = `Paint the ${count} colored tiles back onto the grid!`;
        } else {
          submitBtn.classList.remove('hidden');
          statusEl.textContent = `Tap the ${count} tiles that were highlighted!`;
        }
      }

      cells.forEach((cell) => {
        cell.addEventListener('click', () => {
          if (phase !== 'recall') return;
          const idx = Number(cell.dataset.i);
          opts.audio.playTick();
          if (mode === 'corsi') {
            corsiUser.push(idx);
            cell.style.backgroundColor = '#2563eb';
            cell.textContent = String(corsiUser.length);
            cell.classList.add('text-white');
            if (corsiUser.length === count) {
              let hits = 0;
              targetCells.forEach((t, i) => { if (corsiUser[i] === t) hits++; });
              opts.onFinish({ accuracy: hits / count, avgReactionMs: Math.round((Date.now() - t0) / count), maxSequenceLength: hits, details: `Corsi order accuracy: ${hits}/${count}` });
            }
          } else if (mode === 'object_location') {
            const ok = idx === targetCells[objIdx];
            if (ok) { objCorrect++; opts.audio.playCorrect(); cell.textContent = cellObjects[objIdx].icon; cell.style.backgroundColor = '#10b98133'; }
            else { opts.audio.playWrong(); cells[targetCells[objIdx]].textContent = cellObjects[objIdx].icon; }
            objIdx++;
            if (objIdx >= count) {
              tm.setTimeout(() => opts.onFinish({ accuracy: objCorrect / count, avgReactionMs: Math.round((Date.now() - t0) / count), maxSequenceLength: objCorrect, details: `Placed ${objCorrect}/${count} objects accurately.` }), 500);
            } else {
              statusEl.innerHTML = `Where was the <span class="text-2xl">${cellObjects[objIdx].icon}</span> <strong>${cellObjects[objIdx].name}</strong>?`;
            }
          } else if (mode === 'pattern_reconstruct') {
            if (selected.has(idx) && selected.get(idx) === activeColorIdx) {
              selected.delete(idx); cell.style.backgroundColor = '';
            } else {
              selected.set(idx, activeColorIdx); cell.style.backgroundColor = COLORS_META[activeColorIdx].hex;
            }
          } else {
            if (selected.has(idx)) { selected.delete(idx); cell.style.backgroundColor = ''; }
            else if (selected.size < count) { selected.set(idx, 1); cell.style.backgroundColor = '#2563eb'; }
          }
        });
      });

      submitBtn.addEventListener('click', () => {
        if (phase !== 'recall') return;
        let hits = 0;
        targetCells.forEach((cellIdx, i) => {
          if (mode === 'pattern_reconstruct') {
            if (selected.get(cellIdx) === (i % 3)) hits++;
          } else if (selected.has(cellIdx)) hits++;
        });
        const extra = Math.max(0, selected.size - hits);
        const acc = Math.max(0, (hits - extra * 0.5) / count);
        acc >= 0.8 ? opts.audio.playCorrect() : opts.audio.playWrong();
        opts.onFinish({ accuracy: acc, avgReactionMs: Math.round((Date.now() - t0) / Math.max(1, count)), maxSequenceLength: hits, details: `Matched ${hits}/${count} tiles accurately.` });
      });

      return {
        start() {
          if (mode === 'corsi') {
            targetCells.forEach((cellIdx, i) => {
              tm.setTimeout(() => {
                if (destroyed) return;
                cells[cellIdx].style.backgroundColor = '#2563eb';
                opts.audio.playNoteIndex(i, 0.25);
                tm.setTimeout(() => { if (!destroyed) cells[cellIdx].style.backgroundColor = ''; }, 450);
              }, 500 + i * 650);
            });
            tm.setTimeout(beginRecall, 600 + targetCells.length * 650);
          } else {
            targetCells.forEach((cellIdx, i) => {
              if (mode === 'object_location') cells[cellIdx].textContent = cellObjects[i].icon;
              else if (mode === 'pattern_reconstruct') cells[cellIdx].style.backgroundColor = cellColors[i].hex;
              else cells[cellIdx].style.backgroundColor = '#2563eb';
            });
            tm.setTimeout(beginRecall, Math.max(2000, opts.params.exposureMs * 2));
          }
        },
        pause() { tm.clearAll(); },
        resume() { beginRecall(); },
        destroy() { destroyed = true; tm.clearAll(); }
      };
    },

    // 5. VISUAL SCENE ENGINE (Kim's, Advanced Kim's, Picture Recall, Missing Object, Spot the Difference, Scene Reconstruct, Sherlock, Change Detection)
    visual_scene(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      let destroyed = false;

      // Spot the Difference (dual procedural SVG scenes with real clickable differences)
      if (mode === 'spot_diff') {
        const diffs = [
          { id: 'sun', label: 'Sun rays', x: 78, y: 20, r: 14 },
          { id: 'window', label: 'Attic window', x: 42, y: 46, r: 12 },
          { id: 'bird', label: 'Flying bird', x: 22, y: 24, r: 12 },
          { id: 'flower', label: 'Red flower', x: 74, y: 80, r: 12 }
        ].slice(0, Math.min(4, 2 + Math.floor(opts.params.level / 3)));
        const found = new Set();
        const t0 = Date.now();
        let clicks = 0;

        function svgScene(isModified) {
          const has = (id) => diffs.some((d) => d.id === id);
          return `<svg viewBox="0 0 100 100" class="w-full h-full rounded-xl border border-slate-200 dark:border-slate-700 bg-sky-100 dark:bg-slate-800 select-none">
            <rect x="0" y="68" width="100" height="32" fill="#86efac"/>
            <circle cx="78" cy="20" r="10" fill="#facc15"/>
            ${(!isModified || !has('sun')) ? '<circle cx="78" cy="20" r="14" fill="none" stroke="#facc15" stroke-dasharray="3 3" stroke-width="2"/>' : ''}
            <rect x="26" y="42" width="32" height="30" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
            <polygon points="22,42 42,24 62,42" fill="#ef4444"/>
            <rect x="38" y="56" width="8" height="16" fill="#78350f"/>
            ${(!isModified || !has('window')) ? '<circle cx="42" cy="46" r="4.5" fill="#38bdf8" stroke="#334155"/>' : '<rect x="38" y="42" width="8" height="8" fill="#f59e0b" stroke="#334155"/>'}
            ${(!isModified || !has('bird')) ? '<path d="M16,24 Q20,18 24,24 Q28,18 32,24" fill="none" stroke="#0f172a" stroke-width="2"/>' : ''}
            <rect x="72" y="72" width="3" height="12" fill="#15803d"/>
            <circle cx="73.5" cy="70" r="5" fill="${(isModified && has('flower')) ? '#8b5cf6' : '#ef4444'}"/>
          </svg>`;
        }

        container.innerHTML = `
          <div class="max-w-xl mx-auto text-center space-y-3">
            <div id="sd-stat" class="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Find ${diffs.length} differences by tapping the RIGHT image! (Found: 0/${diffs.length})</div>
            <div class="grid grid-cols-2 gap-3">
              <div><div class="text-xs text-slate-500 mb-1">Original</div><div class="aspect-square">${svgScene(false)}</div></div>
              <div><div class="text-xs text-slate-500 mb-1">Modified (Tap differences)</div><div id="sd-right" class="aspect-square relative cursor-crosshair">${svgScene(true)}</div></div>
            </div>
          </div>
        `;
        const rightBox = container.querySelector('#sd-right');
        const statEl = container.querySelector('#sd-stat');
        rightBox.addEventListener('click', (e) => {
          clicks++;
          const rect = rightBox.getBoundingClientRect();
          const px = ((e.clientX - rect.left) / rect.width) * 100;
          const py = ((e.clientY - rect.top) / rect.height) * 100;
          const hit = diffs.find((d) => !found.has(d.id) && Math.hypot(d.x - px, d.y - py) <= d.r + 4);
          if (hit) {
            found.add(hit.id);
            opts.audio.playCorrect();
            const mark = document.createElement('div');
            mark.className = 'absolute w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border-2 border-emerald-500 bg-emerald-400/30 pointer-events-none';
            mark.style.left = hit.x + '%'; mark.style.top = hit.y + '%';
            rightBox.appendChild(mark);
            statEl.textContent = `Found ${found.size}/${diffs.length}: ${hit.label}!`;
            if (found.size === diffs.length) {
              const acc = Math.min(1, diffs.length / Math.max(diffs.length, clicks));
              opts.onFinish({ accuracy: acc, avgReactionMs: Math.round((Date.now() - t0) / diffs.length), details: `Found all ${diffs.length} differences in ${clicks} taps.` });
            }
          } else {
            opts.audio.playWrong();
          }
        });
        return { start() {}, pause() {}, resume() {}, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Visual Change Detection (Luck & Vogel flicker paradigm)
      if (mode === 'change_detect') {
        const trials = 8;
        let t = 0, correct = 0;
        const rts = [];
        function nextTrial() {
          if (destroyed) return;
          if (t >= trials) {
            opts.onFinish({ accuracy: correct / trials, avgReactionMs: Math.round(rts.reduce((a, b) => a + b, 0) / Math.max(1, rts.length)), details: `Detected ${correct}/${trials} visual change trials.` });
            return;
          }
          const nShapes = Math.min(8, 3 + Math.floor(opts.params.level / 2));
          const items = Array.from({ length: nShapes }, (_, i) => ({ x: 15 + (i % 4) * 22, y: 28 + Math.floor(i / 4) * 42, color: pick(COLORS_META).hex }));
          const changed = Math.random() < 0.5;
          const items2 = items.map((it) => Object.assign({}, it));
          if (changed) {
            const ci = randInt(0, nShapes - 1);
            const otherColors = COLORS_META.map(c => c.hex).filter(h => h !== items2[ci].color);
            items2[ci].color = pick(otherColors);
          }
          const draw = (arr) => `<svg viewBox="0 0 100 100" class="w-full h-52 rounded-2xl bg-slate-100 dark:bg-slate-800">${arr.map(it => `<rect x="${it.x-7}" y="${it.y-7}" width="14" height="14" rx="3" fill="${it.color}"/>`).join('')}</svg>`;
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Trial ${t + 1} / ${trials}</div><div id="cd-stage">${draw(items)}</div><div id="cd-btns" class="hidden flex justify-center gap-3"><button id="cd-same" class="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold">Same</button><button id="cd-diff" class="px-6 py-2.5 rounded-xl bg-amber-600 text-white font-semibold">Changed</button></div></div>`;
          tm.setTimeout(() => {
            if (destroyed) return;
            container.querySelector('#cd-stage').innerHTML = `<div class="w-full h-52 rounded-2xl bg-slate-200 dark:bg-slate-900 flex items-center justify-center text-slate-400">...</div>`;
            tm.setTimeout(() => {
              if (destroyed) return;
              container.querySelector('#cd-stage').innerHTML = draw(items2);
              container.querySelector('#cd-btns').classList.remove('hidden');
              const t0 = Date.now();
              const answer = (saidChanged) => {
                rts.push(Date.now() - t0);
                if (saidChanged === changed) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong();
                t++; nextTrial();
              };
              container.querySelector('#cd-same').addEventListener('click', () => answer(false));
              container.querySelector('#cd-diff').addEventListener('click', () => answer(true));
            }, 650);
          }, Math.max(700, opts.params.exposureMs * 0.7));
        }
        return { start() { nextTrial(); }, pause() { tm.clearAll(); }, resume() { nextTrial(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Kim's Game, Advanced Kim's, Picture Recall, Missing Object, Scene Reconstruction, Sherlock Holmes
      const count = Math.min(10, Math.max(5, opts.params.objectCount - 1));
      const pool = shuffle(OBJECTS_BANK);
      const shown = pool.slice(0, count);
      const distractors = pool.slice(count, count + 5);
      const missingItem = shown[randInt(0, shown.length - 1)];
      const clockTime = `${randInt(1, 12)}:${pick(['05','15','30','45'])}`;
      const zones = ['Top Shelf', 'Desk Left', 'Desk Right', 'Floor'];
      const zonedShown = shown.slice(0, 4).map((obj, i) => ({ obj, zone: zones[i] }));

      container.innerHTML = `
        <div class="max-w-lg mx-auto text-center space-y-4">
          <div id="vs-hdr" class="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Study every detail carefully!</div>
          <div id="vs-tray" class="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            ${mode === 'sherlock' ? `<div class="text-xs font-mono text-amber-600 dark:text-amber-400 mb-3">Case Room • Wall Clock: ${clockTime} • Total Clues: ${shown.length}</div>` : ''}
            <div class="grid grid-cols-3 sm:grid-cols-4 gap-3">
              ${(mode === 'scene_reconstruct' ? zonedShown.map((z) => `<div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"><div class="text-3xl">${z.obj.icon}</div><div class="text-xs font-bold mt-1">${z.obj.name}</div><div class="text-[11px] text-indigo-500">${z.zone}</div></div>`)
                : shown.map((o) => `<div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"><div class="text-3xl">${o.icon}</div><div class="text-xs font-medium mt-1">${o.name}</div></div>`)).join('')}
            </div>
          </div>
          <button id="vs-ready" class="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold">I'm Ready Now</button>
        </div>
      `;

      let recallStarted = false;
      function startRecall() {
        if (destroyed || recallStarted) return;
        recallStarted = true;
        const t0 = Date.now();
        if (mode === 'missing_object') {
          const remaining = shuffle(shown.filter((o) => o.name !== missingItem.name));
          const choices = shuffle([missingItem, ...distractors.slice(0, 3)]);
          container.innerHTML = `
            <div class="max-w-lg mx-auto text-center space-y-4">
              <div class="text-sm font-semibold text-amber-600">One item vanished! Which object is missing?</div>
              <div class="flex flex-wrap justify-center gap-3 p-4 rounded-2xl bg-slate-100 dark:bg-slate-800">${remaining.map(o => `<span class="text-3xl" title="${o.name}">${o.icon}</span>`).join('')}</div>
              <div class="grid grid-cols-2 gap-2.5">${choices.map(c => `<button data-n="${c.name}" class="mo-btn p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-semibold">${c.icon} ${c.name}</button>`).join('')}</div>
            </div>
          `;
          container.querySelectorAll('.mo-btn').forEach((b) => b.addEventListener('click', () => {
            const ok = b.dataset.n === missingItem.name;
            ok ? opts.audio.playCorrect() : opts.audio.playWrong();
            opts.onFinish({ accuracy: ok ? 1 : 0, avgReactionMs: Date.now() - t0, details: ok ? `Spotted missing ${missingItem.name}!` : `Missing item was ${missingItem.name}.` });
          }));
          return;
        }

        if (mode === 'sherlock' || mode === 'advanced_kims' || mode === 'scene_reconstruct') {
          const qs = mode === 'scene_reconstruct'
            ? zonedShown.map((z) => ({ q: `Which zone held the ${z.obj.icon} ${z.obj.name}?`, options: zones, ans: z.zone }))
            : [
                { q: `Which of these items was present in the scene?`, options: shuffle([shown[0].name, distractors[0].name, distractors[1].name, distractors[2].name]), ans: shown[0].name },
                { q: `How many total items were displayed?`, options: shuffle([String(shown.length), String(shown.length - 1), String(shown.length + 1), String(shown.length + 2)]), ans: String(shown.length) },
                mode === 'sherlock'
                  ? { q: `What time did the wall clock show?`, options: shuffle([clockTime, '2:20', '9:10', '11:50']), ans: clockTime }
                  : { q: `What color category was the ${shown[1].name}?`, options: shuffle([shown[1].color, 'pink', 'silver', 'orange']), ans: shown[1].color }
              ];
          let qi = 0, score = 0;
          function showQ() {
            if (qi >= qs.length) {
              opts.onFinish({ accuracy: score / qs.length, avgReactionMs: Math.round((Date.now() - t0) / qs.length), details: `Answered ${score}/${qs.length} observation questions accurately.` });
              return;
            }
            const cur = qs[qi];
            container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Question ${qi + 1}/${qs.length}</div><div class="text-lg font-bold">${cur.q}</div><div class="grid grid-cols-2 gap-2.5">${cur.options.map(o => `<button data-o="${o}" class="aq-btn p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-semibold">${o}</button>`).join('')}</div></div>`;
            container.querySelectorAll('.aq-btn').forEach((b) => b.addEventListener('click', () => {
              if (b.dataset.o === cur.ans) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong();
              qi++; showQ();
            }));
          }
          showQ();
          return;
        }

        // Standard Kim's Game & Picture Recall: multi-select recognition
        const allChoices = shuffle([...shown, ...distractors]);
        const picked = new Set();
        container.innerHTML = `
          <div class="max-w-lg mx-auto text-center space-y-4">
            <div class="text-sm font-semibold">Select ALL ${shown.length} items that were on the tray:</div>
            <div class="grid grid-cols-3 sm:grid-cols-4 gap-2">
              ${allChoices.map((o) => `<button data-n="${o.name}" class="km-btn p-2.5 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 transition"><div class="text-2xl">${o.icon}</div><div class="text-xs font-medium">${o.name}</div></button>`).join('')}
            </div>
            <button id="km-done" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Submit Selection</button>
          </div>
        `;
        container.querySelectorAll('.km-btn').forEach((b) => b.addEventListener('click', () => {
          const n = b.dataset.n;
          if (picked.has(n)) { picked.delete(n); b.classList.remove('border-indigo-600', 'bg-indigo-50', 'dark:bg-indigo-950'); }
          else { picked.add(n); b.classList.add('border-indigo-600', 'bg-indigo-50', 'dark:bg-indigo-950'); }
        }));
        container.querySelector('#km-done').addEventListener('click', () => {
          const shownSet = new Set(shown.map(s => s.name));
          let hits = 0, fa = 0;
          picked.forEach((p) => { if (shownSet.has(p)) hits++; else fa++; });
          const acc = Math.max(0, (hits - fa * 0.5) / shown.length);
          acc >= 0.75 ? opts.audio.playCorrect() : opts.audio.playWrong();
          opts.onFinish({ accuracy: acc, avgReactionMs: Math.round((Date.now() - t0) / shown.length), maxSequenceLength: hits, details: `Recalled ${hits}/${shown.length} items (${fa} distractors picked).` });
        });
      }

      container.querySelector('#vs-ready').addEventListener('click', startRecall);
      return {
        start() { tm.setTimeout(startRecall, Math.max(4500, shown.length * 1000)); },
        pause() { tm.clearAll(); },
        resume() { startRecall(); },
        destroy() { destroyed = true; tm.clearAll(); }
      };
    },

    // 6. CARD MATCH, FACES, NAME-FACE, ABSTRACT IMAGES
    card_match(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      let destroyed = false;

      if (mode === 'pairs') {
        const pairCount = Math.min(10, Math.max(4, 3 + Math.floor(opts.params.level / 1.5)));
        const icons = shuffle(OBJECTS_BANK).slice(0, pairCount).map(o => o.icon);
        const deck = shuffle([...icons, ...icons]);
        let flipped = [], matched = new Set(), moves = 0, lock = false;
        const t0 = Date.now();
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-3"><div id="cm-info" class="text-sm font-semibold">Pairs: 0 / ${pairCount} • Moves: 0</div><div class="grid grid-cols-4 gap-2.5">${deck.map((ic, i) => `<button data-i="${i}" class="cm-card h-16 sm:h-20 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-2xl font-bold shadow transition">?</button>`).join('')}</div></div>`;
        const cards = Array.from(container.querySelectorAll('.cm-card'));
        const info = container.querySelector('#cm-info');
        cards.forEach((c) => c.addEventListener('click', () => {
          const i = Number(c.dataset.i);
          if (lock || matched.has(i) || flipped.includes(i)) return;
          c.textContent = deck[i];
          c.classList.remove('bg-indigo-600', 'text-white');
          c.classList.add('bg-white', 'dark:bg-slate-800', 'border-2', 'border-indigo-500');
          flipped.push(i);
          opts.audio.playTick();
          if (flipped.length === 2) {
            moves++;
            const [a, b] = flipped;
            if (deck[a] === deck[b]) {
              matched.add(a); matched.add(b); flipped = [];
              opts.audio.playCorrect();
              info.textContent = `Pairs: ${matched.size / 2} / ${pairCount} • Moves: ${moves}`;
              if (matched.size === deck.length) {
                const eff = Math.min(1, (pairCount * 1.35) / Math.max(pairCount, moves));
                opts.onFinish({ accuracy: eff, avgReactionMs: Math.round((Date.now() - t0) / moves), details: `Cleared ${pairCount} pairs in ${moves} moves!` });
              }
            } else {
              lock = true;
              tm.setTimeout(() => {
                [a, b].forEach((k) => {
                  cards[k].textContent = '?';
                  cards[k].classList.add('bg-indigo-600', 'text-white');
                  cards[k].classList.remove('bg-white', 'dark:bg-slate-800', 'border-2', 'border-indigo-500');
                });
                flipped = []; lock = false;
              }, 650);
            }
          }
        }));
        return { start() {}, pause() {}, resume() {}, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Faces, Name-Face, Comp Names & Faces, Abstract Images
      const n = Math.min(6, Math.max(3, Math.floor(opts.params.level / 2) + 2));
      const seeds = shuffle(Array.from({ length: 24 }, (_, i) => i + 1)).slice(0, n + 4);
      const targets = seeds.slice(0, n).map((seed, i) => ({
        seed,
        name: mode === 'comp_names_faces' ? `${FIRST_NAMES[i % FIRST_NAMES.length]} ${LAST_NAMES[i % LAST_NAMES.length]}` : FIRST_NAMES[i % FIRST_NAMES.length],
        svg: mode === 'abstract_img' ? generateAbstractSVG(seed) : generateFaceSVG(seed)
      }));

      container.innerHTML = `
        <div class="max-w-lg mx-auto text-center space-y-4">
          <div class="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Memorize ${mode === 'abstract_img' ? 'the exact order of these abstract patterns' : mode === 'faces' ? 'these faces' : 'each face and name'}!</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            ${targets.map((t, idx) => `<div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"><div class="w-20 h-20 mx-auto">${t.svg}</div><div class="text-sm font-bold mt-1.5">${mode === 'abstract_img' ? `#${idx + 1}` : mode === 'faces' ? `Person ${idx + 1}` : t.name}</div></div>`).join('')}
          </div>
          <button id="nf-go" class="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold">Start Recall</button>
        </div>
      `;

      let started = false;
      function recall() {
        if (destroyed || started) return;
        started = true;
        const t0 = Date.now();
        if (mode === 'faces') {
          const lineup = shuffle([...targets, ...seeds.slice(n).map(s => ({ seed: s, svg: generateFaceSVG(s) }))]);
          const targetSeeds = new Set(targets.map(t => t.seed));
          const picked = new Set();
          container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold">Select the ${n} faces you just memorized:</div><div class="grid grid-cols-3 sm:grid-cols-4 gap-2.5">${lineup.map(f => `<button data-s="${f.seed}" class="fc-btn p-2 rounded-xl border-2 border-slate-200 dark:border-slate-700"><div class="w-16 h-16 mx-auto">${f.svg}</div></button>`).join('')}</div><button id="fc-sub" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Verify Lineup</button></div>`;
          container.querySelectorAll('.fc-btn').forEach(b => b.addEventListener('click', () => {
            const s = Number(b.dataset.s);
            if (picked.has(s)) { picked.delete(s); b.classList.remove('border-indigo-600', 'ring-2', 'ring-indigo-400'); }
            else { picked.add(s); b.classList.add('border-indigo-600', 'ring-2', 'ring-indigo-400'); }
          }));
          container.querySelector('#fc-sub').addEventListener('click', () => {
            let hits = 0, fa = 0;
            picked.forEach(s => targetSeeds.has(s) ? hits++ : fa++);
            opts.onFinish({ accuracy: Math.max(0, (hits - fa * 0.5) / n), avgReactionMs: Math.round((Date.now() - t0) / n), details: `Recognized ${hits}/${n} faces (${fa} false alarms).` });
          });
          return;
        }
        if (mode === 'abstract_img') {
          const scrambled = shuffle(targets);
          const order = [];
          container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold">Tap the abstract tiles in their EXACT original order (1 → ${n}):</div><div class="grid grid-cols-3 gap-3">${scrambled.map(t => `<button data-s="${t.seed}" class="ab-btn p-2 rounded-xl border-2 border-slate-200 dark:border-slate-700"><div class="w-20 h-20 mx-auto">${t.svg}</div><div class="ab-num text-xs font-bold mt-1 h-4"></div></button>`).join('')}</div></div>`;
          container.querySelectorAll('.ab-btn').forEach(b => b.addEventListener('click', () => {
            const s = Number(b.dataset.s);
            if (order.includes(s)) return;
            order.push(s);
            b.querySelector('.ab-num').textContent = `#${order.length}`;
            b.classList.add('border-indigo-600');
            if (order.length === n) {
              let hits = 0;
              targets.forEach((t, i) => { if (order[i] === t.seed) hits++; });
              opts.onFinish({ accuracy: hits / n, avgReactionMs: Math.round((Date.now() - t0) / n), maxSequenceLength: hits, details: `Ordered ${hits}/${n} abstract tiles correctly.` });
            }
          }));
          return;
        }
        // Name-Face / Comp Names & Faces quiz
        let qi = 0, score = 0;
        const quizOrder = shuffle(targets);
        function nextNF() {
          if (qi >= quizOrder.length) {
            opts.onFinish({ accuracy: score / n, avgReactionMs: Math.round((Date.now() - t0) / n), details: `Matched ${score}/${n} names to faces.` });
            return;
          }
          const cur = quizOrder[qi];
          const choices = shuffle([cur.name, ...shuffle(targets.filter(x => x.seed !== cur.seed).map(x => x.name)).slice(0, 3)]);
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Face ${qi + 1} / ${n}</div><div class="w-28 h-28 mx-auto">${cur.svg}</div><div class="grid grid-cols-2 gap-2.5">${choices.map(c => `<button data-c="${c}" class="nf-ans p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-semibold">${c}</button>`).join('')}</div></div>`;
          container.querySelectorAll('.nf-ans').forEach(b => b.addEventListener('click', () => {
            if (b.dataset.c === cur.name) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong();
            qi++; nextNF();
          }));
        }
        nextNF();
      }
      container.querySelector('#nf-go').addEventListener('click', recall);
      return { start() { tm.setTimeout(recall, Math.max(5500, n * 1600)); }, pause() { tm.clearAll(); }, resume() { recall(); }, destroy() { destroyed = true; tm.clearAll(); } };
    },

    // 7. VERBAL RECALL ENGINE (Random Words, Paired Associate, Story Order, Shopping, Word Chain, Spoken Passage, Vocab, Poetry, Delayed, Category, Comp Words, Historical Dates)
    verbal_recall(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      let destroyed = false;
      const count = Math.min(10, Math.max(4, Math.floor(opts.params.level / 1.5) + 3));

      if (mode === 'story_order') {
        const story = [
          'A cartographer discovered a brass compass tucked inside an old lighthouse.',
          'Its needle pointed steadily north-east across the misty harbor.',
          'She boarded a wooden skiff before sunrise with a lantern and chart.',
          'At noon, the compass spun rapidly beside a volcanic basalt arch.',
          'Carved into the stone was a sundial marking the forgotten observatory.'
        ];
        container.innerHTML = `<div class="max-w-lg mx-auto space-y-4"><div class="text-sm font-semibold text-indigo-600">Read the story carefully in order:</div><ol class="space-y-2 text-left bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl text-sm">${story.map((s,i)=>`<li><strong>${i+1}.</strong> ${s}</li>`).join('')}</ol><button id="st-go" class="px-5 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-sm">Start Reconstruction</button></div>`;
        let started = false;
        const startRec = () => {
          if (started || destroyed) return; started = true;
          const t0 = Date.now();
          const mixed = shuffle(story.map((s, i) => ({ s, i })));
          const chosen = [];
          container.innerHTML = `<div class="max-w-lg mx-auto space-y-3"><div class="text-sm font-semibold">Tap the story beats in exact chronological order (1 → 5):</div><div class="space-y-2">${mixed.map(m => `<button data-i="${m.i}" class="st-btn w-full text-left p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm hover:border-indigo-500 transition"><span class="st-ord font-bold text-indigo-600 mr-2"></span>${m.s}</button>`).join('')}</div></div>`;
          container.querySelectorAll('.st-btn').forEach(b => b.addEventListener('click', () => {
            const id = Number(b.dataset.i);
            if (chosen.includes(id)) return;
            chosen.push(id);
            b.querySelector('.st-ord').textContent = `[#${chosen.length}]`;
            b.classList.add('border-indigo-500', 'bg-indigo-50', 'dark:bg-indigo-950');
            if (chosen.length === story.length) {
              let hits = 0; chosen.forEach((v, idx) => { if (v === idx) hits++; });
              opts.onFinish({ accuracy: hits / story.length, avgReactionMs: Math.round((Date.now() - t0) / story.length), details: `Placed ${hits}/${story.length} story events in exact order.` });
            }
          }));
        };
        container.querySelector('#st-go').addEventListener('click', startRec);
        return { start() { tm.setTimeout(startRec, 9000); }, pause() { tm.clearAll(); }, resume() { startRec(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      if (mode === 'spoken_passage') {
        const passage = 'In 1928, researcher Elena Vance charted a cedar forest in northern Oregon. Her team counted forty-two owls, measured three glacier streams, and collected amber resin samples before returning to Portland on Thursday.';
        const qs = [
          { q: 'What year did the expedition take place?', opts: ['1928', '1938', '1918', '1942'], a: '1928' },
          { q: 'How many owls did the team count?', opts: ['42', '24', '36', '18'], a: '42' },
          { q: 'What type of samples did they collect?', opts: ['Amber resin', 'Basalt rock', 'River silt', 'Pine cones'], a: 'Amber resin' }
        ];
        container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold text-indigo-600">Listen carefully to the spoken passage</div><div class="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-sm leading-relaxed">${passage}</div><div class="flex justify-center gap-2"><button id="sp-play" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold">🔊 Play Audio</button><button id="sp-next" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold">Answer Questions</button></div></div>`;
        container.querySelector('#sp-play').addEventListener('click', () => opts.audio.speak(passage, 0.95));
        const beginQ = () => {
          let qi = 0, score = 0; const t0 = Date.now();
          const showQ = () => {
            if (qi >= qs.length) return opts.onFinish({ accuracy: score / qs.length, avgReactionMs: Math.round((Date.now() - t0) / qs.length), details: `Recalled ${score}/${qs.length} passage details.` });
            const cur = qs[qi];
            container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-lg font-bold">${cur.q}</div><div class="grid grid-cols-2 gap-2">${shuffle(cur.opts).map(o => `<button data-o="${o}" class="pq-b p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold">${o}</button>`).join('')}</div></div>`;
            container.querySelectorAll('.pq-b').forEach(b => b.addEventListener('click', () => { if (b.dataset.o === cur.a) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong(); qi++; showQ(); }));
          };
          showQ();
        };
        container.querySelector('#sp-next').addEventListener('click', beginQ);
        return { start() { opts.audio.speak(passage, 0.95); }, pause() {}, resume() {}, destroy() { destroyed = true; tm.clearAll(); } };
      }

      if (mode === 'poetry') {
        const lines = [
          'Beneath the silver harbor light,',
          'The quiet compass finds the north,',
          'While lantern beams divide the night,',
          'And steady vessels venture forth.'
        ];
        const blanks = ['silver', 'compass', 'lantern', 'vessels'];
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-sm font-semibold text-indigo-600">Memorize this original stanza:</div><div class="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 italic leading-loose">${lines.join('<br/>')}</div><button id="po-go" class="px-5 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-sm">Test My Recall</button></div>`;
        const go = () => {
          const t0 = Date.now();
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-sm font-semibold">Fill in the missing poetic words:</div><form id="po-form" class="space-y-3 text-left bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl text-sm">${lines.map((l, i) => `<div>${l.replace(blanks[i], `<input data-i="${i}" class="po-in w-28 px-2 py-1 rounded border border-indigo-400 bg-white dark:bg-slate-900 font-bold text-center" placeholder="..."/>`)}</div>`).join('')}<button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Check Stanza</button></form></div>`;
          container.querySelector('#po-form').addEventListener('submit', (e) => {
            e.preventDefault();
            let hits = 0;
            container.querySelectorAll('.po-in').forEach((inp, i) => { if (inp.value.trim().toLowerCase() === blanks[i]) hits++; });
            opts.onFinish({ accuracy: hits / blanks.length, avgReactionMs: Math.round((Date.now() - t0) / blanks.length), details: `Recalled ${hits}/${blanks.length} poetic words.` });
          });
        };
        container.querySelector('#po-go').addEventListener('click', go);
        return { start() { tm.setTimeout(go, 10000); }, pause() { tm.clearAll(); }, resume() { go(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      if (mode === 'paired' || mode === 'vocab' || mode === 'hist_dates') {
        const banks = {
          paired: [['Harbor','Lantern'],['Glacier','Compass'],['Orchard','Violin'],['Canyon','Falcon'],['Summit','Quartz'],['Meadow','Beacon']],
          vocab: [['Laconic','Using very few words'],['Ephemeral','Lasting a very short time'],['Ubiquitous','Present everywhere'],['Perspicacious','Having sharp insight'],['Alacrity','Brisk eager readiness'],['Mellifluous','Sweet and smooth sounding']],
          hist_dates: [['1440','Movable-type printing press'],['1687','Newton publishes Principia'],['1799','Discovery of Rosetta Stone'],['1859','Origin of Species published'],['1903','First powered flight'],['1969','First Moon landing']]
        };
        const pairs = shuffle(banks[mode]).slice(0, Math.min(6, Math.max(4, count - 1)));
        container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold text-indigo-600">Memorize these ${pairs.length} pairs:</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">${pairs.map(([a,b])=>`<div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"><span class="font-bold text-indigo-600 dark:text-indigo-400">${a}</span> → <span class="text-sm">${b}</span></div>`).join('')}</div><button id="pr-go" class="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold">Start Recall Quiz</button></div>`;
        let started = false;
        const startQ = () => {
          if (started || destroyed) return; started = true;
          let qi = 0, score = 0; const t0 = Date.now();
          const order = shuffle(pairs);
          const show = () => {
            if (qi >= order.length) return opts.onFinish({ accuracy: score / order.length, avgReactionMs: Math.round((Date.now() - t0) / order.length), details: `Recalled ${score}/${order.length} pairs.` });
            const [cue, ans] = order[qi];
            const choices = shuffle([ans, ...shuffle(pairs.filter(p => p[1] !== ans).map(p => p[1])).slice(0, 3)]);
            container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Pair ${qi+1}/${order.length}</div><div class="text-2xl font-black text-indigo-600 dark:text-indigo-400">${cue}</div><div class="grid grid-cols-1 gap-2">${choices.map(c=>`<button data-c="${c}" class="pa-b p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-semibold text-sm">${c}</button>`).join('')}</div></div>`;
            container.querySelectorAll('.pa-b').forEach(b => b.addEventListener('click', () => { if (b.dataset.c === ans) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong(); qi++; show(); }));
          };
          show();
        };
        container.querySelector('#pr-go').addEventListener('click', startQ);
        return { start() { tm.setTimeout(startQ, 9000); }, pause() { tm.clearAll(); }, resume() { startQ(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Random Words, Shopping List, Word Chain, Delayed Word Recall, Category Recall, Competitive Random Words
      const shopBank = ['2L Oat Milk','6 Avocados','Sourdough Loaf','Green Tea','Dark Chocolate','Basmati Rice','Olive Oil','Almonds','Blueberries','Cinnamon','Chickpeas','Spinach'];
      const catBank = [
        { w: 'Falcon', c: 'Birds' }, { w: 'Heron', c: 'Birds' }, { w: 'Kestrel', c: 'Birds' },
        { w: 'Quartz', c: 'Minerals' }, { w: 'Obsidian', c: 'Minerals' }, { w: 'Emerald', c: 'Minerals' },
        { w: 'Violin', c: 'Instruments' }, { w: 'Cello', c: 'Instruments' }, { w: 'Flute', c: 'Instruments' }
      ];
      const list = mode === 'shopping' ? shuffle(shopBank).slice(0, count)
        : mode === 'category_recall' ? shuffle(catBank).slice(0, Math.min(9, count)).map(x => `${x.w} (${x.c})`)
        : shuffle(WORDS_BANK).slice(0, count);
      const rawTargets = list.map((x) => x.split(' (')[0].toLowerCase());

      container.innerHTML = `
        <div class="max-w-lg mx-auto text-center space-y-4">
          <div class="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Memorize these ${list.length} items${mode === 'word_chain' || mode === 'comp_words' ? ' in exact order' : ''}:</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${list.map((w, i) => `<div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold text-sm"><span class="text-xs text-slate-400 mr-1">${i + 1}.</span>${w}</div>`).join('')}
          </div>
          <button id="vr-go" class="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold">Proceed to Recall</button>
        </div>
      `;

      let started = false;
      function recallStage() {
        const t0 = Date.now();
        container.innerHTML = `
          <div class="max-w-lg mx-auto text-center space-y-4">
            <div class="text-sm font-semibold">Type every item you recall (separated by commas or new lines):</div>
            <textarea id="vr-txt" rows="4" class="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm" placeholder="Type recalled words here..."></textarea>
            <button id="vr-sub" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Check Recall</button>
          </div>
        `;
        container.querySelector('#vr-txt').focus();
        container.querySelector('#vr-sub').addEventListener('click', () => {
          const entered = container.querySelector('#vr-txt').value.toLowerCase().split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
          let hits = 0;
          if (mode === 'word_chain' || mode === 'comp_words') {
            rawTargets.forEach((t, i) => { if (entered[i] && entered[i].includes(t.split(' ')[0])) hits++; });
          } else {
            const entSet = new Set(entered);
            rawTargets.forEach((t) => { if ([...entSet].some(e => e.includes(t) || t.includes(e))) hits++; });
          }
          opts.onFinish({ accuracy: hits / rawTargets.length, avgReactionMs: Math.round((Date.now() - t0) / rawTargets.length), maxSequenceLength: hits, details: `Recalled ${hits}/${rawTargets.length} items.` });
        });
      }

      function proceed() {
        if (started || destroyed) return; started = true;
        if (mode === 'delayed_words') {
          const a = randInt(12, 29), b = randInt(13, 28);
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs uppercase font-bold text-amber-600">Distractor Delay Task</div><div class="text-2xl font-bold">Compute: ${a} + ${b} = ?</div><form id="dl-f" class="flex justify-center gap-2"><input id="dl-i" type="number" class="w-28 px-3 py-2 rounded-xl border text-center font-bold bg-white dark:bg-slate-900"/><button class="px-5 py-2 rounded-xl bg-amber-600 text-white font-semibold">Continue</button></form></div>`;
          container.querySelector('#dl-i').focus();
          container.querySelector('#dl-f').addEventListener('submit', (e) => { e.preventDefault(); recallStage(); });
        } else recallStage();
      }
      container.querySelector('#vr-go').addEventListener('click', proceed);
      return { start() { tm.setTimeout(proceed, Math.max(7000, list.length * 1400)); }, pause() { tm.clearAll(); }, resume() { proceed(); }, destroy() { destroyed = true; tm.clearAll(); } };
    },

    // 8. AUDIO PATTERN RECOGNITION
    audio_pattern(game, container, opts) {
      const tm = makeTimerManager();
      const trials = 6;
      let t = 0, correct = 0, destroyed = false;
      const rts = [];
      function runTrial() {
        if (destroyed) return;
        if (t >= trials) return opts.onFinish({ accuracy: correct / trials, avgReactionMs: Math.round(rts.reduce((a,b)=>a+b,0)/Math.max(1,rts.length)), details: `Matched ${correct}/${trials} audio patterns.` });
        const len = Math.min(6, 3 + Math.floor(opts.params.level / 3));
        const patA = Array.from({ length: len }, () => randInt(0, 6));
        const isSame = Math.random() < 0.5;
        const patB = patA.slice();
        if (!isSame) { const ci = randInt(0, len - 1); patB[ci] = (patB[ci] + randInt(1, 3)) % 7; }
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Audio Pair ${t+1}/${trials}</div><div id="ap-stat" class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800 text-lg font-bold text-indigo-600">Playing Pattern A...</div><div id="ap-btns" class="hidden flex justify-center gap-3"><button id="ap-same" class="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold">Same Motif</button><button id="ap-diff" class="px-6 py-3 rounded-xl bg-amber-600 text-white font-semibold">Different</button></div></div>`;
        patA.forEach((n, i) => tm.setTimeout(() => opts.audio.playNoteIndex(n, 0.25), 300 + i * 350));
        const gap = 300 + len * 350 + 500;
        tm.setTimeout(() => { if (!destroyed) container.querySelector('#ap-stat').textContent = 'Playing Pattern B...'; }, gap - 150);
        patB.forEach((n, i) => tm.setTimeout(() => opts.audio.playNoteIndex(n, 0.25), gap + i * 350));
        tm.setTimeout(() => {
          if (destroyed) return;
          container.querySelector('#ap-stat').textContent = 'Were Pattern A and Pattern B identical?';
          container.querySelector('#ap-btns').classList.remove('hidden');
          const t0 = Date.now();
          const ans = (saidSame) => { rts.push(Date.now() - t0); if (saidSame === isSame) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); t++; runTrial(); };
          container.querySelector('#ap-same').addEventListener('click', () => ans(true));
          container.querySelector('#ap-diff').addEventListener('click', () => ans(false));
        }, gap + len * 350 + 200);
      }
      return { start() { runTrial(); }, pause() { tm.clearAll(); }, resume() { runTrial(); }, destroy() { destroyed = true; tm.clearAll(); } };
    },

    // 9. STROOP, FLANKER, GO/NO-GO, SELECTIVE ATTENTION, DISTRACTION RESISTANCE, TASK SWITCHING, COGNITIVE FLEXIBILITY
    stroop_flanker(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      const trials = Math.min(18, Math.max(10, opts.params.trials));
      let t = 0, correct = 0, destroyed = false;
      const rts = [];

      function nextTrial() {
        if (destroyed) return;
        if (t >= trials) {
          return opts.onFinish({ accuracy: correct / trials, avgReactionMs: Math.round(rts.reduce((a,b)=>a+b,0)/Math.max(1,rts.length)), details: `Accurate on ${correct}/${trials} executive attention trials.` });
        }
        const t0 = Date.now();
        if (mode === 'gonogo') {
          const isGo = Math.random() < 0.72;
          let responded = false;
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Trial ${t+1}/${trials}</div><button id="gng-pad" class="w-40 h-40 mx-auto rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg transition ${isGo ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-rose-500'}">${isGo ? 'GO!' : 'STOP'}</button><div class="text-xs text-slate-500">Tap green GO circles immediately • Do NOT tap red STOP circles</div></div>`;
          const timeoutId = tm.setTimeout(() => {
            if (!responded) { if (!isGo) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); t++; nextTrial(); }
          }, Math.max(950, opts.params.exposureMs * 0.85));
          container.querySelector('#gng-pad').addEventListener('click', () => {
            if (responded) return; responded = true; clearTimeout(timeoutId);
            rts.push(Date.now() - t0);
            if (isGo) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong();
            t++; nextTrial();
          });
          return;
        }

        if (mode === 'flanker') {
          const dir = Math.random() < 0.5 ? 'L' : 'R';
          const cong = Math.random() < 0.45;
          const center = dir === 'L' ? '←' : '→';
          const flank = cong ? center : (dir === 'L' ? '→' : '←');
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Trial ${t+1}/${trials} • Match ONLY the center arrow</div><div class="py-8 text-5xl font-black tracking-widest rounded-2xl bg-slate-100 dark:bg-slate-800">${flank} ${flank} <span class="text-indigo-600 dark:text-indigo-400">${center}</span> ${flank} ${flank}</div><div class="flex justify-center gap-4"><button id="fl-l" class="px-8 py-3 rounded-xl bg-indigo-600 text-white text-xl font-bold">← Left</button><button id="fl-r" class="px-8 py-3 rounded-xl bg-indigo-600 text-white text-xl font-bold">Right →</button></div></div>`;
          const ans = (d) => { rts.push(Date.now() - t0); if (d === dir) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); t++; nextTrial(); };
          container.querySelector('#fl-l').addEventListener('click', () => ans('L'));
          container.querySelector('#fl-r').addEventListener('click', () => ans('R'));
          return;
        }

        if (mode === 'task_switch' || mode === 'cog_flex') {
          const rule = (mode === 'cog_flex' ? Math.floor(t / 2) : t) % 2 === 0 ? 'PARITY' : 'MAGNITUDE';
          const num = pick([1,2,3,4,6,7,8,9]);
          const expected = rule === 'PARITY' ? (num % 2 === 0 ? 'A' : 'B') : (num > 5 ? 'A' : 'B');
          const lblA = rule === 'PARITY' ? 'Even' : 'High (>5)';
          const lblB = rule === 'PARITY' ? 'Odd' : 'Low (<5)';
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="inline-block px-4 py-1 rounded-full text-xs font-bold ${rule === 'PARITY' ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-800'}">Active Rule: ${rule === 'PARITY' ? 'EVEN vs ODD' : 'HIGH (>5) vs LOW (<5)'} (${t+1}/${trials})</div><div class="py-8 text-6xl font-black rounded-2xl bg-slate-100 dark:bg-slate-800">${num}</div><div class="flex justify-center gap-3"><button id="ts-a" class="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold">${lblA}</button><button id="ts-b" class="px-6 py-3 rounded-xl bg-slate-700 text-white font-bold">${lblB}</button></div></div>`;
          const ans = (v) => { rts.push(Date.now() - t0); if (v === expected) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); t++; nextTrial(); };
          container.querySelector('#ts-a').addEventListener('click', () => ans('A'));
          container.querySelector('#ts-b').addEventListener('click', () => ans('B'));
          return;
        }

        // Stroop, Selective Attention, Distraction Resistance
        const c4 = COLORS_META.slice(0, 4);
        const ink = pick(c4);
        const word = pick(c4);
        const decoy = mode === 'distraction' ? `<div class="text-xs text-rose-500 font-bold">Distractor Alert: Click ${pick(c4).name}! (Ignore this)</div>` : '';
        const promptLabel = mode === 'selective' ? `Select the ${t % 2 === 0 ? 'INK COLOUR' : 'SHAPE SYMBOL'}` : 'Select the INK COLOUR (ignore the word text)';
        const targetVal = (mode === 'selective' && t % 2 === 1) ? word.name : ink.name;
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Trial ${t+1}/${trials} • ${promptLabel}</div>${decoy}<div class="py-8 rounded-2xl bg-slate-100 dark:bg-slate-800 text-5xl font-black" style="color:${ink.hex}">${mode === 'selective' ? word.shape + ' ' : ''}${word.name.toUpperCase()}</div><div class="grid grid-cols-2 gap-2.5">${c4.map(c => `<button data-c="${c.name}" class="st-c py-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-bold">${c.shape} ${c.name}</button>`).join('')}</div></div>`;
        container.querySelectorAll('.st-c').forEach(b => b.addEventListener('click', () => {
          rts.push(Date.now() - t0);
          if (b.dataset.c === targetVal) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong();
          t++; nextTrial();
        }));
      }

      return { start() { nextTrial(); }, pause() { tm.clearAll(); }, resume() { nextTrial(); }, destroy() { destroyed = true; tm.clearAll(); } };
    },

    // 10. VISUAL SEARCH GRID (Schulte Tables, Visual Search, Sustained Attention, Symbol Matching, Target Detection)
    visual_search_grid(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      let destroyed = false;

      if (mode === 'schulte') {
        const dim = opts.params.level <= 3 ? 3 : opts.params.level <= 7 ? 4 : 5;
        const total = dim * dim;
        const nums = shuffle(Array.from({ length: total }, (_, i) => i + 1));
        let nextNum = 1, errors = 0;
        const t0 = Date.now();
        container.innerHTML = `<div class="max-w-sm mx-auto text-center space-y-3"><div id="sc-hdr" class="text-sm font-semibold">Tap <strong class="text-indigo-600 text-lg">1</strong> → ${total} in ascending order</div><div class="grid gap-2 aspect-square" style="grid-template-columns:repeat(${dim},minmax(0,1fr))">${nums.map(n => `<button data-n="${n}" class="sc-b rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xl font-bold hover:border-indigo-500 transition">${n}</button>`).join('')}</div></div>`;
        const hdr = container.querySelector('#sc-hdr');
        container.querySelectorAll('.sc-b').forEach(b => b.addEventListener('click', () => {
          const n = Number(b.dataset.n);
          if (n === nextNum) {
            opts.audio.playTick();
            b.classList.add('bg-emerald-500', 'text-white', 'border-emerald-500');
            nextNum++;
            if (nextNum > total) {
              const ms = Date.now() - t0;
              opts.onFinish({ accuracy: Math.max(0.4, total / (total + errors)), avgReactionMs: Math.round(ms / total), details: `Cleared ${dim}×${dim} Schulte Table in ${(ms/1000).toFixed(1)}s (${errors} slips).` });
            } else hdr.innerHTML = `Next target: <strong class="text-indigo-600 text-lg">${nextNum}</strong> / ${total}`;
          } else { errors++; opts.audio.playWrong(); }
        }));
        return { start() {}, pause() {}, resume() {}, destroy() { destroyed = true; tm.clearAll(); } };
      }

      if (mode === 'sustained') {
        const trials = 14, targetSym = '★';
        const pool = ['●','■','▲','◆','✚'];
        let i = 0, hits = 0, targets = 0, fa = 0;
        const rts = [];
        function step() {
          if (destroyed) return;
          if (i >= trials) return opts.onFinish({ accuracy: Math.max(0, (hits + (trials - targets - fa)) / trials), avgReactionMs: rts.length ? Math.round(rts.reduce((a,b)=>a+b,0)/rts.length) : 900, details: `Sustained vigilance: ${hits}/${targets} rare targets caught, ${fa} false alarms.` });
          const isT = Math.random() < 0.3;
          if (isT) targets++;
          const sym = isT ? targetSym : pick(pool);
          let tapped = false; const t0 = Date.now();
          container.innerHTML = `<div class="max-w-sm mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Stream ${i+1}/${trials} • Tap ONLY when you see ★</div><button id="sa-btn" class="w-36 h-36 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-6xl font-black hover:border-indigo-500">${sym}</button></div>`;
          container.querySelector('#sa-btn').addEventListener('click', () => {
            if (tapped) return; tapped = true;
            rts.push(Date.now() - t0);
            if (isT) { hits++; opts.audio.playCorrect(); } else { fa++; opts.audio.playWrong(); }
          });
          i++;
          tm.setTimeout(step, 1050);
        }
        return { start() { step(); }, pause() { tm.clearAll(); }, resume() { step(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Visual Search, Symbol Matching, Target Detection
      const rounds = 6;
      let r = 0, score = 0;
      const rts = [];
      const glyphs = ['◈','❖','⬡','✦','⛨','⟐','⌬','⌖','❂','✺','⬟','⍟'];
      function nextRound() {
        if (destroyed) return;
        if (r >= rounds) return opts.onFinish({ accuracy: score / rounds, avgReactionMs: Math.round(rts.reduce((a,b)=>a+b,0)/Math.max(1,rts.length)), details: `Found ${score}/${rounds} visual targets accurately.` });
        const target = pick(glyphs);
        const targetColor = pick(COLORS_META.slice(0, 4));
        const gridN = mode === 'symbol_match' ? 6 : 16;
        const tIdx = randInt(0, gridN - 1);
        const cells = Array.from({ length: gridN }, (_, i) => {
          if (i === tIdx) return { g: target, c: targetColor.hex, ok: true };
          let g = pick(glyphs), c = pick(COLORS_META.slice(0, 4)).hex;
          if (g === target && c === targetColor.hex) g = glyphs[(glyphs.indexOf(target) + 1) % glyphs.length];
          return { g, c, ok: false };
        });
        const t0 = Date.now();
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-sm font-semibold">Round ${r+1}/${rounds} • Find exact target: <span class="text-3xl align-middle ml-2" style="color:${targetColor.hex}">${target}</span></div><div class="grid ${mode === 'symbol_match' ? 'grid-cols-3' : 'grid-cols-4'} gap-2">${cells.map((x, i) => `<button data-ok="${x.ok ? 1 : 0}" class="vs-cell h-14 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-2xl font-bold hover:border-indigo-500" style="color:${x.c}">${x.g}</button>`).join('')}</div></div>`;
        container.querySelectorAll('.vs-cell').forEach(b => b.addEventListener('click', () => {
          rts.push(Date.now() - t0);
          if (b.dataset.ok === '1') { score++; opts.audio.playCorrect(); } else opts.audio.playWrong();
          r++; nextRound();
        }));
      }
      return { start() { nextRound(); }, pause() { tm.clearAll(); }, resume() { nextRound(); }, destroy() { destroyed = true; tm.clearAll(); } };
    },

    // 11. MULTIPLE OBJECT TRACKING (Real HTML5 Canvas bouncing balls)
    mot_canvas(game, container, opts) {
      const tm = makeTimerManager();
      let destroyed = false, paused = false;
      const totalOrbs = Math.min(10, 6 + Math.floor(opts.params.level / 3));
      const targetCount = Math.min(4, 2 + Math.floor(opts.params.level / 4));
      container.innerHTML = `
        <div class="max-w-md mx-auto text-center space-y-3">
          <div id="mot-stat" class="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Memorize the ${targetCount} highlighted emerald orbs...</div>
          <canvas id="mot-cv" width="380" height="300" class="w-full max-w-[380px] mx-auto rounded-2xl bg-slate-900 border border-slate-700 cursor-pointer touch-none"></canvas>
        </div>
      `;
      const cv = container.querySelector('#mot-cv');
      const ctx = cv.getContext('2d');
      const stat = container.querySelector('#mot-stat');
      const orbs = Array.from({ length: totalOrbs }, (_, i) => ({
        x: 40 + (i % 5) * 72,
        y: 65 + Math.floor(i / 5) * 150,
        vx: (Math.random() < 0.5 ? -1 : 1) * (1.4 + opts.params.level * 0.16),
        vy: (Math.random() < 0.5 ? -1 : 1) * (1.3 + opts.params.level * 0.15),
        r: 18,
        isTarget: i < targetCount,
        picked: false
      }));
      let phase = 'cue', t0 = Date.now(), pickedCount = 0;

      function draw() {
        ctx.clearRect(0, 0, cv.width, cv.height);
        orbs.forEach((o) => {
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
          ctx.fillStyle = (phase === 'cue' && o.isTarget) ? '#10b981' : o.picked ? '#f59e0b' : '#3b82f6';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
        });
      }

      function tick() {
        if (destroyed || paused) return;
        if (phase === 'move') {
          orbs.forEach((o) => {
            o.x += o.vx; o.y += o.vy;
            if (o.x < o.r || o.x > cv.width - o.r) o.vx *= -1;
            if (o.y < o.r || o.y > cv.height - o.r) o.vy *= -1;
          });
        }
        draw();
        if (phase === 'cue' || phase === 'move') tm.raf(tick);
      }

      cv.addEventListener('click', (e) => {
        if (phase !== 'pick') return;
        const rect = cv.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * cv.width;
        const y = ((e.clientY - rect.top) / rect.height) * cv.height;
        const hit = orbs.find((o) => !o.picked && Math.hypot(o.x - x, o.y - y) <= o.r + 6);
        if (!hit) return;
        hit.picked = true; pickedCount++;
        opts.audio.playTick();
        draw();
        if (pickedCount === targetCount) {
          const hits = orbs.filter(o => o.picked && o.isTarget).length;
          opts.onFinish({ accuracy: hits / targetCount, avgReactionMs: Math.round((Date.now() - t0) / targetCount), details: `Tracked ${hits}/${targetCount} moving targets accurately.` });
        }
      });

      return {
        start() {
          draw();
          tm.setTimeout(() => {
            if (destroyed) return;
            phase = 'move';
            stat.textContent = 'Track those orbs as they move!';
            tm.raf(tick);
            tm.setTimeout(() => {
              if (destroyed) return;
              phase = 'pick'; t0 = Date.now();
              stat.textContent = `Tap the ${targetCount} original target orbs!`;
              draw();
            }, 4200);
          }, 1800);
        },
        pause() { paused = true; tm.clearAll(); },
        resume() { paused = false; if (phase === 'move') tm.raf(tick); },
        destroy() { destroyed = true; tm.clearAll(); }
      };
    },

    // 12. SPEED & REACTION ENGINE (Reaction Time, Rapid Arithmetic, Speed Matching, Symbol-Digit, Rapid Visual Recog, Speed Sorting, Quick Decision)
    speed_reaction(game, container, opts) {
      const tm = makeTimerManager();
      const mode = game.config.mode;
      let destroyed = false;

      if (mode === 'reaction') {
        const rounds = 5;
        let r = 0, state = 'wait', goTime = 0, falseStarts = 0;
        const times = [];
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div id="rt-info" class="text-sm font-semibold">Round 1 / ${rounds}</div><button id="rt-box" class="w-full h-52 rounded-2xl bg-rose-500 text-white text-2xl font-black shadow-lg transition">Wait for Green...</button></div>`;
        const box = container.querySelector('#rt-box');
        const info = container.querySelector('#rt-info');
        function arm() {
          if (destroyed) return;
          state = 'wait';
          box.className = 'w-full h-52 rounded-2xl bg-rose-500 text-white text-2xl font-black shadow-lg transition';
          box.textContent = 'Wait for Green...';
          info.textContent = `Round ${r + 1} / ${rounds}`;
          tm.setTimeout(() => {
            if (destroyed) return;
            state = 'go'; goTime = performance.now();
            box.className = 'w-full h-52 rounded-2xl bg-emerald-500 text-white text-3xl font-black shadow-lg transition';
            box.textContent = 'TAP NOW!';
            opts.audio.playTick();
          }, randInt(1100, 2600));
        }
        box.addEventListener('click', () => {
          if (state === 'wait') { falseStarts++; opts.audio.playWrong(); box.textContent = 'Too Early! Wait...'; return; }
          if (state === 'go') {
            const ms = Math.round(performance.now() - goTime);
            times.push(ms); state = 'done'; opts.audio.playCorrect();
            box.textContent = `${ms} ms!`;
            r++;
            if (r >= rounds) {
              const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
              const acc = Math.max(0.4, 1 - falseStarts * 0.15) * Math.min(1, 380 / Math.max(180, avg));
              tm.setTimeout(() => opts.onFinish({ accuracy: Math.min(1, acc), avgReactionMs: avg, details: `Average reaction: ${avg} ms (Best: ${Math.min(...times)} ms, False starts: ${falseStarts}).` }), 500);
            } else tm.setTimeout(arm, 700);
          }
        });
        return { start() { arm(); }, pause() { tm.clearAll(); }, resume() { arm(); }, destroy() { destroyed = true; tm.clearAll(); } };
      }

      // Multi-trial rapid speed tasks (Rapid Arithmetic, Speed Match, Symbol-Digit, Tachistoscope, Speed Sort, Quick Decision)
      const trials = 12;
      let i = 0, correct = 0;
      const rts = [];
      const syms = ['★','▲','●','◆','✚','☀'];
      let prevSym = pick(syms);

      function next() {
        if (destroyed) return;
        if (i >= trials) return opts.onFinish({ accuracy: correct / trials, avgReactionMs: Math.round(rts.reduce((a,b)=>a+b,0)/Math.max(1,rts.length)), details: `Solved ${correct}/${trials} rapid trials.` });
        const t0 = Date.now();

        if (mode === 'speed_match') {
          const same = Math.random() < 0.5;
          const cur = same ? prevSym : pick(syms.filter(s => s !== prevSym));
          container.innerHTML = `<div class="max-w-sm mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Match vs previous (${i+1}/${trials}) • Prev was: ${i === 0 ? prevSym : 'Hidden'}</div><div class="py-8 text-6xl font-black rounded-2xl bg-slate-100 dark:bg-slate-800 text-indigo-600">${cur}</div><div class="flex justify-center gap-3"><button id="sm-y" class="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold">Same</button><button id="sm-n" class="px-6 py-3 rounded-xl bg-rose-600 text-white font-bold">Different</button></div></div>`;
          const ans = (saidSame) => { rts.push(Date.now() - t0); if (saidSame === same) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); prevSym = cur; i++; next(); };
          container.querySelector('#sm-y').addEventListener('click', () => ans(true));
          container.querySelector('#sm-n').addEventListener('click', () => ans(false));
          return;
        }

        if (mode === 'symbol_digit') {
          const targetIdx = randInt(0, 5);
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="grid grid-cols-6 gap-1 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${syms.map((s,idx)=>`<div class="p-1.5 rounded bg-white dark:bg-slate-900"><div class="text-lg">${s}</div><div class="text-indigo-600">${idx+1}</div></div>`).join('')}</div><div class="py-6 text-5xl font-black">${syms[targetIdx]}</div><div class="grid grid-cols-6 gap-2">${[1,2,3,4,5,6].map(d=>`<button data-d="${d}" class="sd-b py-3 rounded-xl bg-indigo-600 text-white font-bold">${d}</button>`).join('')}</div></div>`;
          container.querySelectorAll('.sd-b').forEach(b => b.addEventListener('click', () => { rts.push(Date.now() - t0); if (Number(b.dataset.d) === targetIdx + 1) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); i++; next(); }));
          return;
        }

        if (mode === 'tachistoscope') {
          const code = String(randInt(100, 999));
          const choices = shuffle([code, String(randInt(100, 999)), String(randInt(100, 999)), String(randInt(100, 999))]);
          container.innerHTML = `<div class="max-w-sm mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Flash ${i+1}/${trials}</div><div id="tc-box" class="py-8 text-5xl font-mono font-black rounded-2xl bg-slate-100 dark:bg-slate-800 text-indigo-600">${code}</div><div id="tc-ch" class="hidden grid grid-cols-2 gap-2">${choices.map(c=>`<button data-c="${c}" class="tc-b py-3 rounded-xl bg-white dark:bg-slate-900 border font-mono font-bold text-lg">${c}</button>`).join('')}</div></div>`;
          tm.setTimeout(() => {
            if (destroyed) return;
            container.querySelector('#tc-box').textContent = '###';
            container.querySelector('#tc-ch').classList.remove('hidden');
            const t1 = Date.now();
            container.querySelectorAll('.tc-b').forEach(b => b.addEventListener('click', () => { rts.push(Date.now() - t1); if (b.dataset.c === code) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); i++; next(); }));
          }, Math.max(220, 620 - opts.params.level * 30));
          return;
        }

        if (mode === 'speed_sort') {
          const living = ['Oak Tree','Dolphin','Honeybee','Eagle','Fern','Wolf'];
          const nonLiving = ['Granite','Compass','Lantern','Clock','Marble','Anvil'];
          const isLiv = Math.random() < 0.5;
          const item = pick(isLiv ? living : nonLiving);
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Sort ${i+1}/${trials}</div><div class="py-8 text-3xl font-black rounded-2xl bg-slate-100 dark:bg-slate-800">${item}</div><div class="flex justify-center gap-3"><button id="ss-l" class="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold">🌿 Living</button><button id="ss-n" class="px-6 py-3 rounded-xl bg-slate-700 text-white font-bold">🪨 Non-Living</button></div></div>`;
          const ans = (v) => { rts.push(Date.now() - t0); if (v === isLiv) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); i++; next(); };
          container.querySelector('#ss-l').addEventListener('click', () => ans(true));
          container.querySelector('#ss-n').addEventListener('click', () => ans(false));
          return;
        }

        if (mode === 'quick_decision') {
          const a = randInt(4, 15), b = randInt(2, 9), c = randInt(4, 15), d = randInt(2, 9);
          const v1 = a + b, v2 = c + d === v1 ? c + d + 1 : c + d;
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Tap the LARGER value (${i+1}/${trials})</div><div class="grid grid-cols-2 gap-4"><button id="qd-1" class="py-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-2xl font-black">${a} + ${b}</button><button id="qd-2" class="py-8 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-2xl font-black">${c} + ${v2 - c}</button></div></div>`;
          const ans = (pickLeft) => { rts.push(Date.now() - t0); if (pickLeft === (v1 > v2)) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); i++; next(); };
          container.querySelector('#qd-1').addEventListener('click', () => ans(true));
          container.querySelector('#qd-2').addEventListener('click', () => ans(false));
          return;
        }

        // Rapid Arithmetic
        const a = randInt(3, 12 + opts.params.level * 2), b = randInt(2, 11);
        const op = pick(['+','-','×']);
        const ansVal = op === '+' ? a + b : op === '-' ? a - b : a * b;
        const choices = shuffle([ansVal, ansVal + pick([1,2,3]), ansVal - pick([1,2,3]), ansVal + pick([4,-4])]);
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Problem ${i+1}/${trials}</div><div class="py-7 text-4xl font-black rounded-2xl bg-slate-100 dark:bg-slate-800">${a} ${op} ${b} = ?</div><div class="grid grid-cols-2 gap-2.5">${choices.map(c=>`<button data-c="${c}" class="ra-b py-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-xl font-bold">${c}</button>`).join('')}</div></div>`;
        container.querySelectorAll('.ra-b').forEach(btn => btn.addEventListener('click', () => { rts.push(Date.now() - t0); if (Number(btn.dataset.c) === ansVal) { correct++; opts.audio.playCorrect(); } else opts.audio.playWrong(); i++; next(); }));
      }
      return { start() { next(); }, pause() { tm.clearAll(); }, resume() { next(); }, destroy() { destroyed = true; tm.clearAll(); } };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = { ENGINES_PART1, generateFaceSVG, generateAbstractSVG };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.ENGINES = Object.assign(window.AirBrain.ENGINES || {}, ENGINES_PART1); window.AirBrain.generateFaceSVG = generateFaceSVG; }
})();
