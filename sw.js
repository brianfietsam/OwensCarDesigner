/* Keeps a full copy of the app on the device. The build fills in FILES with [path, sha256], so every build is a new worker. */
const FILES = [["assets/archivo-extra-wdth-normal-BoUv0zl9.woff2","sha256-kjJZqmZneTyxqnpovP/1nueShj5S7B3RM9j5daOA+Pk="],["assets/archivo-latin-ext-wdth-normal-DuKOGBle.woff2","sha256-8xKbzk9fXITzUZaOMM4wZes6hF2Zlpqo20ouGxotUOI="],["assets/archivo-latin-wdth-normal-BR9ZVb0p.woff2","sha256-/gBjfQiBgtXlxJnEkagK0aHU7crfXykbwTrNYcYKwpE="],["assets/archivo-vietnamese-wdth-normal-C1wPPP73.woff2","sha256-u5HzYVfI5zGMJ7NixyLPLovhgae4IwC5fBZf+Q+v+N0="],["assets/index-DKa5bxFw.css","sha256-4jlvqvYwgfRnwcQejfRyNhkcBD+Qs76qvfKXfVxzx04="],["assets/index-Dn6jwIXW.js","sha256-c409SGfGadRD8Drt3/Wi6LhiXOVUvn7AOcG9+aGgIlI="],["index.html","sha256-8UnK5fvkzwD7m/eG3aJtQoxDL75RU/YMQrrJBGbPj8o="]];
const VERSION = "87b242328164";
const scope = new URL(self.registration.scope);
// Every site of this account shares one cache store, so only touch names that start with this address.
const mine = `car-designer|${scope.href}|`;
const cacheName = mine + VERSION;
const known = new Set(FILES.map(([path]) => new URL(path, scope).pathname));

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // The host may briefly serve old files after a release. The hash makes that install fail, and the next check tries again.
    await Promise.all(FILES.map(async ([path, integrity]) => {
      const url = new URL(path, scope).href, res = await fetch(url, { cache: 'reload', integrity });
      if (!res.ok) throw new Error(`${res.status} for ${path}`);
      await cache.put(url, res);
    }));
    // Safe to take over right away: an open page has already loaded its one script and never asks for old files.
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(mine) && key !== cacheName) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;
  const path = url.pathname === scope.pathname ? `${scope.pathname}index.html` : url.pathname;
  if (!known.has(path)) return; // includes the old /dev/ address, which has its own worker
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(url.origin + path, { ignoreVary: true })) ?? fetch(request);
  })());
});
