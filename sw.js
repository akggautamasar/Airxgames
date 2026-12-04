const CACHE_NAME = 'airbrain-pwa-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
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
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
