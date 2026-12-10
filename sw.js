const CACHE_NAME = 'afinador-v1';
const urlsToCache = [
  '/afinador-guitarra/',
  '/afinador-guitarra/index.html',
  '/afinador-guitarra/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
