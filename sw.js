const CACHE_NAME = "cspt-offline-v30";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/styles.css",
  "/manifest.json",
  "/data/languages.js",
  "/data/roadmaps.js",
  "/data/supabase.js",
  "/js/app.js", "/js/enhancements.js", "/js/qa-bank.js", "/js/share-stack.js", "/js/cross-links.js", "/js/sw-compare.js", "/js/interview-qa.js", "/js/community-tools.js", "/softwares.html", "/about.html", "/data/softwares.js", "/js/softwares.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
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
  const url = new URL(event.request.url);
  if (url.origin !== location.origin || event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});



























