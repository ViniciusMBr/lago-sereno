const A='caminho',C='app-'+A+'-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'])).then(()=>skipWaiting())));
// só mexe no que é deste jogo: os outros guardam as cópias deles no mesmo lugar
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('app-'+A+'-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// rede primeiro, para pegar atualizações; sem internet, usa a cópia guardada
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())))});
