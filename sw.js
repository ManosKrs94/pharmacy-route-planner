/* Pharmacy Route Planner service worker — offline app shell */
var CACHE='pharmacy-routes-v21';
var ASSETS=['./','./index.html','./manifest.webmanifest',
  './icons/icon-192.png','./icons/icon-512.png',
  './icons/icon-maskable-192.png','./icons/icon-maskable-512.png','./icons/icon-180.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==CACHE)return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return; /* let fonts / Google Maps go to network */
  e.respondWith(
    caches.match(req).then(function(cached){
      var net=fetch(req).then(function(res){
        if(res&&res.status===200){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);}).catch(function(){});}
        return res;
      }).catch(function(){return cached||caches.match('./index.html');});
      return cached||net;
    })
  );
});
