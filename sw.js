const key='podpiski-3bfd2fff46';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","./index.html","./app.webmanifest","./apple-touch-icon-84f965a84b.png","./icon-192.png","./icon-512.png"])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('podpiski-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(hit=>hit||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))))
});