const CACHE = 'barlog-85a2aed01453'
const FILES = ["./","assets/index-B-kPxoK_.js","assets/index-Bg8IFfI8.css","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"]
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))))
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('barlog-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())))
// Sent by the Update button. Without it the new version waits until every tab is closed.
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting() })
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const key = e.request.mode === 'navigate' ? './' : e.request
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreVary: true })).then(r => r ?? fetch(e.request)))
})
