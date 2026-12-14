/* Service worker de la tarjeta de José Gabriel Carrillo (solo controla /tarjeta/carrilloasesores…) */
const CACHE = 'tarjeta-carrillo-v1';
const ASSETS = [
  '/tarjeta/carrilloasesores',
  '/tarjeta/carrilloasesores/app.js',
  '/tarjeta/carrilloasesores/manifest.webmanifest',
  '/tarjeta/carrilloasesores/tarjeta-carrillo.glb',
  '/tarjeta/carrilloasesores/vendor/three.module.min.js',
  '/tarjeta/carrilloasesores/vendor/addons/loaders/GLTFLoader.js',
  '/tarjeta/carrilloasesores/vendor/addons/utils/BufferGeometryUtils.js',
  '/tarjeta/carrilloasesores/vendor/addons/environments/RoomEnvironment.js',
  '/tarjeta/carrilloasesores/fonts/jost-latin-400-normal.woff2',
  '/tarjeta/carrilloasesores/fonts/jost-latin-500-normal.woff2',
  '/tarjeta/carrilloasesores/fonts/jost-latin-600-normal.woff2',
  '/tarjeta/carrilloasesores/icon-192.png',
  '/tarjeta/carrilloasesores/icon-512.png',
  '/tarjeta/carrilloasesores/apple-touch-icon.png',
  '/tarjeta/carrilloasesores/og.jpg',
  '/tarjeta/carrilloasesores/jose-gabriel-carrillo.vcf'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tarjeta-carrillo-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(ca => ca.put('/tarjeta/carrilloasesores', c)); return r; })
      .catch(() => caches.match('/tarjeta/carrilloasesores')));
    return;
  }
  if (!url.pathname.startsWith('/tarjeta/carrilloasesores')) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); }
    return r;
  })));
});
