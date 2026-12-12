/* Little Notes is now Music Studio inside Curious Minds. This worker retires the old one: it clears the old cache and steps aside. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('little-notes-') === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.registration.unregister(); }).then(function () { return self.clients.matchAll(); })
    .then(function (cs) { cs.forEach(function (c) { if (c.navigate) c.navigate('../curious-minds/music/'); }); }));
});
