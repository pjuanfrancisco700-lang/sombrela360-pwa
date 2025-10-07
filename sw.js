const CACHE = 'sombrela360-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/app-192.png',
  './icons/app-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE_ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).then(networkRes => {
      // Cache GET requests
      if (e.request.method === 'GET') {
        const copy = networkRes.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return networkRes;
    }).catch(() => caches.match('./index.html')))
  );
});
