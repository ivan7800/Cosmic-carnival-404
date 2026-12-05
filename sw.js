const CACHE='cosmic404-v100rc3';
const FILES=['./','./index.html','./style.css','./src/main.js','./src/engine.js','./src/carnival.js','./src/art.js','./src/premium-art.js','./src/audio.js','./src/deluxe.js','./src/controls.js','./manifest.webmanifest','./icon.svg','./JUGAR.html'];
const allowed=new Set(FILES.map(path=>new URL(path,self.registration.scope).href));
// Install an entire version before activation; existing tabs continue on their old version.
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cosmic404-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!allowed.has(e.request.url))return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
