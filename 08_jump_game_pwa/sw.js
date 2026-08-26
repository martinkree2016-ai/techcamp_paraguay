const CACHE="jump-game-v3";
const ASSETS=["./","index.html","style.css","workshop-config.js","teams/team1.js","teams/team2.js","teams/team3.js","teams/team4.js","game.js","app.js","manifest.json","README.txt"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
