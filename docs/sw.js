const CACHE = 'theone-blog-v3';
const CORE = ['./', 'index.html', 'archive.html', 'tech.html', 'about.html', 'assets/style.css', 'assets/app.js', 'assets/search-index.json', 'assets/favicon.svg', 'feed.xml', 'sitemap.xml'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isFreshAsset = request.mode === 'navigate' || /\.(?:html|js|css|json|xml)$/.test(url.pathname);
  event.respondWith(caches.match(request).then((cached) => {
    const network = fetch(request).then((response) => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(() => cached || caches.match('index.html'));
    return isFreshAsset ? network : (cached || network);
  }));
});
