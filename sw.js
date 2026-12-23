/* Kavatza 48529796: works offline; always tries the newest version first */
const C='kavatza-48529796',A=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;e.respondWith(fetch(q).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(q,y))}return x}).catch(()=>caches.match(q).then(m=>m||caches.match('./index.html'))))});
