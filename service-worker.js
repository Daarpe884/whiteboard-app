const CACHE_NAME = "whiteboard-pro-v2"; // <--- Al cambiar a v2, forzamos la actualización
const assets = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.png" // Asegúrate de que el nombre coincida con tu imagen
];

// Instalación: Guardamos los archivos en la memoria del dispositivo
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(assets);
    })
  );
  self.skipWaiting();
});

// Activación: Borramos la caché vieja (la v1) para no ocupar espacio
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
});

// Respuesta: Si hay internet, descarga lo nuevo. Si no, usa lo guardado.
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});