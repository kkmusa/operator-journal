const name='journal-pages-v1'
const files=['./','./index.html','./app.js','./style.css','./icon.png','./field.svg','./manifest.json']
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(files.some(f=>new URL(f,self.registration.scope).href===e.request.url))
 e.respondWith(fetch(e.request).catch(()=>caches.open(name).then(c=>c.match(e.request))))
}
