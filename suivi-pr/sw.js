// Suivi des PR — service worker.
// Le réseau d'abord ; la copie locale ne sert que hors connexion.
// Seuls les fichiers de la page sont gardés : les réponses de GitHub ne passent pas par ici.
const CACHE = 'suivi-pr-2';
const BASE = ['./', './index.html', './manifest.webmanifest', './icones/icone-192.png', './icones/icone-512.png', './logo-civipedia.svg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('suivi-pr-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copie = res.clone(); caches.open(CACHE).then(c => c.put(req, copie)); }
    return res;
  }).catch(() => caches.match(req)));
});
