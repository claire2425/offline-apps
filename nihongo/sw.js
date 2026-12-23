// Cache-first: everything is stored on the first visit. Change VERSION whenever a file changes.
const VERSION='nihongo-cd94f4902d';
const FILES=["./", "app.css", "app.js", "data/dialog.json", "data/exam.json", "data/grammar.json", "data/kana.json", "data/keigo.json", "data/listening.json", "data/names.json", "data/reading.json", "data/romaji.json", "data/sort.json", "data/star.json", "data/strokes.json", "data/travel.json", "data/units.json", "data/vocab.json", "data/voice.json", "icon-180.png", "icon-192.png", "icon-512.png", "img/bun-bad.webp", "img/bun-joy.webp", "img/bun-ok.webp", "img/hero-d.webp", "img/hero.webp", "img/train.webp", "index.html", "manifest.webmanifest", "pwa.js"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => Promise.all(FILES.map(async f => {
    // ?v= makes sure a file from the previous version is never picked up from a server cache
    const r = await fetch(f + '?v=' + VERSION, { cache: 'reload' });
    if (!r.ok) throw new Error(f);
    await c.put(f, r);
  }))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nihongo-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c =>
    (await c.match(r, { ignoreSearch: true })) || (r.mode === 'navigate' && await c.match('./')) || fetch(r)));
});
// Daily reminder
self.addEventListener('push', e => {
  let n = {};
  try { n = e.data.json().notification || {}; } catch (x) { /* show the default text */ }
  e.waitUntil(self.registration.showNotification(n.title || '今天也坐一站吧', { body: n.body || '點開打卡，學幾個新單字。', icon: 'icon-192.png', lang: 'zh-TW', tag: 'daily' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    return c ? c.focus() : self.clients.openWindow('./');
  }));
});
