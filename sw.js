// Сайт работает без интернета: открывается сохранённая копия, свежая загружается в фоне
const C='avto-taxi',F=['./','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  // фото поколений не меняются под тем же именем: из кэша, а в сеть только в первый раз
  if(/\/p\/[0-9a-f]+\.webp$/.test(u.pathname)){e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r.url);if(h)return h;const x=await fetch(r);if(x.ok)await c.put(r.url,x.clone());return x}));return}
  const key=r.mode==='navigate'?'./':r;
  const net=fetch(r).then(async x=>{if(x.ok){const y=x.clone(),c=await caches.open(C);await c.put(key,y)}return x});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(x=>x||net))});
