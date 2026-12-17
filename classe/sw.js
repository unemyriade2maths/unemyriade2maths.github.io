// Myriade en classe : l'application s'ouvre même sans internet (ou avec un réseau très lent).
// Les fichiers viennent d'abord du cache ; la nouvelle version se télécharge en arrière-plan
// (la page affiche alors « Nouvelle version »).
const CACHE = 'myriade-classe-v3';
const FICHIERS = ['./', './index.html', './manifest.json', './icone-192.png', './icone-512.png',
  './media/ramasser-papiers.mp4', './media/resp-distribuer.jpg', './media/resp-ramasser.jpg', './media/resp-effacer.jpg',
  './media/resp-temps.jpg', './media/resp-secretaire.jpg', './media/resp-absents.jpg', './media/resp-absents2.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FICHIERS.map(f => c.add(f).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('myriade-classe-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const delai = (p, ms) => Promise.race([p, new Promise((_, ko) => setTimeout(() => ko(new Error('lent')), ms))]);
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url);
  // version.json : toujours le réseau (sert à détecter une nouvelle version)
  if (url.pathname.endsWith('/version.json')) { e.respondWith(fetch(req, {cache:'no-store'}).catch(() => new Response('{}', {headers:{'Content-Type':'application/json'}}))); return; }
  const page = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  const cle = page ? './index.html' : req;
  e.respondWith(caches.open(CACHE).then(async c => {
    const enCache = await c.match(cle, {ignoreSearch:true});
    const reseau = fetch(req, {cache:'no-store'}).then(r => { if (r.ok && r.type === 'basic') c.put(cle, r.clone()); return r; });
    if (enCache) { e.waitUntil(reseau.catch(() => {})); return enCache; }
    try { return await delai(reseau, 8000); } catch (x) { return (await c.match('./index.html')) || new Response('Hors ligne', {status:503}); }
  }));
});
