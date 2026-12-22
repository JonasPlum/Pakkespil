// Gemmer hele spillet på telefonen, så det virker uden internet.
// Skift versionsnummeret, når du uploader en ny udgave af spillet.
const VERSION = 'pakkespil-v5';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'vendor/three.min.js', 'vendor/cannon.min.js',
  'fonts/fonts.css',
  'fonts/nunito-latin-600-normal.woff2', 'fonts/nunito-latin-800-normal.woff2', 'fonts/nunito-latin-900-normal.woff2',
  'fonts/mountains-of-christmas-latin-700-normal.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
