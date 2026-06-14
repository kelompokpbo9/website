const CACHE_NAME = "fly-plane-v1";

const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/aset/pesawat.png",
  "/aset/pesawat-neon.png",
  "/aset/gedung.png",
  "/aset/awan.png",
  "/aset/kota.png",
  "/aset/platform.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    }),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    }),
  );
});
