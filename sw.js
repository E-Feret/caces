// Cache hors ligne. Incrémentez VERSION à chaque mise à jour des fichiers.
const VERSION = "caces-v5";
const FILES = ["./", "index.html", "styles.css", "app.js", "questions.js", "questions-r489-cat3.js", "learn.js", "fonts/urbanist-500.woff2", "fonts/urbanist-600.woff2", "fonts/urbanist-700.woff2", "fonts/urbanist-800.woff2", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// Réseau d'abord (pour récupérer les mises à jour), cache en secours hors ligne
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
