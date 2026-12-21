/* DOORA service worker: app works offline after the first online visit (also caches Tailwind, fonts and pdf.js). */
const V = 'doora-v9-n3';
const CORE = ['./', 'index.html', 'login.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'i18n.js', 'native.js', 'native-bg.js'];
const CDN = ['cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
/* Safari/Chrome refuse a navigation response that was redirected (e.g. /index.html -> /). Re-wrap it as a clean response. */
async function clean(res) {
  if (!res || !res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !(u.origin === location.origin || CDN.includes(u.hostname))) return; // never cache the Gemini API
  e.respondWith((async () => {
    const c = await caches.open(V);
    const hit = await c.match(r, { ignoreSearch: r.mode === 'navigate' });
    const net = fetch(r).then(async res => {
      if (res && (res.ok || res.type === 'opaque')) { const ok = await clean(res.clone()); c.put(r, ok.clone()); return clean(res); }
      return res;
    }).catch(() => null);
    const out = hit || (await net) || (r.mode === 'navigate' ? await c.match('index.html') : Response.error());
    return clean(out);
  })());
});

/* Notifications: shown from the service worker so they work on phones; tapping opens DOORA */
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'notify') self.registration.showNotification(d.title || 'DOORA', { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'doora', renotify: true, vibrate: [300, 150, 300] });
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'DOORA', { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'doora', renotify: true, vibrate: [300, 150, 300] }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./index.html');
  }));
});
