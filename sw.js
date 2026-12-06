// Guarda la app en el móvil para que funcione sin conexión en el pabellón.
// Si cambias algún archivo, sube el número de versión para que los móviles se actualicen.
const CACHE = 'marcador-v15';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  // Guarda cada archivo por separado: si alguno falta en GitHub, la app se instala igual
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(
    FILES.concat('logo.png').map(f => c.add(f).catch(() => {}))
  )));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Primero la red (para recibir actualizaciones); si no hay conexión, lo guardado.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
