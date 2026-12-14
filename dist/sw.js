const name = 'englit-local-v38';
const assets = ['./', './app.js', './lessons.mjs', './extra-lessons.js', './study.mjs', './course.mjs', './baby.mjs', './coach.css', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll(assets)));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !assets.some(asset => new URL(asset, self.location.href).href === event.request.url)) return;
  event.respondWith(fetch(event.request).catch(() => caches.open(name).then(cache => cache.match(event.request))));
});
