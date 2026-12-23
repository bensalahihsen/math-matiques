// Mode hors ligne : on essaie toujours le réseau d'abord, pour que les mises à jour
// du site apparaissent tout de suite. Le cache ne sert que sans connexion.
// Les documents (dossier documents/) ne sont pas mis en cache, pour ne pas remplir le téléphone.
// Changer le numéro de version ci-dessous force la mise à jour du cache.
const CACHE_NAME = "maths-2e-v7";
const CORE = [
  "./", "index.html", "about.html", "style.css", "script.js", "data.js", "documents.js",
  "icon-192.png", "icon-512.png", "manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/documents/") !== -1) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match("index.html")))
  );
});
