const CACHE_NAME = 'p2-learning-hub-v39';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './adventure-ui.css?v=3',
  './manifest.json',
  './sw.js',
  './questions.js',
  './question-generator.js',
  './curriculum-generator.js',
  './bank-version.json',
  './question-pack.json',
  './enhancements.js',
  './learning-plus.js',
  './visual-math.js',
  './packs/discover.json',
  './packs/islamic.json',
  './packs/english.json',
  './packs/math.json',
  './packs/arabic.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('p2-learning-hub-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isQuestionUpdateFile =
    url.pathname.endsWith('/bank-version.json') ||
    url.pathname.endsWith('/question-pack.json');

  if (isQuestionUpdateFile) {
    const cacheKey = new Request(url.origin + url.pathname);
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cached = await caches.match(cacheKey);
          return cached || new Response('{}', {
            status: 503,
            headers: { 'Content-Type': 'application/json' }
          });
        })
    );
    return;
  }

  // Always check the network first for the app shell so a cached old hint cannot linger.
  const isAppShell = event.request.mode === 'navigate' ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/');
  if (isAppShell) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return networkResponse;
        })
        .catch(async () => {
          return (await caches.match(event.request)) ||
            (await caches.match('./index.html')) ||
            new Response('App is offline', { status: 503 });
        })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const networkUpdate = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          caches.open(CACHE_NAME).then((cache) =>
            cache.put(event.request, networkResponse.clone())
          );
        }
        return networkResponse;
      });

      if (cachedResponse) {
        event.waitUntil(networkUpdate.catch(() => {}));
        return cachedResponse;
      }

      return networkUpdate.catch(() => caches.match('./index.html'));
    })
  );
});
