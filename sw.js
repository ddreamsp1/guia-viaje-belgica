// Cache para que la guía funcione sin conexión. Sube VERSION al cambiar contenido.
const VERSION = "v33";
// Fotos y trozos del mapa: caché aparte que no se borra al actualizar la app
const MEDIA = "media-v1";
const FILES = ["./", "index.html", "styles.css", "data.js", "explore.js", "geo.js", "wiki.js", "why.js", "meta.js", "vendor/leaflet.js", "vendor/leaflet.css", "app.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "resumen-transportes.pdf"];
const MEDIA_HOSTS = ["upload.wikimedia.org", "basemaps.cartocdn.com"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== MEDIA).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // Fotos y mapa: caché primero (no cambian), y se guardan al verlos
  if (MEDIA_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith("." + h))) {
    e.respondWith(
      caches.open(MEDIA).then((c) =>
        c.match(e.request.url).then(
          (hit) =>
            hit ||
            // Se piden en modo CORS para poder guardarlas sin ocupar de más; si falla, normal y sin guardar
            fetch(e.request.url, { mode: "cors", credentials: "omit" })
              .then((r) => (r.ok ? c.put(e.request.url, r.clone()).then(() => r, () => r) : r))
              .catch(() => fetch(e.request))
        )
      )
    );
    return;
  }

  if (url.origin !== location.origin) return;
  // Red primero (para recibir cambios), caché si no hay conexión
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        // Solo guardar respuestas buenas (no la pantalla de contraseña)
        if (!r.ok || r.redirected) return r;
        const copy = r.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
