/* Réseau d'abord, pour avoir la dernière version. Copie locale quand la connexion manque. */
const COPIE = 'qg-v1', FICHIERS = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(COPIE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('qg-') && k !== COPIE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Gemini et YouTube ne passent pas par ici
  const cle = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(COPIE).then(c => c.put(cle, copie))); }
    return r;
  }).catch(() => caches.match(cle).then(r => r || Response.error())));
});
