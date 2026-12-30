// Uygulama dosyalarını saklayarak internetsiz açılmasını sağlar.
// VERSION ve FILES değerlerini derleme sırasında vite.config.js doldurur.
const VERSION = 'collectionbox-c02e7a82df3a';
const FILES = ["./assets/bricolage-grotesque-extra-wght-normal-DEFwL0lm.woff2","./assets/bricolage-grotesque-latin-ext-wght-normal-fWpxrYwH.woff2","./assets/bricolage-grotesque-latin-wght-normal-C2m4YLzX.woff2","./assets/bricolage-grotesque-vietnamese-wght-normal-Cu4hhym5.woff2","./assets/index-Brhq3daF.css","./assets/index-CR0SzEAC.js","./icon-512.png","./icon-apple.png","./icon.png","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name.startsWith('collectionbox-') && name !== VERSION).map((name) => caches.delete(name)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
    return;
  }
  if (request.mode === 'navigate') {
    // Yeni sürüm varsa o açılır, bağlantı yoksa saklanan sayfa kullanılır.
    event.respondWith(fetch(request).catch(() => caches.match('./index.html')));
  } else {
    event.respondWith(caches.match(request).then((cached) => cached ?? fetch(request)));
  }
});
