// 電波があるときは最新版、ないときは前に開いたときのものを使う。写真は扱わない
const CACHE = 'photo-frame-v1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('photo-frame-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const { origin } = new URL(e.request.url);
  if (e.request.method !== 'GET' || (origin !== location.origin && !FONTS.includes(origin))) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(e.request);
      if (fresh.ok || fresh.type === 'opaque') e.waitUntil(cache.put(e.request, fresh.clone()));
      return fresh;
    } catch {
      return await cache.match(e.request, { ignoreSearch:origin === location.origin }) || Response.error();
    }
  })());
});
