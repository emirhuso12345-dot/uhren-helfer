const CACHE_NAME = 'schatzjaeger-uhren-v14';
const ASSETS = [
  './',
  './index.html',
  './app.css',
  './data.js',
  './app.js',
  './i18n_voice.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './logo-round.png',
  './photo_mechanism.jpg',
  './photo_flohmarkt_check.jpg',
  './photo_vintage_collection.jpg',
  './photo_pocket_watch.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Never cache external analytics or weather/translation APIs
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
