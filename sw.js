
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('rc-cache-v1').then(cache => {
      return cache.addAll([
        './',
        './index.html',
        './style.css',
        './app.js',
        './libs/xlsx.full.min.js',
        './libs/print.min.js',
        './libs/jsbarcode.all.min.js',
        './libs/quagga.min.js'
      ]);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
