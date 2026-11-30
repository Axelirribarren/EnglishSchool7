// Service worker: deja la app disponible sin conexión.
// IMPORTANTE: cada vez que cambies contenidos o estilos, subí el número de VERSION
// para que los celulares de los alumnos descarguen la versión nueva.
const VERSION = "es7-v1";

const ARCHIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./js/app.js",
  "./js/util.js",
  "./js/ejercicios.js",
  "./js/data/index.js",
  "./js/data/t1.js",
  "./js/data/t2.js",
  "./js/data/t3.js",
  "./js/data/final.js",
  "./img/logo.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/lexend-latin-400-normal.woff2",
  "./fonts/lexend-latin-700-normal.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  // Descargas (PDF / Word): primero la red; si no hay conexión, la copia guardada.
  if (req.url.includes("/descargas/")) {
    e.respondWith(
      fetch(req)
        .then((res) => { const copia = res.clone(); caches.open(VERSION).then((c) => c.put(req, copia)); return res; })
        .catch(() => caches.match(req)),
    );
    return;
  }

  // Resto: primero la copia guardada (rápido y sin internet) y se actualiza de fondo.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((guardada) => {
      const red = fetch(req)
        .then((res) => { if (res.ok) { const copia = res.clone(); caches.open(VERSION).then((c) => c.put(req, copia)); } return res; })
        .catch(() => guardada);
      return guardada || red;
    }),
  );
});
