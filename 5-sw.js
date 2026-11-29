var C='airplan-v1',F=['./','./index.html','./leaflet.js','./leaflet.css','./manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){self.clients.claim()});
self.addEventListener('fetch',function(e){if(e.request.method!='GET')return;var u=new URL(e.request.url);if(u.origin!=location.origin)return;e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request)}))});