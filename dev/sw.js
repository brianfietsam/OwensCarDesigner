/* The app used to live here. This replaces the worker that kept its offline copy, and sends people to the new address. */
const scope = self.registration.scope;
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(`car-designer|${scope}|`)) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  // The browser keeps the #car=... part of a link by itself.
  if (event.request.mode === 'navigate') event.respondWith(Response.redirect(new URL('../' + new URL(event.request.url).search, scope).href));
});
