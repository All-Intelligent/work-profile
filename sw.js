/* Work profile: installable, offline, updates itself.
   VERSION is set by set-version.sh before each commit. */
const VERSION = '4d5d6936fb03';
const CACHE = 'workprofile-' + VERSION;
const FILES = ['./', 'index.html', 'detailed.html', 'profil.html', 'management.html', 'circle.html', 'disc.html', 'decision.html', 'situations.html', 'synthesis.html', 'mirror.html', 'references.html', 'store.js', 'look.js', 'charts.js', 'voice.js', 'help.js', 'look.css', 'manifest.webmanifest', 'jspdf.umd.min.js',
  'icon-wolf-color-192.png', 'icon-wolf-color-512.png', 'icon-wolf-color-maskable-512.png', 'logo-all-intelligent.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('workprofile-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    /* pages: network first, checked with the server each time, so the latest version shows; saved copy when offline */
    e.respondWith(fetch(r, {cache: 'no-cache'}).catch(() => caches.match(r, {ignoreSearch: true}).then(hit => hit || caches.match('index.html'))));
    return;
  }
  if (/\/(store\.js|look\.js|charts\.js|voice\.js|help\.js|look\.css)$/.test(u.pathname)) {
    /* shared code: same rule as the pages, so the two always match */
    e.respondWith(fetch(r, {cache: 'no-cache'}).catch(() => caches.match(r, {ignoreSearch: true})));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});
