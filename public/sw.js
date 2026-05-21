const CACHE_NAME = "tresor-cache-v1";
const urlsToCache = [
 "/",                    // paj prensipal (index.ejs rann)
  "/style.css",           // estil
  "/main.js",             // JS frontend
  "/manifest.json",       // manifest pou PWA
  "/images/icon-192.png", // ikon PWA
  "/images/icon-512.png", // ikon PWA
  "/sounds/victoire.mp3"  
];

// Installation
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// Activation
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(names => {
      return Promise.all(
        names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
      );
    })
  );
});

// Fetch
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
