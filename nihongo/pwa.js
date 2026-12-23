// Offline support. A new version is fetched in the background and shown as soon as it is ready.
const BUILD = '2026/12/23 12:28';
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker, had = !!sw.controller;
  let reg = null, last = 0, touched = false, asked = false, ready = false;
  const say = (t, ms = 4000) => {
    const e = document.getElementById('toast');
    e.textContent = t; e.classList.add('on');
    clearTimeout(say.t); say.t = setTimeout(() => e.classList.remove('on'), ms);
  };
  const swap = () => {
    try {
      if (Date.now() - (+sessionStorage.getItem('nihongo-swap') || 0) < 15000) return offer();
      sessionStorage.setItem('nihongo-swap', Date.now());
    } catch (e) { /* storage may be blocked */ }
    location.reload();
  };
  // Never interrupt a lesson: reload by itself only before the first tap, otherwise offer a button.
  const busy = () => document.body.classList.contains('full') || (!document.getElementById('sheet').hidden && !document.querySelector('#sheet .chk')) || document.getElementById('show');
  const offer = () => {
    if (document.getElementById('newv')) return;
    const b = document.createElement('button');
    b.id = 'newv'; b.className = 'newv'; b.textContent = '新版已下載好，點這裡更新';
    b.onclick = () => location.reload();
    document.body.append(b);
  };
  const check = async () => {
    if (!reg) return null;
    last = Date.now();
    await reg.update();
    return reg.installing || reg.waiting;
  };
  window.pwa = {
    ver: BUILD,
    async update() {
      if (ready) return location.reload();
      if (!navigator.onLine) return say('現在沒有網路，連上之後再試一次');
      say('正在檢查更新', 15000);
      try {
        asked = true;
        if (!await check()) { asked = false; say('已經是最新版'); } else say('有新版，正在下載', 60000);
      } catch (e) { asked = false; say('連不上網路，請再試一次'); }
    }
  };
  // Daily reminder. The server only keeps the push address, the hour, the time zone and the level.
  const PUSH = { url: 'https://nihongo-reminder.scanoo.workers.dev' };
  const K = 'nihongo-push', mem = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } };
  const keep = o => { try { localStorage.setItem(K, JSON.stringify({ ...mem(), ...o })); } catch (e) { /* storage may be blocked */ } };
  const post = (path, b) => fetch(PUSH.url + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(15000) });
  const level = () => { try { const l = JSON.parse(localStorage.getItem('nihongo-train-v1')).line; return /^N[1-5]$/.test(l) ? l : l === 'K' ? 'N4' : 'N5'; } catch (e) { return 'N5'; } };
  const pack = (s, h) => { const j = s.toJSON(); return { e: s.endpoint, p: j.keys.p256dh, a: j.keys.auth, h, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, lv: level() }; };
  const ios = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let key = '';
  const getKey = async () => key ||= (await (await fetch(PUSH.url + '/key', { signal: AbortSignal.timeout(15000) })).json()).key;
  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  // Reuses the current subscription, unless it was made with another server key.
  const subscribe = async () => {
    const m = (await sw.ready).pushManager, k = await getKey(), s = await m.getSubscription(), o = s && s.options && s.options.applicationServerKey;
    if (s && (!o || b64(o) === k)) return s;
    if (s) await s.unsubscribe();
    return m.subscribe({ userVisibleOnly: true, applicationServerKey: k });
  };
  const push = {
    hour: () => mem().h ?? 9,
    async state() {
      getKey().catch(() => {}); // ready before the switch is tapped
      if (!('PushManager' in window) || !('Notification' in window)) return ios() && !navigator.standalone ? 'home' : 'none';
      if (Notification.permission === 'denied') return 'deny';
      return Notification.permission === 'granted' && mem().on && await (await sw.ready).pushManager.getSubscription() ? 'on' : 'off';
    },
    async on(h) {
      try {
        if (await Notification.requestPermission() !== 'granted') return 'deny';
        const b = pack(await subscribe(), h), r = await post('/on', b);
        if (!r.ok) return r.status === 409 ? 'full' : 'fail';
        keep({ on: 1, h, sent: JSON.stringify(b) });
        return 'ok';
      } catch (e) { return 'fail'; }
    },
    async off() {
      try {
        const s = await (await sw.ready).pushManager.getSubscription();
        if (s) { const r = await post('/off', { e: s.endpoint }); if (!r.ok) return 'fail'; await s.unsubscribe(); }
        keep({ on: 0, sent: '' });
        return 'ok';
      } catch (e) { return 'fail'; }
    },
    async test() {
      try { return (await post('/test', pack(await (await sw.ready).pushManager.getSubscription(), push.hour()))).ok ? 'ok' : 'fail'; } catch (e) { return 'fail'; }
    },
    // Travelling to another time zone, moving on to another level or getting a new push address all update the server.
    async sync() {
      if (!mem().on || !navigator.onLine || !('PushManager' in window) || Notification.permission !== 'granted') return;
      const b = pack(await subscribe(), push.hour()), t = JSON.stringify(b);
      if (t !== mem().sent && (await post('/on', b)).ok) keep({ sent: t });
    }
  };
  if (PUSH.url) window.pwa.push = push;
  for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { touched = true; }, { capture: true, passive: true });
  sw.addEventListener('controllerchange', () => {
    if (!had) return;
    ready = true;
    if (asked || (!touched && !busy())) swap(); else offer();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - last > 60000) { touched = false; check().catch(() => {}); if (PUSH.url) push.sync().catch(() => {}); }
  });
  addEventListener('load', async () => {
    try {
      reg = await sw.register('sw.js', { updateViaCache: 'none' });
      check().catch(() => {});
      await sw.ready;
      if (PUSH.url) push.sync().catch(() => {});
      if (localStorage.getItem('nihongo-offline-ready')) return;
      localStorage.setItem('nihongo-offline-ready', '1');
      say('已下載完成，之後沒有網路也能用');
    } catch (e) { /* the app still works online */ }
  });
}
