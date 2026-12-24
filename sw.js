const C='lb-v7';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','privacy.html','icon.svg'])));});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  // game ki files: pehle internet, nahi to cache. AI files: pehle cache
  if(new URL(q.url).origin===location.origin)
    e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k));}return r;}).catch(()=>caches.match(q,{ignoreSearch:true})));
  else e.respondWith(caches.match(q.url).then(r=>r||fetch(q)));});
