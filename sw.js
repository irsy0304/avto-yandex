// Сайт работает без интернета: открывается сохранённая копия, свежая загружается в фоне
const C='avto-taxi',F=['./','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r;
  const net=fetch(r).then(async x=>{if(x.ok){const y=x.clone(),c=await caches.open(C);await c.put(key,y)}return x});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(x=>x||net))});
