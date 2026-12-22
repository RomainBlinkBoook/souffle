// Généré au build par src/pwa/service-worker.ts : ne pas modifier à la main.
const VERSION = 'souffle-elkdz6'
const FICHIERS = ["./","index.html","assets/index-BQzm0S7M.js","assets/bricolage-grotesque-latin-ext-wght-normal-BzvOKk0a.woff2","assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-CP_kUC2S.woff2","assets/hanken-grotesk-latin-ext-wght-normal-Dg-wlmqe.woff2","assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","assets/hanken-grotesk-vietnamese-wght-normal-CHiFlh_0.woff2","assets/index-Bje1mohj.css","manifest.webmanifest","icons/icone.svg","icons/icone-192.png","icons/icone-512.png","icons/apple-touch-icon.png"]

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
