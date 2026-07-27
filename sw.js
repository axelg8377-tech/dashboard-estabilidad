/* Service worker — cache del app shell para que funcione offline.
   Subí el número de CACHE cada vez que cambies algún archivo para forzar la actualización. */
const CACHE = "estabilidad-v11";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).catch(function(){}));
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys()
      .then(function(keys){ return Promise.all(keys.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); })); })
      .then(function(){ return self.clients.claim(); })
  );
});

/* Qué NO se guarda nunca en el cache:
   - otro origen (no es nuestro app shell),
   - el propio sw.js (cachearlo puede tapar futuras actualizaciones),
   - cualquier URL con query: la verificación de versión usa ?_v=<timestamp>,
     y guardarlas hacía crecer el cache sin techo, una entrada por chequeo. */
function cacheable(url){
  if(url.origin !== self.location.origin) return false;
  if(url.search) return false;
  if(url.pathname.indexOf("sw.js") >= 0) return false;
  return true;
}

self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;
  var url = new URL(req.url);

  /* El documento va primero a la red: si hay versión nueva publicada, la ves al
     recargar sin depender de que el cache se haya invalidado. Si no hay red,
     cae al cache y la app abre igual. El resto del shell sigue siendo cache-first,
     que es lo que la hace instantánea. */
  if(req.mode === "navigate"){
    e.respondWith(
      fetch(req).then(function(res){
        if(cacheable(url)){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
        }
        return res;
      }).catch(function(){
        return caches.match(req).then(function(hit){ return hit || caches.match("./index.html"); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        if(cacheable(url)){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
        }
        return res;
      }).catch(function(){
        // sin red y sin cache: devolvé la app igual
        return caches.match("./index.html");
      });
    })
  );
});
