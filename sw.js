const key='revontulet-05-'+self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','index.html','cards.json','192.png','512.png','app.webmanifest'])))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(key).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}