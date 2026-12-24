// Everything is stored on the first visit and served from the phone afterwards. VERSION changes whenever the book does.
const VERSION='stories-e1adb5f251';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "book.enc"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>Promise.all(FILES.map(async f=>{
  const r=await fetch(f+(f==='./'?'':'?v='+VERSION),{cache:'reload'});
  if(!r.ok)throw new Error(f);
  await c.put(f,r);
}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('stories-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('./'))||fetch(r)));
});
