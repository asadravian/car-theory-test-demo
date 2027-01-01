// Offline support. Site files: network first, so updates arrive. Fonts: saved copy first.
const CACHE = 'theory-test-v1';
const FILES = ['./', 'q.js', 'learn.js', 'hazard.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Other projects share this github.io address, so delete only this site's old caches.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('theory-test-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!font && u.origin !== location.origin) return;
  const save = res => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); } return res; };
  const saved = () => caches.open(CACHE).then(c => c.match(r, { ignoreSearch: !font }).then(m => m || (r.mode === 'navigate' ? c.match('./') : undefined)));
  e.respondWith(font ? saved().then(m => m || fetch(r).then(save)) : fetch(r).then(save).catch(() => saved().then(m => m || Response.error())));
});
