// Offline support. A new version is fetched in the background and shown as soon as it is ready.
const BUILD = '2026/12/24 09:41';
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
  const PUSH = { url: 'https://nihongo-reminder.scanoo.workers.dev', key: 'BMur87AUHlLzMaoF-DHz2qQ-SL5WFlKbkOXM6wd4gEUfqrLBC4NjW4TzQFUX579EAMtlr8DO-WjoF4v4tPYweSM' };
  const K = 'nihongo-push', mem = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } };
  const keep = o => { try { localStorage.setItem(K, JSON.stringify({ ...mem(), ...o })); } catch (e) { /* storage may be blocked */ } };
  const post = (path, b) => fetch(PUSH.url + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(30000) });
  const level = () => { try { const l = JSON.parse(localStorage.getItem('nihongo-train-v1')).line; return /^N[1-5]$/.test(l) ? l : l === 'K' ? 'N4' : 'N5'; } catch (e) { return 'N5'; } };
  // The service worker cannot read localStorage, so it gets its own copy: with it, it can move the reminder to a new time zone without the app being opened.
  const note = t => { if (!('caches' in window)) return; caches.open('reminder-state').then(c => t ? c.put('state', new Response(JSON.stringify({ url: PUSH.url, b: JSON.parse(t) }))) : c.delete('state')).catch(() => {}); };
  const pack = (s, h) => { const j = s.toJSON(); return { e: s.endpoint, p: j.keys.p256dh, a: j.keys.auth, h, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, lv: level() }; };
  const ios = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  // The key is part of the app and the registration is looked up in advance: on iPhone nothing may come between the tap and the request.
  const KEY = Uint8Array.from(atob(PUSH.key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), OPT = { userVisibleOnly: true, applicationServerKey: KEY };
  let swr = null;
  sw.ready.then(r => { swr = r; });
  const late = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(Object.assign(new Error(), { name: 'Timeout' })), ms))]);
  const subscribe = async () => {
    const m = (swr || await late(sw.ready, 10000)).pushManager;
    try { return await late(m.subscribe(OPT), 25000); } catch (e) {
      if (e.name !== 'InvalidStateError') throw e; // made with an older server key
      const s = await m.getSubscription();
      if (s) await s.unsubscribe();
      return late(m.subscribe(OPT), 25000);
    }
  };
  const push = {
    hour: () => mem().h ?? 9,
    pending: () => !!mem().on && !!mem().wait,
    // Kept on the phone at once; the server is told in the background, again and again if the network is busy.
    setHour(h) { keep({ h }); return push.sync(); },
    async state() {
      if (!('PushManager' in window) || !('Notification' in window)) return ios() && !navigator.standalone ? 'home' : 'none';
      if (Notification.permission === 'denied') return 'deny';
      return Notification.permission === 'granted' && mem().on && await (await sw.ready).pushManager.getSubscription() ? 'on' : 'off';
    },
    // Resolves to 'ok', 'deny', 'full' or 'phone' (the phone could not get a push address), with a detail in push.why
    async on() {
      push.why = '';
      try {
        if (Notification.permission !== 'granted' && await Notification.requestPermission() !== 'granted') return 'deny';
        await subscribe();
      } catch (e) { push.why = e.name || String(e); return e.name === 'NotAllowedError' ? 'deny' : 'phone'; }
      keep({ on: 1, sent: '', wait: 1 });
      const r = await Promise.race([push.sync(), new Promise(y => setTimeout(y, 3000))]); // the rest goes on in the background
      return r === 'full' ? 'full' : 'ok';
    },
    // Giving up the address stops the reminders by itself, so a slow network never keeps the switch on.
    async off() {
      keep({ on: 0, sent: '', wait: 0 });
      note('');
      clearTimeout(push.t);
      try {
        const s = await (await sw.ready).pushManager.getSubscription();
        if (s) { post('/off', { e: s.endpoint }).catch(() => {}); await s.unsubscribe(); }
      } catch (e) { /* the server drops addresses that no longer answer */ }
      return 'ok';
    },
    async test() {
      try { return (await post('/test', pack(await (await sw.ready).pushManager.getSubscription(), push.hour()))).ok ? 'ok' : 'fail'; } catch (e) { return 'fail'; }
    },
    // Travelling to another time zone, moving on to another level or getting a new push address all update the server.
    async sync(n = 0) {
      clearTimeout(push.t);
      if (!mem().on || !('PushManager' in window) || Notification.permission !== 'granted') return 'off';
      try {
        const cur = await (await sw.ready).pushManager.getSubscription(), k = cur && cur.options && cur.options.applicationServerKey;
        const same = cur && (!k || String(new Uint8Array(k)) === String(KEY));
        const t = JSON.stringify(pack(same ? cur : await subscribe(), push.hour()));
        if (t !== mem().sent) {
          keep({ wait: 1 });
          const r = await post('/on', JSON.parse(t));
          if (r.status === 409) { keep({ on: 0, wait: 0 }); return 'full'; }
          if (!r.ok) throw new Error(r.status);
          if (JSON.parse(t).h !== push.hour()) return push.sync(); // changed again meanwhile
          keep({ sent: t });
        }
        note(t);
        keep({ wait: 0 });
        if (push.onsync) push.onsync();
        return 'ok';
      } catch (e) {
        push.why = e.name === 'Error' ? e.message : e.name || String(e);
        push.t = setTimeout(() => push.sync(n + 1), [4, 10, 20, 40][n] * 1000 || 60000);
        return 'later';
      }
    }
  };
  if (PUSH.url) window.pwa.push = push;
  addEventListener('online', () => { if (PUSH.url) push.sync(); });
  for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { touched = true; }, { capture: true, passive: true });
  sw.addEventListener('controllerchange', () => {
    if (!had) return;
    ready = true;
    if (asked || (!touched && !busy())) swap(); else offer();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && PUSH.url && push.pending()) push.sync();
    if (document.visibilityState === 'visible' && Date.now() - last > 60000) { touched = false; check().catch(() => {}); if (PUSH.url) push.sync(); }
  });
  addEventListener('load', async () => {
    try {
      reg = await sw.register('sw.js', { updateViaCache: 'none' });
      check().catch(() => {});
      await sw.ready;
      if (PUSH.url) push.sync();
      if (localStorage.getItem('nihongo-offline-ready')) return;
      localStorage.setItem('nihongo-offline-ready', '1');
      say('已下載完成，之後沒有網路也能用');
    } catch (e) { /* the app still works online */ }
  });
}
