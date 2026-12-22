// Offline support. A new version is fetched in the background and shown as soon as it is ready.
const BUILD = '2026/12/23 05:50';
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
  for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { touched = true; }, { capture: true, passive: true });
  sw.addEventListener('controllerchange', () => {
    if (!had) return;
    ready = true;
    if (asked || (!touched && !busy())) swap(); else offer();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - last > 60000) { touched = false; check().catch(() => {}); }
  });
  addEventListener('load', async () => {
    try {
      reg = await sw.register('sw.js', { updateViaCache: 'none' });
      check().catch(() => {});
      await sw.ready;
      if (localStorage.getItem('nihongo-offline-ready')) return;
      localStorage.setItem('nihongo-offline-ready', '1');
      say('已下載完成，之後沒有網路也能用');
    } catch (e) { /* the app still works online */ }
  });
}
