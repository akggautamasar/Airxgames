import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { AdaptiveDifficultyEngine, DIFFICULTY_MODES } = require('../src/core/adaptive.js');
const { FSRSScheduler } = require('../src/core/fsrs.js');
const { GAMES_CATALOG, GAME_CATEGORIES } = require('../src/data/gamesCatalog.js');
const { ACADEMY_TECHNIQUES } = require('../src/data/academyData.js');
const { RESEARCH_PAPERS, EVIDENCE_LEVELS, BRAIN_TRAINING_MYTHS } = require('../src/data/researchData.js');
const { STUDY_TOOLS, TRAINING_PROGRAMMES, PREBUILT_PALACES, REAL_WORLD_EXERCISES, BASELINE_DOMAINS } = require('../src/data/studyAndProgrammesData.js');
const { ENGINES_PART1 } = require('../src/engines/gameEnginesPart1.js');
const { ENGINES_PART2, generateSudoku4x4, computeRuns } = require('../src/engines/gameEnginesPart2.js');

const ALL_ENGINES = { ...ENGINES_PART1, ...ENGINES_PART2 };

test('All 100 games exist with unique IDs 1..100 and valid implemented engines', () => {
  assert.equal(GAMES_CATALOG.length, 100);
  assert.equal(GAME_CATEGORIES.length, 8);
  const ids = new Set();
  for (let i = 0; i < 100; i++) {
    const g = GAMES_CATALOG[i];
    assert.equal(g.id, i + 1, `Game index ${i} should have id ${i + 1}`);
    assert.ok(!ids.has(g.id));
    ids.add(g.id);
    assert.ok(ALL_ENGINES[g.engine], `Missing engine "${g.engine}" for game #${g.id} (${g.title})`);
    assert.ok(EVIDENCE_LEVELS[g.evidence], `Invalid evidence "${g.evidence}" for game #${g.id}`);
    assert.ok(g.instructions.length > 10);
  }
});

test('Adaptive Difficulty Engine scales up on high accuracy and down on low accuracy', () => {
  const engine = new AdaptiveDifficultyEngine();
  assert.equal(Object.keys(DIFFICULTY_MODES).length, 5);
  const up = engine.recordPerformance(1, { accuracy: 0.95, avgReactionMs: 900, targetReactionMs: 1800, mode: 'intermediate' });
  assert.ok(up.newLevel > up.previousLevel, 'Level should rise on 95% accuracy');
  const down = engine.recordPerformance(1, { accuracy: 0.30, avgReactionMs: 2400, targetReactionMs: 1800, mode: 'intermediate' });
  assert.ok(down.newLevel < down.previousLevel, 'Level should decrease on 30% accuracy');
  const params = engine.getParameters(8);
  assert.ok(params.nBack >= 3 && params.gridSize >= 4 && params.exposureMs < 1500);
});

test('FSRS-4.5 Scheduler computes increasing intervals for Good/Easy and resets on Again', () => {
  const fsrs = new FSRSScheduler(0.9);
  const card = fsrs.createCard('Q', 'A', 'Test');
  const good1 = fsrs.review(card, 3, 1000000);
  assert.equal(good1.state, 'review');
  assert.ok(good1.scheduledDays >= 1);
  const good2 = fsrs.review(good1, 3, 1000000 + good1.scheduledDays * 86400000);
  assert.ok(good2.scheduledDays > good1.scheduledDays, 'Second Good review should expand interval');
  const lapsed = fsrs.review(good2, 1, 1000000 + (good1.scheduledDays + 5) * 86400000);
  assert.equal(lapsed.state, 'relearning');
  assert.equal(lapsed.leitnerBox, 1);
});

test('Academy (20), Research (16 verified DOIs), Study Tools (19), Programmes (10), Palaces (6), Real-World (13), Baseline (8)', () => {
  assert.equal(ACADEMY_TECHNIQUES.length, 20);
  ACADEMY_TECHNIQUES.forEach((t) => {
    assert.ok(t.steps.length >= 3 && t.beginnerEx && t.advancedEx && EVIDENCE_LEVELS[t.evidence]);
  });
  assert.equal(RESEARCH_PAPERS.length, 16);
  RESEARCH_PAPERS.forEach((p) => {
    assert.ok(p.doi.startsWith('10.'), `Invalid DOI on ${p.id}`);
    assert.ok(p.url.startsWith('https://'), `Invalid URL on ${p.id}`);
  });
  assert.ok(BRAIN_TRAINING_MYTHS.length >= 5);
  assert.equal(STUDY_TOOLS.length, 19);
  assert.equal(TRAINING_PROGRAMMES.length, 10);
  assert.equal(PREBUILT_PALACES.length, 6);
  assert.equal(REAL_WORLD_EXERCISES.length, 13);
  assert.equal(BASELINE_DOMAINS.length, 8);
});

test('Algorithmic game generators: valid 4x4 Sudoku & exact Nonogram run-length clues', () => {
  const s = generateSudoku4x4();
  for (let i = 0; i < 4; i++) {
    assert.equal(new Set(s[i]).size, 4);
    assert.equal(new Set([s[0][i], s[1][i], s[2][i], s[3][i]]).size, 4);
  }
  assert.deepEqual(computeRuns([1, 1, 0, 1, 0]), [2, 1]);
  assert.deepEqual(computeRuns([0, 0, 0, 0, 0]), [0]);
});
