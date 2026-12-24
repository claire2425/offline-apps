// Cache-first: everything is stored on the first visit. Change VERSION whenever a file changes.
const VERSION='nihongo-7e964b163f';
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
  e.waitUntil(Promise.all([self.registration.showNotification(n.title || '今天也坐一站吧', { body: n.body || '點開打卡，學幾個新單字。', icon: 'icon-192.png', lang: 'zh-TW', tag: 'daily' }), retime()]));
});
// After travelling, the phone's time zone no longer matches the one the server keeps. Each reminder checks, so the next one comes at the chosen hour in local time even if the app was never opened.
const retime = async () => {
  try {
    const c = await caches.open('reminder-state'), r = await c.match('state');
    if (!r) return;
    const st = await r.json(), tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!tz || !st.b || st.b.tz === tz) return;
    const s = await self.registration.pushManager.getSubscription();
    if (!s || s.endpoint !== st.b.e) return;
    const b = { ...st.b, tz }, q = await fetch(st.url + '/on', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
    if (q.ok) await c.put('state', new Response(JSON.stringify({ url: st.url, b })));
  } catch (x) { /* the app fixes it the next time it is opened */ }
};
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    return c ? c.focus() : self.clients.openWindow('./');
  }));
});
