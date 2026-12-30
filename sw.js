/* keeps the whole game on the device, so it opens without a connection.
   Change V whenever you upload new files. */
const V='lanka-7',F=["./", "index.html", "style.css", "manifest.webmanifest", "js/art.js", "js/audio.js", "js/game.js", "js/levels.js", "js/mini.js", "js/cast.js", "js/album.js", "js/main.js", "js/render.js", "js/text.js", "js/world.js", "fonts/mukta-devanagari-500-normal.woff2", "fonts/mukta-devanagari-700-normal.woff2", "fonts/mukta-latin-500-normal.woff2", "fonts/mukta-latin-700-normal.woff2", "fonts/yatra-one-devanagari-400-normal.woff2", "fonts/yatra-one-latin-400-normal.woff2", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lanka-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* newest first when online, the saved copy when not */
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
