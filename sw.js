const C='dk-v8',A=['index.html','seller.html','manifest-seller.json','stock.html','manifest-stock.json','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(a=>c.add(a).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!(r.url.startsWith(location.origin)||/fonts\.(googleapis|gstatic)|gstatic\.com\/firebasejs|cdnjs\.cloudflare\.com/.test(r.url)))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
