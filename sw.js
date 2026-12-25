// Keeps the map on the phone, so it opens with a weak signal. Account and payment calls are never stored.
const C = 'dz-1cd86368dd24', BIG = /\/(dem|data|lib|font)\//;
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const net = async () => { const r = await fetch(e.request), c = r.ok && r.clone(); if (c) e.waitUntil(caches.open(C).then(x => x.put(u.pathname, c)).catch(() => {})); return r; };
  const old = () => caches.open(C).then(c => c.match(u.pathname));
  e.respondWith(BIG.test(u.pathname) ? old().then(r => r || net()) : net().catch(() => old().then(r => r || Response.error())));
});
