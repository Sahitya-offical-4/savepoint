const C='savepoint-v1',F=['./','index.html','css/app.css','js/data.js','js/core.js','js/i18n.js','js/ui.js','js/games.js','js/sheets.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&(new URL(e.request.url).origin===location.origin||/fonts|jsdelivr/.test(e.request.url))){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n}).catch(()=>r)))});
