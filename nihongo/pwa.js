// Offline support: cache every file on the first visit, then say so once.
if ('serviceWorker' in navigator) {
  addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('sw.js');
      reg.update().catch(() => {});
      await navigator.serviceWorker.ready;
      if (localStorage.getItem('nihongo-offline-ready')) return;
      localStorage.setItem('nihongo-offline-ready', '1');
      const t = document.getElementById('toast');
      t.textContent = '已下載完成，之後沒有網路也能用';
      t.classList.add('on');
      setTimeout(() => t.classList.remove('on'), 4000);
    } catch (e) { /* the app still works online */ }
  });
}
