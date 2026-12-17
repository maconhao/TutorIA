const CACHE_NAME = "aprendeai-mxrxl89o";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=2",
  "./assets/style.css?v=mxrxl89o",
  "./assets/app.js?v=mxrxl89o",
  "./assets/course-data.js?v=mxrxl89o",
  "./icons/icon-192.png?v=2",
  "./icons/icon-512.png?v=2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const isSameOrigin = new URL(event.request.url).origin === self.location.origin;
  const reqInit = isSameOrigin ? { cache: "no-cache" } : undefined;
  event.respondWith(
    fetch(event.request, reqInit)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
