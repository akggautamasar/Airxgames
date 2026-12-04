(function () {
  function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // Helper: Generate a valid 4x4 Sudoku solution via band/stack permutations
  function generateSudoku4x4() {
    const base = [[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];
    const perm = shuffle([1,2,3,4]);
    return base.map((row) => row.map((v) => perm[v - 1]));
  }

  // Helper: Compute Nonogram run-length clues
  function computeRuns(line) {
    const runs = []; let c = 0;
    line.forEach((v) => { if (v) c++; else if (c) { runs.push(c); c = 0; } });
    if (c) runs.push(c);
    return runs.length ? runs : [0];
  }

  const ENGINES_PART2 = {
    // 13. TRAIL MAKING CHALLENGE (1 -> A -> 2 -> B -> 3 -> C...)
    trail_making(game, container, opts) {
      const pairs = Math.min(8, Math.max(4, 3 + Math.floor(opts.params.level / 2)));
      const labels = [];
      for (let i = 1; i <= pairs; i++) { labels.push(String(i), String.fromCharCode(64 + i)); }
      const nodes = [];
      labels.forEach((lbl) => {
        let x, y, tries = 0;
        do {
          x = randInt(12, 88); y = randInt(14, 86); tries++;
        } while (tries < 60 && nodes.some((n) => Math.hypot(n.x - x, n.y - y) < 16));
        nodes.push({ lbl, x, y });
      });
      let nextIdx = 0, errors = 0;
      const t0 = Date.now();
      const lines = [];

      function render() {
        container.innerHTML = `
          <div class="max-w-lg mx-auto text-center space-y-3">
            <div class="text-sm font-semibold">Connect in alternating order: <strong class="text-indigo-600">Next = ${labels[nextIdx] || 'Done!'}</strong> • Errors: ${errors}</div>
            <div class="relative w-full aspect-[4/3] rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden">
              <svg viewBox="0 0 100 100" class="absolute inset-0 w-full h-full pointer-events-none">
                ${lines.map(([a, b]) => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#4f46e5" stroke-width="1.6" stroke-linecap="round"/>`).join('')}
              </svg>
              ${nodes.map((n, i) => {
                const done = i < nextIdx;
                return `<button data-i="${i}" style="left:${n.x}%;top:${n.y}%" class="tm-node absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full font-bold text-sm shadow transition border-2 ${done ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-white dark:bg-slate-900 border-indigo-500 hover:scale-110'}">${n.lbl}</button>`;
              }).join('')}
            </div>
          </div>
        `;
        container.querySelectorAll('.tm-node').forEach((btn) => btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.i);
          if (idx === nextIdx) {
            opts.audio.playTick();
            if (nextIdx > 0) lines.push([nodes[nextIdx - 1], nodes[nextIdx]]);
            nextIdx++;
            if (nextIdx >= nodes.length) {
              const ms = Date.now() - t0;
              opts.onFinish({ accuracy: Math.max(0.4, nodes.length / (nodes.length + errors)), avgReactionMs: Math.round(ms / nodes.length), details: `Connected ${nodes.length} alternating nodes in ${(ms/1000).toFixed(1)}s (${errors} errors).` });
            } else render();
          } else {
            errors++; opts.audio.playWrong(); render();
          }
        }));
      }
      return { start() { render(); }, pause() {}, resume() {}, destroy() {} };
    },

    // 14. SUDOKU (Valid 4x4 Logic Grid with Adaptive Clues)
    sudoku(game, container, opts) {
      const sol = generateSudoku4x4();
      const blanksCount = Math.min(11, Math.max(5, 4 + opts.params.level));
      const allCoords = shuffle(Array.from({ length: 16 }, (_, i) => [Math.floor(i / 4), i % 4]));
      const blankSet = new Set(allCoords.slice(0, blanksCount).map(([r, c]) => `${r},${c}`));
      const grid = sol.map((row, r) => row.map((v, c) => blankSet.has(`${r},${c}`) ? 0 : v));
      const t0 = Date.now();
      let selected = null;

      function render() {
        container.innerHTML = `
          <div class="max-w-sm mx-auto text-center space-y-4">
            <div class="text-sm font-semibold text-slate-600 dark:text-slate-300">Fill each row, column & 2×2 box with digits 1–4</div>
            <div class="grid grid-cols-4 gap-1 p-2 rounded-2xl bg-slate-800 max-w-[260px] mx-auto">
              ${grid.flatMap((row, r) => row.map((v, c) => {
                const fixed = !blankSet.has(`${r},${c}`);
                const isSel = selected && selected[0] === r && selected[1] === c;
                const borderR = c === 1 ? 'mr-1.5' : '';
                const borderB = r === 1 ? 'mb-1.5' : '';
                return `<button data-r="${r}" data-c="${c}" class="su-cell h-14 rounded-lg text-xl font-bold ${borderR} ${borderB} ${fixed ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white cursor-default' : isSel ? 'bg-indigo-100 dark:bg-indigo-900 ring-2 ring-indigo-500 text-indigo-700 dark:text-indigo-200' : 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'}">${v || ''}</button>`;
              })).join('')}
            </div>
            <div class="flex justify-center gap-2">
              ${[1,2,3,4].map(d => `<button data-d="${d}" class="su-num w-12 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg">${d}</button>`).join('')}
              <button id="su-clr" class="px-3 h-12 rounded-xl bg-slate-200 dark:bg-slate-700 font-semibold text-sm">Clear</button>
            </div>
            <button id="su-check" class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">Verify Sudoku</button>
          </div>
        `;
        container.querySelectorAll('.su-cell').forEach(b => b.addEventListener('click', () => {
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          if (!blankSet.has(`${r},${c}`)) return;
          selected = [r, c]; render();
        }));
        container.querySelectorAll('.su-num').forEach(b => b.addEventListener('click', () => {
          if (!selected) return;
          grid[selected[0]][selected[1]] = Number(b.dataset.d);
          opts.audio.playTick(); render();
        }));
        container.querySelector('#su-clr').addEventListener('click', () => { if (selected) { grid[selected[0]][selected[1]] = 0; render(); } });
        container.querySelector('#su-check').addEventListener('click', () => {
          let ok = 0;
          blankSet.forEach((k) => { const [r, c] = k.split(',').map(Number); if (grid[r][c] === sol[r][c]) ok++; });
          const acc = ok / blankSet.size;
          acc === 1 ? opts.audio.playComplete() : opts.audio.playWrong();
          opts.onFinish({ accuracy: acc, avgReactionMs: Math.round((Date.now() - t0) / blankSet.size), details: `Solved ${ok}/${blankSet.size} Sudoku cells accurately.` });
        });
      }
      return { start() { render(); }, pause() {}, resume() {}, destroy() {} };
    },

    // 15. KENKEN (4x4 Arithmetic Cage Logic Puzzle)
    kenken(game, container, opts) {
      const sol = generateSudoku4x4();
      const cages = [
        { cells: [[0,0],[0,1]], op: '+', target: sol[0][0] + sol[0][1] },
        { cells: [[0,2],[0,3]], op: '×', target: sol[0][2] * sol[0][3] },
        { cells: [[1,0],[2,0]], op: '−', target: Math.abs(sol[1][0] - sol[2][0]) },
        { cells: [[1,1],[1,2]], op: '+', target: sol[1][1] + sol[1][2] },
        { cells: [[1,3],[2,3]], op: '×', target: sol[1][3] * sol[2][3] },
        { cells: [[2,1],[2,2]], op: '+', target: sol[2][1] + sol[2][2] },
        { cells: [[3,0],[3,1]], op: '×', target: sol[3][0] * sol[3][1] },
        { cells: [[3,2],[3,3]], op: '−', target: Math.abs(sol[3][2] - sol[3][3]) }
      ];
      const cageColors = ['bg-blue-50 dark:bg-blue-950/50','bg-emerald-50 dark:bg-emerald-950/50','bg-amber-50 dark:bg-amber-950/50','bg-purple-50 dark:bg-purple-950/50','bg-rose-50 dark:bg-rose-950/50','bg-cyan-50 dark:bg-cyan-950/50','bg-lime-50 dark:bg-lime-950/50','bg-orange-50 dark:bg-orange-950/50'];
      const grid = Array.from({ length: 4 }, () => [0,0,0,0]);
      // Reveal 3 starter cells on lower levels
      if (opts.params.level <= 5) { grid[0][0] = sol[0][0]; grid[1][2] = sol[1][2]; grid[3][3] = sol[3][3]; }
      let sel = [0, 1];
      const t0 = Date.now();

      function cageOf(r, c) { return cages.findIndex((cg) => cg.cells.some(([cr, cc]) => cr === r && cc === c)); }
      function render() {
        container.innerHTML = `
          <div class="max-w-sm mx-auto text-center space-y-4">
            <div class="text-xs text-slate-500">Fill 1–4 with no row/column repeats & match each colored cage's math target</div>
            <div class="grid grid-cols-4 gap-1.5 max-w-[280px] mx-auto">
              ${grid.flatMap((row, r) => row.map((v, c) => {
                const ci = cageOf(r, c);
                const cg = cages[ci];
                const isFirst = cg.cells[0][0] === r && cg.cells[0][1] === c;
                const isSel = sel[0] === r && sel[1] === c;
                return `<button data-r="${r}" data-c="${c}" class="kk-cell relative h-16 rounded-xl border-2 ${cageColors[ci]} ${isSel ? 'border-indigo-600 ring-2 ring-indigo-400' : 'border-slate-300 dark:border-slate-600'} font-black text-xl">${isFirst ? `<span class="absolute top-0.5 left-1 text-[10px] font-bold text-slate-600 dark:text-slate-300">${cg.target}${cg.op}</span>` : ''}${v || ''}</button>`;
              })).join('')}
            </div>
            <div class="flex justify-center gap-2">${[1,2,3,4].map(d => `<button data-d="${d}" class="kk-n w-11 h-11 rounded-xl bg-indigo-600 text-white font-bold">${d}</button>`).join('')}</div>
            <button id="kk-chk" class="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold">Verify KenKen</button>
          </div>
        `;
        container.querySelectorAll('.kk-cell').forEach(b => b.addEventListener('click', () => { sel = [Number(b.dataset.r), Number(b.dataset.c)]; render(); }));
        container.querySelectorAll('.kk-n').forEach(b => b.addEventListener('click', () => { grid[sel[0]][sel[1]] = Number(b.dataset.d); opts.audio.playTick(); render(); }));
        container.querySelector('#kk-chk').addEventListener('click', () => {
          let cagesOk = 0;
          cages.forEach((cg) => {
            const vals = cg.cells.map(([r, c]) => grid[r][c]);
            if (vals.some(v => v === 0)) return;
            const res = cg.op === '+' ? vals[0] + vals[1] : cg.op === '×' ? vals[0] * vals[1] : Math.abs(vals[0] - vals[1]);
            if (res === cg.target) cagesOk++;
          });
          const latinOk = [0,1,2,3].every(i => new Set(grid[i]).size === 4 && new Set([0,1,2,3].map(r => grid[r][i])).size === 4);
          const acc = (cagesOk / cages.length) * (latinOk ? 1 : 0.75);
          opts.onFinish({ accuracy: acc, avgReactionMs: Math.round((Date.now() - t0) / 16), details: `Satisfied ${cagesOk}/${cages.length} KenKen cages (${latinOk ? 'valid Latin square' : 'duplicate row/col detected'}).` });
        });
      }
      return { start() { render(); }, pause() {}, resume() {}, destroy() {} };
    },

    // 16. NONOGRAMS (5x5 Real Picross)
    nonogram(game, container, opts) {
      const patterns = [
        [[0,1,1,1,0],[1,0,1,0,1],[1,1,1,1,1],[0,1,0,1,0],[0,1,1,1,0]], // Robot/Mask
        [[0,0,1,0,0],[0,1,1,1,0],[1,1,1,1,1],[0,0,1,0,0],[0,1,1,1,0]], // Tree
        [[1,0,0,0,1],[1,1,0,1,1],[1,0,1,0,1],[1,0,0,0,1],[1,0,0,0,1]]  // Crown/M
      ];
      const sol = pick(patterns);
      const rowClues = sol.map(computeRuns);
      const colClues = [0,1,2,3,4].map((c) => computeRuns(sol.map((r) => r[c])));
      const board = Array.from({ length: 5 }, () => [0,0,0,0,0]);
      const t0 = Date.now();

      function render() {
        container.innerHTML = `
          <div class="max-w-sm mx-auto text-center space-y-4">
            <div class="text-xs text-slate-500">Tap cells to shade (filled) according to row & column run-length clues</div>
            <div class="inline-grid gap-1 items-center" style="grid-template-columns: auto repeat(5, 42px);">
              <div></div>
              ${colClues.map(cl => `<div class="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 leading-tight">${cl.join('<br/>')}</div>`).join('')}
              ${board.map((row, r) => `
                <div class="text-xs font-bold text-right pr-2 text-indigo-600 dark:text-indigo-400">${rowClues[r].join(' ')}</div>
                ${row.map((v, c) => `<button data-r="${r}" data-c="${c}" class="ng-c w-[42px] h-[42px] rounded-lg border border-slate-300 dark:border-slate-600 transition ${v ? 'bg-indigo-600' : 'bg-white dark:bg-slate-900'}"></button>`).join('')}
              `).join('')}
            </div>
            <div><button id="ng-chk" class="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold">Check Nonogram</button></div>
          </div>
        `;
        container.querySelectorAll('.ng-c').forEach(b => b.addEventListener('click', () => {
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          board[r][c] = board[r][c] ? 0 : 1;
          opts.audio.playTick(); render();
        }));
        container.querySelector('#ng-chk').addEventListener('click', () => {
          let match = 0;
          for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if (board[r][c] === sol[r][c]) match++;
          opts.onFinish({ accuracy: match / 25, avgReactionMs: Math.round((Date.now() - t0) / 10), details: `Matched ${match}/25 Nonogram cells.` });
        });
      }
      return { start() { render(); }, pause() {}, resume() {}, destroy() {} };
    },

    // 17. TOWERS ENGINE (Tower of Hanoi + Tower of London)
    towers(game, container, opts) {
      const isLondon = game.config.mode === 'london';
      const t0 = Date.now();
      let moves = 0, selectedPeg = null;
      const numDisks = isLondon ? 3 : Math.min(5, Math.max(3, 2 + Math.floor(opts.params.level / 3)));
      const pegs = isLondon ? [['#ef4444','#3b82f6'], ['#10b981'], []] : [Array.from({ length: numDisks }, (_, i) => numDisks - i), [], []];
      const goalLondon = [[], ['#10b981','#ef4444'], ['#3b82f6']];
      const optimal = isLondon ? 4 : Math.pow(2, numDisks) - 1;

      function render() {
        container.innerHTML = `
          <div class="max-w-lg mx-auto text-center space-y-4">
            <div class="text-sm font-semibold">Moves: <strong>${moves}</strong> • Optimal: <strong>${optimal}</strong> ${isLondon ? '(Match Target Goal!)' : '(Move stack to Peg C)'}</div>
            ${isLondon ? `<div class="flex justify-center gap-6 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"><span class="font-bold self-center">GOAL:</span>${goalLondon.map((p,i)=>`<div class="flex flex-col-reverse items-center justify-start w-12 h-14 border-b-2 border-slate-400 gap-0.5">${p.map(col=>`<div class="w-4 h-4 rounded-full" style="background:${col}"></div>`).join('')}</div>`).join('')}</div>` : ''}
            <div class="grid grid-cols-3 gap-4 pt-2">
              ${pegs.map((peg, pi) => `
                <button data-p="${pi}" class="tw-peg flex flex-col-reverse items-center justify-start h-44 p-2 rounded-2xl border-2 transition ${selectedPeg === pi ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'}">
                  <div class="w-full h-2 bg-slate-400 rounded-full mt-1"></div>
                  ${peg.map((item) => isLondon
                    ? `<div class="w-9 h-9 rounded-full shadow my-0.5" style="background:${item}"></div>`
                    : `<div class="h-6 rounded-lg my-0.5 text-xs font-bold text-white flex items-center justify-center shadow" style="width:${35 + item * 13}%;background:#4f46e5">${item}</div>`).join('')}
                  <div class="text-xs font-bold text-slate-400 mb-auto">Peg ${['A','B','C'][pi]}</div>
                </button>
              `).join('')}
            </div>
          </div>
        `;
        container.querySelectorAll('.tw-peg').forEach((b) => b.addEventListener('click', () => {
          const p = Number(b.dataset.p);
          if (selectedPeg === null) {
            if (pegs[p].length > 0) { selectedPeg = p; opts.audio.playTick(); render(); }
          } else if (selectedPeg === p) {
            selectedPeg = null; render();
          } else {
            const top = pegs[selectedPeg][pegs[selectedPeg].length - 1];
            const destTop = pegs[p][pegs[p].length - 1];
            const legal = isLondon ? (pegs[p].length < 3) : (!destTop || top < destTop);
            if (legal) {
              pegs[p].push(pegs[selectedPeg].pop());
              moves++; selectedPeg = null; opts.audio.playCorrect();
              const won = isLondon ? JSON.stringify(pegs) === JSON.stringify(goalLondon) : pegs[2].length === numDisks;
              if (won) {
                const eff = Math.min(1, optimal / Math.max(optimal, moves));
                opts.audio.playComplete();
                opts.onFinish({ accuracy: eff, avgReactionMs: Math.round((Date.now() - t0) / moves), details: `Solved in ${moves} moves (Optimal: ${optimal}).` });
              } else render();
            } else {
              opts.audio.playWrong(); selectedPeg = null; render();
            }
          }
        }));
      }
      return { start() { render(); }, pause() {}, resume() {}, destroy() {} };
    },

    // 18. MATRIX LOGIC (Raven-style Original Progressive Matrices, Pattern Prediction, Mental Rotation)
    matrix_logic(game, container, opts) {
      const mode = game.config.mode;
      const rounds = 5;
      let r = 0, score = 0;
      const rts = [];

      function polyominoSVG(cells, rotDeg, mirror) {
        const tf = `translate(50 50) rotate(${rotDeg}) scale(${mirror ? -1 : 1} 1) translate(-50 -50)`;
        return `<svg viewBox="0 0 100 100" class="w-28 h-28 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"><g transform="${tf}">${cells.map(([x,y])=>`<rect x="${20+x*18}" y="${20+y*18}" width="16" height="16" rx="3" fill="#4f46e5"/>`).join('')}</g></svg>`;
      }

      function ravenTileSVG(count, rot, color) {
        const shapes = Array.from({ length: count }, (_, i) => {
          const cx = count === 1 ? 50 : count === 2 ? 32 + i * 36 : 24 + i * 26;
          return `<polygon points="${cx},32 ${cx+10},64 ${cx-10},64" fill="${color}" transform="rotate(${rot} ${cx} 50)"/>`;
        }).join('');
        return `<svg viewBox="0 0 100 100" class="w-full h-full rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">${shapes}</svg>`;
      }

      function nextRound() {
        if (r >= rounds) return opts.onFinish({ accuracy: score / rounds, avgReactionMs: Math.round(rts.reduce((a,b)=>a+b,0)/Math.max(1,rts.length)), details: `Solved ${score}/${rounds} visuospatial logic puzzles.` });
        const t0 = Date.now();

        if (mode === 'mental_rotation') {
          const shapes = [[[0,0],[0,1],[0,2],[1,2]], [[0,0],[1,0],[1,1],[2,1]], [[1,0],[1,1],[1,2],[0,2],[2,1]]];
          const base = pick(shapes);
          const isMirrored = Math.random() < 0.5;
          const deg = pick([90, 180, 270]);
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-5"><div class="text-xs text-slate-500">Mental Rotation ${r+1}/${rounds} • Same rotated shape or Mirrored?</div><div class="flex justify-center items-center gap-6">${polyominoSVG(base, 0, false)}${polyominoSVG(base, deg, isMirrored)}</div><div class="flex justify-center gap-3"><button id="mr-s" class="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold">Same (Rotated)</button><button id="mr-m" class="px-6 py-3 rounded-xl bg-amber-600 text-white font-bold">Mirrored</button></div></div>`;
          const ans = (saidMirror) => { rts.push(Date.now() - t0); if (saidMirror === isMirrored) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong(); r++; nextRound(); };
          container.querySelector('#mr-s').addEventListener('click', () => ans(false));
          container.querySelector('#mr-m').addEventListener('click', () => ans(true));
          return;
        }

        // Raven-style 3x3 Progressive Matrix & Pattern Prediction
        const cols = ['#2563eb', '#10b981', '#f59e0b'];
        const stepRot = pick([45, 90]);
        const target = { count: 3, rot: (2 * stepRot + 2 * 45) % 360, color: cols[2] };
        const options = shuffle([
          { ...target, ok: true },
          { count: 2, rot: target.rot, color: cols[2], ok: false },
          { count: 3, rot: (target.rot + 90) % 360, color: cols[0], ok: false },
          { count: 1, rot: target.rot, color: cols[1], ok: false }
        ]);
        const cells = [];
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < 3; col++) {
            if (row === 2 && col === 2) cells.push(`<div class="aspect-square rounded-lg border-2 border-dashed border-indigo-500 flex items-center justify-center text-2xl font-black text-indigo-500">?</div>`);
            else cells.push(`<div class="aspect-square">${ravenTileSVG(col + 1, (col * stepRot + row * 45) % 360, cols[row])}</div>`);
          }
        }
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Matrix ${r+1}/${rounds} • Select the missing bottom-right tile</div><div class="grid grid-cols-3 gap-2 max-w-[230px] mx-auto p-2 rounded-2xl bg-slate-100 dark:bg-slate-800">${cells.join('')}</div><div class="grid grid-cols-4 gap-2 max-w-xs mx-auto">${options.map((o, idx)=>`<button data-ok="${o.ok?1:0}" class="rv-opt aspect-square p-1 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500">${ravenTileSVG(o.count, o.rot, o.color)}</button>`).join('')}</div></div>`;
        container.querySelectorAll('.rv-opt').forEach(b => b.addEventListener('click', () => { rts.push(Date.now() - t0); if (b.dataset.ok === '1') { score++; opts.audio.playCorrect(); } else opts.audio.playWrong(); r++; nextRound(); }));
      }
      return { start() { nextRound(); }, pause() {}, resume() {}, destroy() {} };
    },

    // 19. REASONING PUZZLE (Deduction, Number Series, Wisconsin Card Sorting, Chess Puzzles, Strategy, Math Reasoning)
    reasoning_puzzle(game, container, opts) {
      const mode = game.config.mode;
      let r = 0, score = 0;
      const rts = [];

      // Wisconsin-style Card Sorting with dynamic unannounced rule shifts
      if (mode === 'wcst') {
        const keyCards = [
          { color: '#ef4444', shape: '●', count: 1 },
          { color: '#10b981', shape: '▲', count: 2 },
          { color: '#3b82f6', shape: '★', count: 3 },
          { color: '#f59e0b', shape: '■', count: 4 }
        ];
        const rules = ['color', 'shape', 'count'];
        let ruleIdx = 0, streak = 0, trials = 14, t = 0;
        let lastFb = 'Discover the hidden sorting rule (Color, Shape, or Count)!';
        function nextCard() {
          if (t >= trials) return opts.onFinish({ accuracy: score / trials, avgReactionMs: Math.round(rts.reduce((a,b)=>a+b,0)/Math.max(1,rts.length)), details: `WCST sorting accuracy: ${score}/${trials} across dynamic rule shifts.` });
          const card = { color: pick(keyCards).color, shape: pick(keyCards).shape, count: randInt(1, 4) };
          const activeRule = rules[ruleIdx];
          const t0 = Date.now();
          container.innerHTML = `
            <div class="max-w-md mx-auto text-center space-y-4">
              <div class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Card ${t+1}/${trials} • ${lastFb}</div>
              <div class="grid grid-cols-4 gap-2">
                ${keyCards.map((k, idx) => `<button data-i="${idx}" class="wc-k h-24 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-xl font-black flex items-center justify-center flex-wrap p-1" style="color:${k.color}">${k.shape.repeat(k.count)}</button>`).join('')}
              </div>
              <div class="pt-2"><div class="text-xs text-slate-400 mb-1">Match This Test Card:</div><div class="w-28 h-24 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-indigo-500 text-2xl font-black flex items-center justify-center" style="color:${card.color}">${card.shape.repeat(card.count)}</div></div>
            </div>
          `;
          container.querySelectorAll('.wc-k').forEach(b => b.addEventListener('click', () => {
            rts.push(Date.now() - t0);
            const chosen = keyCards[Number(b.dataset.i)];
            const ok = chosen[activeRule] === card[activeRule];
            if (ok) { score++; streak++; opts.audio.playCorrect(); lastFb = '✓ Correct match!'; if (streak >= 4) { ruleIdx = (ruleIdx + 1) % 3; streak = 0; } }
            else { streak = 0; opts.audio.playWrong(); lastFb = '✗ Incorrect — try another attribute!'; }
            t++; nextCard();
          }));
        }
        return { start() { nextCard(); }, pause() {}, resume() {}, destroy() {} };
      }

      // Interactive 8x8 Chess Tactical Puzzles
      if (mode === 'chess') {
        const puzzles = [
          { prompt: 'White to move — Find Back-Rank Checkmate in 1! (Click piece, then target square)', pieces: { e8: '♚', f7: '♟', g7: '♟', h7: '♟', d1: '♖', g1: '♔' }, from: 'd1', to: 'd8' },
          { prompt: 'White to move — Deliver Queen Checkmate on g7!', pieces: { g8: '♚', f8: '♜', h8: '♜', f6: '♘', g2: '♕', g1: '♔' }, from: 'g2', to: 'g7' },
          { prompt: 'White to move — Smothered-style Rook Mate on a8!', pieces: { g8: '♚', f7: '♟', g7: '♟', h7: '♟', a2: '♖', g1: '♔' }, from: 'a2', to: 'a8' }
        ];
        let pi = 0, selSq = null;
        function renderBoard() {
          if (pi >= puzzles.length) return opts.onFinish({ accuracy: score / puzzles.length, avgReactionMs: 3500, details: `Solved ${score}/${puzzles.length} chess tactical puzzles.` });
          const pz = puzzles[pi];
          const files = ['a','b','c','d','e','f','g','h'];
          const squares = [];
          for (let rank = 8; rank >= 1; rank--) {
            for (let f = 0; f < 8; f++) {
              const sq = files[f] + rank;
              const dark = (rank + f) % 2 === 1;
              squares.push(`<button data-sq="${sq}" class="ch-sq aspect-square flex items-center justify-center text-xl sm:text-2xl ${dark ? 'bg-slate-400 dark:bg-slate-600' : 'bg-amber-50 dark:bg-slate-200'} ${selSq === sq ? 'ring-2 ring-inset ring-indigo-600' : ''} text-slate-900">${pz.pieces[sq] || ''}</button>`);
            }
          }
          container.innerHTML = `<div class="max-w-sm mx-auto text-center space-y-3"><div class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Puzzle ${pi+1}/${puzzles.length}: ${pz.prompt}</div><div class="grid grid-cols-8 border-2 border-slate-700 rounded-lg overflow-hidden">${squares.join('')}</div></div>`;
          container.querySelectorAll('.ch-sq').forEach(b => b.addEventListener('click', () => {
            const sq = b.dataset.sq;
            if (!selSq) { if (pz.pieces[sq]) { selSq = sq; opts.audio.playTick(); renderBoard(); } }
            else {
              if (selSq === pz.from && sq === pz.to) { score++; opts.audio.playComplete(); } else opts.audio.playWrong();
              selSq = null; pi++; renderBoard();
            }
          }));
        }
        return { start() { renderBoard(); }, pause() {}, resume() {}, destroy() {} };
      }

      // Number Series, Deduction, Strategy, Mathematical Reasoning
      const banks = {
        deduction: [
          { q: 'All botanists study plants. Maya is a botanist. Which statement MUST be true?', opts: ['Maya studies plants', 'All plant lovers are botanists', 'Maya owns a greenhouse', 'Maya teaches biology'], a: 'Maya studies plants' },
          { q: 'Liam is taller than Noah. Noah is taller than Priya. Who is the shortest?', opts: ['Priya', 'Noah', 'Liam', 'Cannot be determined'], a: 'Priya' },
          { q: 'If it rains, the track closes. The track is open today. What logically follows?', opts: ['It did not rain', 'It rained earlier', 'Tomorrow will be dry', 'The track is wet'], a: 'It did not rain' },
          { q: 'No nocturnal birds fly at noon. Every owl is nocturnal. Therefore:', opts: ['No owl flies at noon', 'Some owls fly at noon', 'All birds are owls', 'Owls only live in forests'], a: 'No owl flies at noon' }
        ],
        strategy: [
          { q: 'Expedition Choice: Route A gives 100% chance of 60 supply points. Route B gives 50% chance of 150 points and 50% of 0. Which has higher expected value?', opts: ['Route B (EV = 75)', 'Route A (EV = 60)', 'Both are equal', 'Neither yields points'], a: 'Route B (EV = 75)' },
          { q: 'You have 12 hours before an exam covering 3 equal topics. Research on distributed/interleaved practice suggests:', opts: ['Rotate across all 3 topics with active recall blocks', 'Reread Topic 1 continuously for 12 hours', 'Highlight all pages without testing', 'Skip sleep completely'], a: 'Rotate across all 3 topics with active recall blocks' },
          { q: 'Resource Trade-off: Upgrading your solar array costs 40 credits and generates 15 credits/turn for 4 turns. Net profit?', opts: ['+20 credits', '+60 credits', '−10 credits', '+15 credits'], a: '+20 credits' }
        ],
        math_reason: [
          { q: 'A train travels 180 km in 2.5 hours. At the same average speed, how far does it travel in 4 hours?', opts: ['288 km', '270 km', '310 km', '240 km'], a: '288 km' },
          { q: 'If 3x + 7 = 28, what is the value of 2x − 1?', opts: ['13', '14', '11', '15'], a: '13' },
          { q: 'A jacket priced at $80 is discounted by 25%. What is the sale price?', opts: ['$60', '$55', '$64', '$65'], a: '$60' },
          { q: 'The average of 4 numbers is 18. Three of the numbers are 14, 20, and 22. What is the 4th number?', opts: ['16', '18', '15', '12'], a: '16' }
        ]
      };
      const items = mode === 'number_series'
        ? [
            { q: 'Find the next number: 4, 9, 16, 25, 36, ?', opts: ['49', '45', '48', '52'], a: '49' },
            { q: 'Find the next number: 3, 6, 12, 24, 48, ?', opts: ['96', '72', '84', '64'], a: '96' },
            { q: 'Find the next number: 2, 5, 11, 23, 47, ?', opts: ['95', '94', '89', '99'], a: '95' },
            { q: 'Find the next number: 1, 1, 2, 3, 5, 8, 13, ?', opts: ['21', '20', '19', '24'], a: '21' }
          ]
        : banks[mode] || banks.deduction;

      function nextQ() {
        if (r >= items.length) return opts.onFinish({ accuracy: score / items.length, avgReactionMs: Math.round(rts.reduce((a,b)=>a+b,0)/Math.max(1,rts.length)), details: `Solved ${score}/${items.length} reasoning problems.` });
        const cur = items[r]; const t0 = Date.now();
        container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Question ${r+1}/${items.length}</div><div class="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-lg font-bold">${cur.q}</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${shuffle(cur.opts).map(o=>`<button data-o="${o}" class="rp-b p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-semibold text-sm">${o}</button>`).join('')}</div></div>`;
        container.querySelectorAll('.rp-b').forEach(b => b.addEventListener('click', () => { rts.push(Date.now() - t0); if (b.dataset.o === cur.a) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong(); r++; nextQ(); }));
      }
      return { start() { nextQ(); }, pause() {}, resume() {}, destroy() {} };
    },

    // 20. SPATIAL MAZE, NAVIGATION & TANGRAM
    spatial_maze(game, container, opts) {
      const mode = game.config.mode;
      const t0 = Date.now();

      if (mode === 'navigation') {
        const dirs = [{ n: 'North (Up)', dx: 0, dy: -1 }, { n: 'East (Right)', dx: 1, dy: 0 }, { n: 'South (Down)', dx: 0, dy: 1 }, { n: 'West (Left)', dx: -1, dy: 0 }];
        let cx = 2, cy = 2;
        const steps = [];
        for (let i = 0; i < 4; i++) {
          const valid = dirs.filter(d => cx + d.dx >= 0 && cx + d.dx < 5 && cy + d.dy >= 0 && cy + d.dy < 5);
          const d = pick(valid); cx += d.dx; cy += d.dy; steps.push(d.n);
        }
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-sm font-semibold">Start at center ★ (2,2). Follow mentally, then tap the final square:</div><div class="flex flex-wrap justify-center gap-1.5">${steps.map((s,i)=>`<span class="px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 text-xs font-bold">${i+1}. ${s}</span>`).join('')}</div><div class="grid grid-cols-5 gap-1.5 max-w-[240px] mx-auto">${Array.from({length:25},(_,i)=>{const x=i%5,y=Math.floor(i/5);return `<button data-x="${x}" data-y="${y}" class="sn-c h-11 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:border-indigo-500 font-bold">${x===2&&y===2?'★':''}</button>`;}).join('')}</div></div>`;
        container.querySelectorAll('.sn-c').forEach(b => b.addEventListener('click', () => {
          const ok = Number(b.dataset.x) === cx && Number(b.dataset.y) === cy;
          ok ? opts.audio.playComplete() : opts.audio.playWrong();
          opts.onFinish({ accuracy: ok ? 1 : 0, avgReactionMs: Date.now() - t0, details: ok ? 'Navigated to exact destination!' : `Destination was column ${cx+1}, row ${cy+1}.` });
        }));
        return { start() {}, pause() {}, resume() {}, destroy() {} };
      }

      if (mode === 'tangram') {
        const target = [1,1,0,0, 1,1,1,0, 0,1,1,1, 0,0,1,1];
        const placed = Array(16).fill(0);
        const pieces = [
          { id: 'L', name: 'L-Piece (3)', cells: [[0,0],[1,0],[1,1]] },
          { id: 'T', name: 'Bar (2)', cells: [[0,0],[0,1]] },
          { id: 'Z', name: 'Step (3)', cells: [[0,0],[0,1],[1,1]] }
        ];
        let activeP = 0;
        function render() {
          container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-3"><div class="text-xs text-slate-500">Fill the highlighted silhouette squares completely! Tap cells to toggle tiles.</div><div class="grid grid-cols-4 gap-1.5 max-w-[220px] mx-auto">${target.map((isT, i)=>`<button data-i="${i}" class="tg-c h-12 rounded-lg border-2 ${placed[i] ? 'bg-indigo-600 border-indigo-700' : isT ? 'bg-amber-100 dark:bg-amber-900/40 border-amber-400 border-dashed' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}"></button>`).join('')}</div><div class="flex justify-center gap-2">${pieces.map((p,i)=>`<span class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs font-medium">${p.name}</span>`).join('')}</div><button id="tg-chk" class="px-6 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-sm">Check Silhouette</button></div>`;
          container.querySelectorAll('.tg-c').forEach(b => b.addEventListener('click', () => { const i = Number(b.dataset.i); placed[i] = placed[i] ? 0 : 1; opts.audio.playTick(); render(); }));
          container.querySelector('#tg-chk').addEventListener('click', () => {
            let match = 0; target.forEach((v, i) => { if (placed[i] === v) match++; });
            opts.onFinish({ accuracy: match / 16, avgReactionMs: Math.round((Date.now() - t0) / 8), details: `Tangram silhouette match: ${match}/16.` });
          });
        }
        return { start() { render(); }, pause() {}, resume() {}, destroy() {} };
      }

      // Procedural DFS Maze Planning
      const dim = 7;
      const maze = Array.from({ length: dim }, () => Array(dim).fill(1));
      function carve(x, y) {
        maze[y][x] = 0;
        shuffle([[0,-2],[2,0],[0,2],[-2,0]]).forEach(([dx, dy]) => {
          const nx = x + dx, ny = y + dy;
          if (nx > 0 && nx < dim - 1 && ny > 0 && ny < dim - 1 && maze[ny][nx] === 1) {
            maze[y + dy / 2][x + dx / 2] = 0;
            carve(nx, ny);
          }
        });
      }
      carve(1, 1);
      let px = 1, py = 1, steps = 0;
      const gx = dim - 2, gy = dim - 2;
      maze[gy][gx] = 0;

      function move(dx, dy) {
        const nx = px + dx, ny = py + dy;
        if (nx >= 0 && nx < dim && ny >= 0 && ny < dim && maze[ny][nx] === 0) {
          px = nx; py = ny; steps++; opts.audio.playTick();
          if (px === gx && py === gy) {
            opts.audio.playComplete();
            opts.onFinish({ accuracy: Math.min(1, 14 / Math.max(14, steps)), avgReactionMs: Math.round((Date.now() - t0) / Math.max(1, steps)), details: `Solved maze in ${steps} steps!` });
          } else render();
        }
      }
      const keyHandler = (e) => {
        if (e.key === 'ArrowUp') { e.preventDefault(); move(0, -1); }
        if (e.key === 'ArrowDown') { e.preventDefault(); move(0, 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1, 0); }
        if (e.key === 'ArrowRight') { e.preventDefault(); move(1, 0); }
      };
      window.addEventListener('keydown', keyHandler);

      function render() {
        container.innerHTML = `<div class="max-w-sm mx-auto text-center space-y-3"><div class="text-xs text-slate-500">Navigate 🔵 to 🏁 using Arrow Keys or buttons • Steps: ${steps}</div><div class="grid gap-0.5 max-w-[260px] mx-auto bg-slate-800 p-1.5 rounded-xl" style="grid-template-columns:repeat(${dim},minmax(0,1fr))">${maze.flatMap((row, y) => row.map((wall, x) => `<div class="aspect-square rounded-sm flex items-center justify-center text-sm ${wall ? 'bg-slate-900' : 'bg-white dark:bg-slate-700'}">${x===px&&y===py?'🔵':x===gx&&y===gy?'🏁':''}</div>`)).join('')}</div><div class="inline-grid grid-cols-3 gap-1.5"><div></div><button id="mz-u" class="w-11 h-11 rounded-lg bg-indigo-600 text-white font-bold">↑</button><div></div><button id="mz-l" class="w-11 h-11 rounded-lg bg-indigo-600 text-white font-bold">←</button><button id="mz-d" class="w-11 h-11 rounded-lg bg-indigo-600 text-white font-bold">↓</button><button id="mz-r" class="w-11 h-11 rounded-lg bg-indigo-600 text-white font-bold">→</button></div></div>`;
        container.querySelector('#mz-u').addEventListener('click', () => move(0, -1));
        container.querySelector('#mz-d').addEventListener('click', () => move(0, 1));
        container.querySelector('#mz-l').addEventListener('click', () => move(-1, 0));
        container.querySelector('#mz-r').addEventListener('click', () => move(1, 0));
      }
      return { start() { render(); }, pause() {}, resume() {}, destroy() { window.removeEventListener('keydown', keyHandler); } };
    },

    // 21. COMPETITIVE MEMORY (Speed Cards, Random Numbers, Binary Numbers, Memory Palace Challenge, PAO Challenge)
    competitive_memory(game, container, opts) {
      const mode = game.config.mode;
      const t0 = Date.now();

      if (mode === 'pao_challenge') {
        const table = [
          { code: '07', p: 'Chef', a: 'Juggling', o: 'Telescope' },
          { code: '23', p: 'Astronaut', a: 'Painting', o: 'Violin' },
          { code: '45', p: 'Detective', a: 'Surfing', o: 'Lantern' },
          { code: '81', p: 'Magician', a: 'Climbing', o: 'Compass' }
        ];
        const rounds = 4; let r = 0, score = 0;
        function nextPAO() {
          if (r >= rounds) return opts.onFinish({ accuracy: score / rounds, avgReactionMs: Math.round((Date.now() - t0) / rounds), details: `Decoded ${score}/${rounds} 6-digit PAO triplets.` });
          const p = pick(table), a = pick(table), o = pick(table);
          const expected = `${p.code}${a.code}${o.code}`;
          container.innerHTML = `
            <div class="max-w-lg mx-auto text-center space-y-4">
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs bg-slate-100 dark:bg-slate-800 p-2.5 rounded-xl">
                ${table.map(x=>`<div class="p-1.5 rounded bg-white dark:bg-slate-900"><strong>${x.code}</strong>: ${x.p} / ${x.a} / ${x.o}</div>`).join('')}
              </div>
              <div class="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800">
                <div class="text-xs uppercase font-bold text-indigo-500">Decode this PAO Scene (${r+1}/${rounds})</div>
                <div class="text-xl font-black mt-1">${p.p} · ${a.a} · ${o.o}</div>
              </div>
              <form id="pao-f" class="flex justify-center gap-2"><input id="pao-i" maxlength="6" placeholder="6 digits" class="w-36 px-3 py-2.5 rounded-xl border text-center font-mono text-xl bg-white dark:bg-slate-900"/><button class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Decode</button></form>
            </div>
          `;
          container.querySelector('#pao-i').focus();
          container.querySelector('#pao-f').addEventListener('submit', (e) => {
            e.preventDefault();
            if (container.querySelector('#pao-i').value.trim() === expected) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong();
            r++; nextPAO();
          });
        }
        return { start() { nextPAO(); }, pause() {}, resume() {}, destroy() {} };
      }

      if (mode === 'palace_challenge') {
        const loci = [
          { loc: 'Front Door', item: 'Golden Anchor' },
          { loc: 'Living Room Sofa', item: 'Glowing Prism' },
          { loc: 'Kitchen Counter', item: 'Silver Violin' },
          { loc: 'Staircase Landing', item: 'Red Compass' },
          { loc: 'Balcony Railing', item: 'Crystal Lantern' }
        ];
        container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold text-indigo-600">Walk through your 5-Station Palace & visualize each interaction:</div><div class="space-y-2 text-left">${loci.map((l,i)=>`<div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 flex justify-between"><span><strong>${i+1}. ${l.loc}</strong></span><span class="font-bold text-indigo-600 dark:text-indigo-400">${l.item}</span></div>`).join('')}</div><button id="pc-go" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Test Reverse & Random Recall</button></div>`;
        container.querySelector('#pc-go').addEventListener('click', () => {
          const order = shuffle(loci);
          let qi = 0, score = 0;
          const next = () => {
            if (qi >= order.length) return opts.onFinish({ accuracy: score / order.length, avgReactionMs: Math.round((Date.now() - t0) / order.length), details: `Recalled ${score}/${order.length} Memory Palace stations accurately.` });
            const cur = order[qi];
            const choices = shuffle(loci.map(x => x.item));
            container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Random Station Probe ${qi+1}/${order.length}</div><div class="text-2xl font-black text-indigo-600">🏛️ ${cur.loc}</div><div class="grid grid-cols-1 gap-2">${choices.map(c=>`<button data-c="${c}" class="pl-b p-3 rounded-xl bg-white dark:bg-slate-900 border font-semibold text-sm hover:border-indigo-500">${c}</button>`).join('')}</div></div>`;
            container.querySelectorAll('.pl-b').forEach(b => b.addEventListener('click', () => { if (b.dataset.c === cur.item) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong(); qi++; next(); }));
          };
          next();
        });
        return { start() {}, pause() {}, resume() {}, destroy() {} };
      }

      if (mode === 'speed_cards') {
        const suits = ['♠','♥','♦','♣'], ranks = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
        const deck = shuffle(suits.flatMap(s => ranks.map(r => `${r}${s}`))).slice(0, Math.min(10, 4 + Math.floor(opts.params.level / 2)));
        container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold text-indigo-600">Memorize this ${deck.length}-card sequence in exact order:</div><div class="flex flex-wrap justify-center gap-2">${deck.map((c,i)=>`<div class="w-14 h-20 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center font-black text-lg ${c.includes('♥')||c.includes('♦')?'text-rose-600':'text-slate-800 dark:text-slate-100'}"><span class="text-[10px] text-slate-400">#${i+1}</span>${c}</div>`).join('')}</div><button id="sc-go" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Begin Card Recall</button></div>`;
        container.querySelector('#sc-go').addEventListener('click', () => {
          const mixed = shuffle(deck); const chosen = [];
          container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold">Tap the cards in exact memorized order (1 → ${deck.length}):</div><div id="sc-ord" class="min-h-[32px] font-mono text-sm font-bold text-indigo-600"></div><div class="flex flex-wrap justify-center gap-2">${mixed.map(c=>`<button data-c="${c}" class="sc-cd w-14 h-20 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 font-black text-lg ${c.includes('♥')||c.includes('♦')?'text-rose-600':'text-slate-800 dark:text-slate-100'}">${c}</button>`).join('')}</div></div>`;
          container.querySelectorAll('.sc-cd').forEach(b => b.addEventListener('click', () => {
            const c = b.dataset.c; if (chosen.includes(c)) return;
            chosen.push(c); b.classList.add('opacity-40'); opts.audio.playTick();
            container.querySelector('#sc-ord').textContent = chosen.join('  ');
            if (chosen.length === deck.length) {
              let hits = 0; deck.forEach((v, i) => { if (chosen[i] === v) hits++; });
              opts.onFinish({ accuracy: hits / deck.length, avgReactionMs: Math.round((Date.now() - t0) / deck.length), maxSequenceLength: hits, details: `Speed Cards recall: ${hits}/${deck.length} exact positions.` });
            }
          }));
        });
        return { start() {}, pause() {}, resume() {}, destroy() {} };
      }

      // Random Numbers & Binary Numbers Matrix
      const isBin = mode === 'binary_numbers';
      const len = Math.min(24, (isBin ? 12 : 8) + opts.params.level * 2);
      const seq = Array.from({ length: len }, () => String(isBin ? randInt(0, 1) : randInt(0, 9))).join('');
      const formatted = seq.match(isBin ? /.{1,3}/g : /.{1,2}/g).join('  ');
      container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-sm font-semibold text-indigo-600">Memorize these ${len} ${isBin ? 'binary bits (grouped in 3s)' : 'random digits (grouped in pairs)'}:</div><div class="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 font-mono text-2xl font-black tracking-wider">${formatted}</div><button id="rb-go" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Start Recall</button></div>`;
      container.querySelector('#rb-go').addEventListener('click', () => {
        container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-sm font-semibold">Enter the exact ${len} ${isBin ? 'bits' : 'digits'}:</div><form id="rb-f" class="space-y-3"><input id="rb-i" class="w-full px-4 py-3 rounded-xl border font-mono text-xl text-center tracking-widest bg-white dark:bg-slate-900" placeholder="${isBin ? '010110...' : '4289...'}"/><button class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Verify</button></form></div>`;
        container.querySelector('#rb-i').focus();
        container.querySelector('#rb-f').addEventListener('submit', (e) => {
          e.preventDefault();
          const ans = container.querySelector('#rb-i').value.replace(/\s+/g, '');
          let hits = 0; for (let i = 0; i < seq.length; i++) if (ans[i] === seq[i]) hits++;
          opts.onFinish({ accuracy: hits / seq.length, avgReactionMs: Math.round((Date.now() - t0) / len), maxSequenceLength: hits, details: `Recalled ${hits}/${seq.length} ${isBin ? 'bits' : 'digits'} accurately.` });
        });
      });
      return { start() {}, pause() {}, resume() {}, destroy() {} };
    },

    // 22. CREATIVITY & LANGUAGE (All 10 games: Alternative Uses, Word Assoc, Divergent, RAT, Story Build, Verbal Fluency, Category Fluency, Analogy, Vocab Connections, Creative Problem-Solving)
    creativity_language(game, container, opts) {
      const mode = game.config.mode;
      const t0 = Date.now();

      // Convergent choice/answer games: RAT, Analogy, Vocab Connections, Creative Problem-Solving
      if (['rat', 'analogy', 'vocab_connect', 'creative_ps'].includes(mode)) {
        const banks = {
          rat: [
            { q: 'Cottage  /  Swiss  /  Cake', a: 'cheese', hint: 'A common dairy food' },
            { q: 'Cream  /  Skate  /  Water', a: 'ice', hint: 'Frozen water' },
            { q: 'Loser  /  Throat  /  Spot', a: 'sore', hint: 'Painful or tender' },
            { q: 'Night  /  Wrist  /  Stop', a: 'watch', hint: 'Timepiece or verb' }
          ],
          analogy: [
            { q: 'Telescope : Stars  ::  Microscope : ?', opts: ['Cells', 'Planets', 'Lenses', 'Glass'], a: 'Cells' },
            { q: 'Architect : Blueprint  ::  Composer : ?', opts: ['Score', 'Stage', 'Violin', 'Audience'], a: 'Score' },
            { q: 'Drought : Rain  ::  Famine : ?', opts: ['Food', 'Desert', 'Heat', 'River'], a: 'Food' },
            { q: 'Compass : Direction  ::  Thermometer : ?', opts: ['Temperature', 'Weather', 'Mercury', 'North'], a: 'Temperature' }
          ],
          vocab_connect: [
            { q: 'Which word is the closest synonym to "Ephemeral"?', opts: ['Fleeting', 'Eternal', 'Rigid', 'Obvious'], a: 'Fleeting' },
            { q: 'Which word is the direct antonym of "Verbose"?', opts: ['Concise', 'Loud', 'Detailed', 'Poetic'], a: 'Concise' },
            { q: 'Which word bridges "Chronology" and "Synchronize"?', opts: ['Time (Greek chronos)', 'Sound', 'Motion', 'Light'], a: 'Time (Greek chronos)' }
          ],
          creative_ps: [
            { q: 'Two cyclists are 20 km apart riding toward each other at 10 km/h each. A bee flies between them at 25 km/h until they meet. How far does the bee fly?', opts: ['25 km (they meet in 1 hour)', '50 km', '12.5 km', 'Infinite distance'], a: '25 km (they meet in 1 hour)' },
            { q: 'You have a 3-liter jug and a 5-liter jug with unlimited water. How do you measure exactly 4 liters?', opts: ['Fill 5L → pour into 3L (2L left) → empty 3L → pour 2L in → fill 5L → top off 3L (1L) leaving 4L', 'Guess half of 5L plus half of 3L', 'Fill 3L twice', 'It is impossible'], a: 'Fill 5L → pour into 3L (2L left) → empty 3L → pour 2L in → fill 5L → top off 3L (1L) leaving 4L' },
            { q: 'A candle, thumbtacks, and a box of matches are on a table. How do you mount the candle to a corkboard wall without wax dripping on the floor?', opts: ['Empty the matchbox, tack the box to the wall as a shelf, and place the candle inside it', 'Melt the entire candle onto the wall', 'Balance the candle on a single tack', 'Hold it by hand'], a: 'Empty the matchbox, tack the box to the wall as a shelf, and place the candle inside it' }
          ]
        };
        const items = banks[mode];
        let i = 0, score = 0;
        function next() {
          if (i >= items.length) return opts.onFinish({ accuracy: score / items.length, avgReactionMs: Math.round((Date.now() - t0) / items.length), details: `Solved ${score}/${items.length} linguistic/insight challenges.` });
          const cur = items[i];
          if (mode === 'rat') {
            container.innerHTML = `<div class="max-w-md mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Remote Associates ${i+1}/${items.length} • Find ONE linking word</div><div class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800 text-2xl font-black text-indigo-600">${cur.q}</div><div class="text-xs text-slate-400">Hint: ${cur.hint}</div><form id="rat-f" class="flex justify-center gap-2"><input id="rat-i" class="px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-900 font-bold text-center" placeholder="Linking word..."/><button class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold">Check</button></form></div>`;
            container.querySelector('#rat-i').focus();
            container.querySelector('#rat-f').addEventListener('submit', (e) => {
              e.preventDefault();
              if (container.querySelector('#rat-i').value.trim().toLowerCase() === cur.a) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong();
              i++; next();
            });
          } else {
            container.innerHTML = `<div class="max-w-lg mx-auto text-center space-y-4"><div class="text-xs text-slate-500">Challenge ${i+1}/${items.length}</div><div class="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-base font-bold">${cur.q}</div><div class="grid grid-cols-1 gap-2">${shuffle(cur.opts).map(o=>`<button data-o="${o}" class="cl-b p-3 rounded-xl bg-white dark:bg-slate-900 border hover:border-indigo-500 font-semibold text-sm text-left">${o}</button>`).join('')}</div></div>`;
            container.querySelectorAll('.cl-b').forEach(b => b.addEventListener('click', () => { if (b.dataset.o === cur.a) { score++; opts.audio.playCorrect(); } else opts.audio.playWrong(); i++; next(); }));
          }
        }
        return { start() { next(); }, pause() {}, resume() {}, destroy() {} };
      }

      // Open-ended timed Fluency & Divergent Ideation (Alt Uses, Word Assoc, Divergent, Story Build, Verbal Fluency, Category Fluency)
      const prompts = {
        alt_uses: { title: `Alternative Uses for a "${pick(['Paperclip','Brick','Wooden Spoon','Cardboard Box'])}"`, guide: 'Enter as many distinct, creative uses as you can (one per line or press Add).' },
        word_assoc: { title: `Word Association Chain starting from "${pick(['OCEAN','CLOCK','FOREST','SPARK'])}"`, guide: 'Enter rapid associative words where each links naturally to the previous one.' },
        divergent: { title: `What if ${pick(['gravity vanished for 5 minutes every Tuesday','humans could photosynthesize sunlight','trees could whisper historical events'])}?`, guide: 'Brainstorm distinct consequences across science, daily life, and society.' },
        story_build: { title: 'Weave these 4 words into a vivid micro-story: COMPASS, LANTERN, GLACIER, VIOLIN', guide: 'Write a short creative story using all 4 required words.' },
        verbal_fluency: { title: `Phonemic Fluency: List unique words starting with the letter "${pick(['F','A','S','M'])}"`, guide: 'Enter as many unique valid words starting with that letter as you can!' },
        category_fluency: { title: `Category Fluency: List unique "${pick(['Animals','Countries','Musical Instruments','Kitchen Tools'])}"`, guide: 'Enter as many unique items in this category as you can!' }
      };
      const pr = prompts[mode] || prompts.alt_uses;
      const targetLetter = pr.title.match(/"([A-Z])"/)?.[1]?.toLowerCase() || null;

      container.innerHTML = `
        <div class="max-w-lg mx-auto text-center space-y-4">
          <div class="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800">
            <div class="text-lg font-black text-indigo-700 dark:text-indigo-300">${pr.title}</div>
            <div class="text-xs text-slate-600 dark:text-slate-400 mt-1">${pr.guide}</div>
          </div>
          <textarea id="cr-in" rows="5" class="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm" placeholder="Type your ideas (separated by new lines or commas)..."></textarea>
          <button id="cr-sub" class="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">Score Fluency & Originality</button>
        </div>
      `;
      container.querySelector('#cr-in').focus();
      container.querySelector('#cr-sub').addEventListener('click', () => {
        const raw = container.querySelector('#cr-in').value.trim();
        if (mode === 'story_build') {
          const req = ['compass','lantern','glacier','violin'];
          const used = req.filter(w => raw.toLowerCase().includes(w)).length;
          const wordCount = raw.split(/\s+/).filter(Boolean).length;
          const acc = Math.min(1, (used / 4) * 0.75 + Math.min(1, wordCount / 25) * 0.25);
          opts.onFinish({ accuracy: acc, avgReactionMs: Date.now() - t0, details: `Included ${used}/4 required words across ${wordCount} words.` });
        } else {
          const items = [...new Set(raw.split(/[\n,]+/).map(s => s.trim()).filter(s => s.length >= 2))];
          const valid = targetLetter ? items.filter(w => w.toLowerCase().startsWith(targetLetter)) : items;
          const targetGoal = 8;
          const acc = Math.min(1, valid.length / targetGoal);
          opts.onFinish({ accuracy: acc, avgReactionMs: Math.round((Date.now() - t0) / Math.max(1, valid.length)), maxSequenceLength: valid.length, details: `Generated ${valid.length} unique valid responses!` });
        }
      });
      return { start() {}, pause() {}, resume() {}, destroy() {} };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = { ENGINES_PART2, generateSudoku4x4, computeRuns };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.ENGINES = Object.assign(window.AirBrain.ENGINES || {}, ENGINES_PART2); }
})();
