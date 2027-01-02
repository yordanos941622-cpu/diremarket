const CACHE_NAME = 'diregebeya-shell-v15-final-20270102';
const SHELL = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try { await cache.addAll(SHELL); } catch (_) { /* first online visit can still proceed */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('diregebeya-shell-') && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/rest/v1/') || url.pathname.includes('/functions/v1/') || url.pathname.includes('/storage/v1/')) return;
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('./', fresh.clone()).catch(() => {});
        }
        return fresh;
      } catch (_) {
        return (await caches.match('./')) || new Response('You are offline. Reconnect to use DireGebeya.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
      }
    })());
    return;
  }
  if (['manifest.webmanifest', 'icon-192.png', 'icon-512.png'].some(x => url.pathname.endsWith('/' + x))) {
    event.respondWith((async () => (await caches.match(req)) || fetch(req))());
  }
});

self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) { data = {body: event.data?.text() || ''}; }
  const title = data.title || 'DireGebeya';
  const options = {
    body: data.body || 'You have a new DireGebeya update.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: data.tag || (data.notificationId ? 'dg-' + data.notificationId : (data.id ? 'dg-' + data.id : 'diregebeya-update')),
    renotify: false,
    data: {url: data.url || './', page: data.page || 'home'}
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const raw = event.notification.data?.url || './';
  let target = new URL('./', self.location.origin).href;
  try { const candidate = new URL(raw, self.location.origin); if (candidate.origin === self.location.origin) target = candidate.href; } catch (_) {}
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    for (const client of windows) {
      if ('focus' in client) { await client.focus(); if ('navigate' in client) await client.navigate(target); return; }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'skip') self.skipWaiting();
});
