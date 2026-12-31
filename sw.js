/* Balcão Pro+: abre o app sem internet. Só guarda o programa; os dados ficam no banco do próprio navegador. */
const CACHE = 'balcao-v1', FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
const BASE = ['./', FB + 'firebase-app.js', FB + 'firebase-auth.js', FB + 'firebase-firestore.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(BASE.map(u => c.add(u))))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('balcao-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  /* página: sempre a versão nova quando há internet; a guardada só quando não há */
  if (e.request.mode === 'navigate') { if (!u.href.startsWith(self.registration.scope)) return;
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('./', c)) } return r }).catch(async () => (await caches.match('./')) || Response.error())); return }
  /* arquivos com versão fixa: guarda uma vez */
  if (u.href.startsWith(FB) || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) || (u.origin === location.origin && u.pathname.includes('/leitor/')))
    e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)) } return r })));
});
