// A raiz deixou de ser um app: apaga a cópia antiga e sai de cena
self.addEventListener('install',()=>skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(Promise.all(['lago-1','bruma-1'].map(n=>caches.delete(n))).then(()=>registration.unregister()).then(()=>clients.matchAll({type:'window'})).then(w=>w.forEach(c=>c.navigate(c.url).catch(()=>{})))));
