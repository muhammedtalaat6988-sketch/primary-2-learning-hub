const CACHE_NAME="accounting-academy-v2";
const SHELL=["./","./index.html","./manifest.json","./icon.svg"];
const PREFIX="accounting-academy-";
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin){
    if(url.hostname==="cdn.jsdelivr.net"){
      event.respondWith(caches.open(CACHE_NAME+"-cdn").then(async cache=>{
        const cached=await cache.match(req);
        const fresh=fetch(req).then(response=>{if(response&&response.ok)cache.put(req,response.clone());return response;}).catch(()=>cached);
        return cached||fresh;
      }));
    }
    return;
  }
  if(req.mode==="navigate"){
    event.respondWith(fetch(req).then(response=>{
      if(response&&response.ok)caches.open(CACHE_NAME).then(cache=>cache.put("./index.html",response.clone()));
      return response;
    }).catch(()=>caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{
    if(response&&response.ok)caches.open(CACHE_NAME).then(cache=>cache.put(req,response.clone()));
    return response;
  })));
});