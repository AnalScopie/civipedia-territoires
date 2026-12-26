// Civipédia — service worker de la carte de Saint-Nazaire (application installable).
// Le réseau d'abord : la copie locale ne sert que hors connexion.
const CACHE = 'civipedia-saint-nazaire-v1';
const BASE = ['./', './index.html', './charte.css', './village.svg', './registre.json', './donnees.json', './contours.json', '../config.json',
  './associations/', './associations/index.html', './associations/donnees.json',
  './manifest.webmanifest', './icones/icone-192.png', './icones/icone-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('civipedia-saint-nazaire-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // polices, fond de carte : non touchés
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      .then(r => r || Response.error()))
  );
});
