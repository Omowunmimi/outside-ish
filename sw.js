// Outsideish service worker.
// Pages: network first, so a new deploy shows up on the next visit; the cached copy is used offline.
// Icons and fonts: cache first. Bump VERSION whenever index.html or the assets change.
const VERSION = 'outsideish-v7-2026-12-17';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/assets/icon-192.png', '/assets/icon-512.png', '/assets/icon-maskable-512.png', '/assets/apple-touch-icon.png', '/assets/icon-32.png'];
const FONTS = 'outsideish-fonts';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Delete old caches. If this replaces the first Outsideish build (whose worker served
  // pages from cache forever), reload open tabs so they pick up the new app straight away.
  e.waitUntil(caches.keys().then(keys => {
    const old = keys.filter(k => k.startsWith('outsideish-') && k !== VERSION && k !== FONTS);
    const legacy = old.some(k => k.startsWith('outsideish-clean-shell'));
    return Promise.all(old.map(k => caches.delete(k)))
      .then(() => self.clients.claim())
      .then(() => legacy ? self.clients.matchAll({type: 'window'}).then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {}))) : null);
  }));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache first, so text keeps its look offline.
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Pages: network first, fall back to the cached app.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('/index.html', copy)); return res; })
      .catch(() => caches.match('/index.html')));
    return;
  }

  // Everything else on this site: cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })));
});
