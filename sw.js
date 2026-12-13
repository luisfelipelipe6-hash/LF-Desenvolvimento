const CACHE_NAME = "lf-desenvolvimento-v2";

const ARQUIVOS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/script.js",
  "./js/admin.js",
  "./firebase-config.js",
  "./imagens/favicon.png",
  "./imagens/portfolio-lf.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ARQUIVOS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const arquivoDinamico =
    url.pathname.endsWith("/js/admin.js") ||
    url.pathname.endsWith("/firebase-config.js") ||
    url.pathname.endsWith("/js/script.js");

  if (arquivoDinamico) {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.ok) {
          const copia = response.clone();
          caches.open(CACHE_NAME).then(cache =>
            cache.put(event.request, copia)
          );
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then(response =>
          response || caches.match("./index.html")
        )
      )
  );
});
