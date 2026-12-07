const CACHE = 'polar-drift-artic-__VERSION__';
const PREFIX = 'polar-drift-artic-';
const FILES = __PRECACHE__;
const root = new URL('./', self.location.href).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(path => new URL(path,root).href))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(root)) return;
  if(request.mode==='navigate'){
    event.respondWith((async()=>{
      try {const response=await fetch(request);if(response.ok)return response;throw Error('Navigation unavailable');}
      catch {return caches.match(root,{cacheName:CACHE});}
    })());
  } else if(FILES.some(file=>new URL(file,root).href===url.href)) {
    event.respondWith((async()=>{
      // An in-flight old worker must not recreate its cache after activation cleanup.
      return (await caches.match(request,{cacheName:CACHE}))||fetch(request);
    })());
  }
});
