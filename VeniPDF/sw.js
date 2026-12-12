// 앱 파일은 네트워크 우선, 실패하면 캐시(오프라인). 사용자 문서는 캐시하지 않는다.
const CACHE = 'veni-pdf-v2';
const CORE = ['./', 'index.html', 'css/style.css', 'manifest.webmanifest',
  ...['app', 'render', 'export', 'filters', 'geom', 'encoders', 'ocr', 'glyphfont', 'i18n', 'locales', 'text'].map(n => `js/${n}.js`),
  'vendor/pdf-lib.min.js', 'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('veni-pdf-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || (url.origin !== location.origin && url.hostname !== 'cdn.jsdelivr.net')) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request)));
});
