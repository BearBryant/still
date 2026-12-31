/* Still PWA service worker.
   Strategy: network-first for page loads (so updates arrive promptly and
   Bill is never trapped on a stale version), cache-first for the static
   assets, cache fallback everywhere so reading works fully offline after
   the first load. Bump CACHE_VERSION when assets change. */
const CACHE_VERSION = 'still-pwa-v11';
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './data/plan.json',
  './data/kjv-ot.json',
  './data/kjv-nt.json',
  './data/net-ot.json',
  './data/net-nt.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // e.g. optional API.Bible / NET notes: network only

  if (req.mode === 'navigate') {
    // Network-first: fresh copy when online, cached shell when offline.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Cache-first for data/manifest/icons, refreshed in the background.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});

// The page shows an "update ready" notice; Refresh posts SKIP_WAITING.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
