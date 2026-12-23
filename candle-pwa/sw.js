const C = 'candle-v72';
const F = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'assets/scenes/scene-1.png', 'assets/scenes/scene-2.png', 'assets/scenes/scene-3.png', 'assets/scenes/scene-4.png', 'assets/scenes/scene-4-lit.png', 'assets/scenes/scene-1-lit.png', 'assets/scenes/scene-2-lit.png', 'assets/scenes/scene-3-lit.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(F))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
