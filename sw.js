// Tagwerk: Offline-Speicher. Immer zuerst das Netz (damit Updates sofort ankommen), ohne Internet der gespeicherte Stand.
const CACHE = 'tagwerk-v3';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tagwerk-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || /supabase\.co|www\.googleapis\.com|accounts\.google\.com/.test(r.url)) return;
  const same = new URL(r.url).origin === self.location.origin;
  e.respondWith((same ? fetch(r.url, {cache: 'no-cache', credentials: 'same-origin'}) : fetch(r)).then(res => {
    if (res.ok && (res.type === 'basic' || res.type === 'cors')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
