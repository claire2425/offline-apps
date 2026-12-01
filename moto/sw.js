const C="moto-v4";const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "questions.json", "sit.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("moto")&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){const cached=()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==="navigate"?caches.match("./index.html"):null)).then(h=>h||fetch(r).then(n=>{const cp=n.clone();if(n.ok)caches.open(C).then(c=>c.put(r,cp));return n}));
  if(r.mode==="navigate"||/index\.html$/.test(u.pathname)){e.respondWith(new Promise(res=>{let done=false;const t=setTimeout(()=>{if(!done){done=true;res(cached())}},3500);fetch(r,{cache:"no-store"}).then(n=>{if(done)return;done=true;clearTimeout(t);if(n.ok){const cp=n.clone();caches.open(C).then(c=>{c.put("./index.html",cp.clone());c.put(r,cp)})}res(n.ok?n:cached())}).catch(()=>{if(!done){done=true;clearTimeout(t);res(cached())}})}));return}
  e.respondWith(cached());return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(C).then(c=>c.match(r).then(h=>{const f=fetch(r).then(n=>{c.put(r,n.clone());return n}).catch(()=>h);return h||f})))}
});