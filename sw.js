/* Service Worker — المغاسل الأنيقة
   شبكة أولاً (يجلب آخر نسخة عند توفر الإنترنت)، ويعود للنسخة المخزّنة عند انقطاعه. */
var CACHE = 'elegant-laundry-v1';

self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  // تجاهل الطلبات الخارجية (مثل مزامنة Google) ودعها تمر مباشرة
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      var cp = r.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, cp); });
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (m) {
        return m || caches.match('index.html');
      });
    })
  );
});
