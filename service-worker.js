/* network first, so updates show up; cache is the offline fallback */
const CACHE="mhp-cache-v15";
const ASSETS=["./","index.html","styles.css","app.js","data.js","levels.js","fx.js","brain.js","grow.js","auth.js","firebase-config.js","privacy-policy.html","videos.js","video.js","workshop.js","workshop-pack.pdf","discussion-guide.pdf","logo.png","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("mhp-")&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));
});
