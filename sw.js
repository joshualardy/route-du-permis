// Service worker : met toute l'application en cache pour un usage hors connexion.
// À chaque mise en ligne, changer CACHE (tools/release.py le fait automatiquement).
// Les données de progression sont dans IndexedDB : une mise à jour du cache ne les touche jamais.
const CACHE = "rdp-3.4.0-202612111610";
const FILES = [
  "./", "index.html", "404.html", "manifest.webmanifest",
  "css/app.css", "js/app.js", "js/config.js", "js/store.js", "js/progress.js", "js/sync.js", "js/signs.js", "js/scenes.js", "js/diagrams.js", "js/push.js",
  "content/course.json", "content/questions.json", "content/signs.json", "content/sources.json",
  "config/exam.json", "config/regions.json",
  "assets/fonts/overpass-latin-600-normal.woff2", "assets/fonts/overpass-latin-800-normal.woff2", "assets/fonts/overpass-latin-900-normal.woff2",
  "assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2", "assets/fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "assets/vendor/supabase-2.120.0.js",
  "assets/icons/favicon.svg", "assets/icons/favicon-32.png", "assets/icons/apple-touch-icon.png",
  "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/icons/icon-maskable-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("rdp-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Supabase et autres : toujours le réseau
  // Navigation : la page en cache, sinon le réseau, sinon la page d'accueil.
  if (req.mode === "navigate") {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).catch(() => caches.match("index.html"))));
    return;
  }
  // Fichiers : cache d'abord, puis réseau (et mise en cache des écrans de démarrage à la demande).
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => {
    if (res.ok && url.pathname.includes("/assets/splash/")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});

// Rappels de révision
self.addEventListener("push", e => {
  let d = { title: "Route du permis", body: "Ta séance de révision t’attend." };
  try { if (e.data) d = { ...d, ...e.data.json() }; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title, { body: d.body, icon: "assets/icons/icon-192.png", badge: "assets/icons/icon-192.png", tag: "rappel", lang: "fr-BE" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});
