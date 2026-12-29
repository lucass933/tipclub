// Garde une copie de la page (jamais les données) pour l'ouvrir sans Internet.
const C='tipclub-8',F=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tipclub-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 const net=fetch(q).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(q.mode==='navigate'?'./':q,r.clone())}return r});
 const copy=()=>caches.match(q.mode==='navigate'?'./':q);
 const slow=new Promise(ok=>setTimeout(ok,3000)).then(copy).then(r=>r||net);
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(Promise.race([net,slow]).then(r=>r.ok?r:copy().then(c=>c||r)).catch(()=>copy().then(c=>c||Response.error())))});
