/* Chart Dojo Pro service worker: offline support. Network-first for everything in /learn/ (always fresh when
 * online), falling back to the cache offline. Activates immediately; bump VERSION to refresh the precache. */
const VERSION = '13';
const CACHE = `chartdojo-v${VERSION}`;
const SHELL = ['./', 'index.html', 'app.css', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png',
  'js/main.js', 'js/chart.js', 'js/market.js', 'js/drills.js', 'js/content.js', 'js/md.js', 'js/time.js', 'js/progress.js', 'js/fx.js',
  'js/ui.js', 'js/quiz.js', 'js/session.js', 'js/specs.js', 'js/theme.js', 'js/drillkit.js', 'js/riskmath.js', 'js/drills-structure.js', 'js/drills-time.js', 'js/drills-model.js', 'js/daygen.js', 'js/replay.js', 'js/rchart.js', 'js/news.js',
  'js/views/learn.js', 'js/views/practice.js', 'js/views/tools.js', 'js/views/reference.js', 'js/views/day.js', 'js/views/journal.js', 'js/views/replay.js', 'js/views/news.js',
  'fonts/dmsans.woff2', 'fonts/instrument.woff2', 'fonts/instrument-italic.woff2', 'fonts/geistmono.woff2',
  'content/curriculum.json', 'content/episodes.json', 'content/glossary.json', 'content/time-windows.json', 'content/scenarios.json', 'content/news.json'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map(async (p) => {
      try {
        const res = await fetch(new Request(p, { cache: 'reload' }));
        if (res.ok) await c.put(p, res);
      } catch (_) { /* offline: cached later */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('chartdojo-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (!url.pathname.startsWith(new URL('./', location.href).pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok && res.type === 'basic') c.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const hit = await c.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' ? await c.match('index.html') : null);
      if (hit) return hit;
      throw err;
    }
  })());
});
