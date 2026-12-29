const CACHE = 'barlog-2a9f488e5d0f'
const FILES = ["./","assets/index-BgjyHW5M.css","assets/index-D5Is4EZu.js","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"]
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))))
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('barlog-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const key = e.request.mode === 'navigate' ? './' : e.request
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreVary: true })).then(r => r ?? fetch(e.request)))
})
