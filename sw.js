/* Service worker de l'espace /admin — volontairement minimal.
   - Met en cache UNIQUEMENT des ressources statiques (CSS, polices, icônes) du même site.
   - Tout le reste (pages, scripts, Supabase / API, authentification, images en ligne)
     passe directement par le réseau : aucune donnée n'est jamais servie depuis le cache. */
var VERSION = 'v1';
var CACHE = 'maraicher-admin-static-' + VERSION;
var PRECACHE = [
  '/css/style.css', '/css/admin.css', '/css/leaflet.css',
  '/fonts/newsreader-latin-wght-normal.woff2', '/fonts/inter-latin-wght-normal.woff2',
  '/fonts/ibm-plex-mono-latin-400-normal.woff2', '/fonts/ibm-plex-mono-latin-500-normal.woff2',
  '/icons/icon-192.png', '/icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return Promise.all(PRECACHE.map(function (u) { return c.add(u).catch(function () {}); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;                       // écritures : réseau
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;       // Supabase, CDN, cartes : réseau
  var p = url.pathname;
  var isFont = /\.woff2?$/.test(p);
  var isIcon = p.indexOf('/icons/') === 0 || /\.(png|svg|ico)$/.test(p) && p.indexOf('/images/') !== 0;
  var isCss = /\.css$/.test(p);
  if (!isFont && !isIcon && !isCss) return;              // HTML, JS, images du site, API : réseau

  if (isCss) {
    // CSS : réseau d'abord (toujours à jour), cache en secours
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () { return caches.match(req); })
    );
    return;
  }
  // Polices et icônes : cache d'abord (ne changent pas)
  e.respondWith(
    caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      });
    })
  );
});
