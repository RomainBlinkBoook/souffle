// Généré au build par src/pwa/service-worker.ts : ne pas modifier à la main.
const VERSION = 'souffle-1u6c7vl'
const FICHIERS = ["./","index.html","assets/index-DJmMd6YI.js","assets/index-BVON0dss.css","assets/silkscreen-latin-400-normal-CtPo2yA5.woff2","assets/silkscreen-latin-400-normal-D0DfPJut.woff","assets/space-mono-latin-400-normal-Rg4St2Dn.woff2","assets/space-mono-latin-400-normal-_3DlpgIW.woff","assets/space-mono-latin-700-normal-D7A851RN.woff","assets/space-mono-latin-700-normal-mWgeinG7.woff2","manifest.webmanifest","icons/icone.svg","icons/icone-192.png","icons/icone-512.png","icons/apple-touch-icon.png"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((cles) => Promise.all(cles.filter((k) => k.startsWith('souffle-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  // Toute ouverture de page (avec ou sans ?r=..., #/route) reçoit la page de l'app en cache.
  const cle = req.mode === 'navigate' ? 'index.html' : req
  // ignoreVary : le serveur répond « Vary: Origin » et la page envoie un Origin que l'installation n'envoyait pas.
  e.respondWith(caches.match(cle, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(req)))
})
