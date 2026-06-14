// Cambiamos el nombre de la caché a v3 para forzar la actualización en tu Xiaomi
const CACHE_NAME = 'Isometrix_v3'; 

const assets = [
  'index.html',
  'manifest.json',
  'Isometrix.jpg',
  'reloj.jpg',        // Nueva imagen inicial
  'descansa.jpg',     // Nueva imagen de descanso
  'plancha.jpg',
  'sentadilla.jpg',
  'plancha_lat.jpg',  // Imagen unificada para los laterales
  'puente.jpg',
  'flexion.jpg',      // Nuevo ejercicio
  'superman.jpg',
  'esfinge.jpg',
  'trofeo.png',
  'hollow.jpg'
];

// Instalar el Service Worker y guardar los archivos en la caché del móvil
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Guardando archivos en caché...');
      return cache.addAll(assets);
    })
  );
});

// Hacer que la app funcione sin internet leyendo de la caché
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request);
    })
  );
});