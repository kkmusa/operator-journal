const cacheName='operator-shell-2'
const files=['/','/app.js','/style.css','/icon.png','/field.svg','/manifest.json']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!='GET'||u.origin!==location.origin||!files.includes(u.pathname))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{const r=await fetch(e.request);if(r.ok&&r.type=='basic'&&!r.redirected)await cache.put(u.pathname,r.clone());return r}
  catch{return cache.match(u.pathname)}
 })())
})
