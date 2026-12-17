const CACHE_NAME = 'airgames-pwa-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/airgames.svg',
  './assets/portal.css',
  './assets/player.css',
  './assets/portal.js',
  './play/marble-vault.html',
  './play/marble-vault-game.html',
  './assets/art/marble-vault.svg',
  './play/orbit-spike.html',
  './play/orbit-spike-game.html',
  './assets/art/orbit-spike.svg',
  './play/pillar-flight.html',
  './play/pillar-flight-game.html',
  './assets/art/pillar-flight.svg',
  './play/glass-rush.html',
  './play/glass-rush-game.html',
  './assets/art/glass-rush.svg',
  './play/chromatic-flow.html',
  './play/chromatic-flow-game.html',
  './assets/art/chromatic-flow.svg',
  './play/blockade-arena.html',
  './play/blockade-arena-game.html',
  './assets/art/blockade-arena.svg',
  './assets/art/bloxorz.svg',
  './assets/art/screw-master-3d.svg',
  './assets/art/grandmaster-chess.svg',
  './assets/art/barricade-race.svg',
  './assets/art/dont-press.svg',
  './assets/art/royal-carrom.svg',
  './cognitive.html',
  './play/bloxorz.html',
  './play/bloxorz-game.html',
  './play/screw-master-3d.html',
  './play/screw-master-3d-game.html',
  './play/barricade-race.html',
  './play/barricade-race-game.html',
  './play/grandmaster-chess.html',
  './play/grandmaster-chess-game.html',
  './play/dont-press.html',
  './play/dont-press-game.html',
  './play/royal-carrom.html',
  './play/royal-carrom-game.html',
  './src/core/audio.js',
  './src/core/adaptive.js',
  './src/core/fsrs.js',
  './src/core/storage.js',
  './src/data/researchData.js',
  './src/data/academyData.js',
  './src/data/studyAndProgrammesData.js',
  './src/data/gamesCatalog.js',
  './src/engines/gameEnginesPart1.js',
  './src/engines/gameEnginesPart2.js',
  './src/ui/appViews.js',
  './src/ui/appMain.js'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => /^(airgames|airbrain)-pwa-/.test(k) && k !== CACHE_NAME).map((k) => caches.delete(k)))));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || Response.error())));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
