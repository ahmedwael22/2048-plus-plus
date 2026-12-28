// Service worker. offlinePlugin.ts fills in the version and the file list.
const CACHE = "2048-__VERSION__";
const FILES = __FILES__;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

// A new version takes over once every open tab of the old one is closed.
self.addEventListener("activate", (event) => {
  event.waitUntil(deleteOldCaches());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const sameSite = new URL(request.url).origin === self.location.origin;
  if (request.method !== "GET" || !sameSite) return;
  event.respondWith(fromCacheFirst(request));
});

async function fromCacheFirst(request) {
  const cache = await caches.open(CACHE);
  // Some servers send "Vary: Origin", which would hide cached scripts. The files don't vary.
  const cached = await cache.match(request.mode === "navigate" ? "./" : request, { ignoreVary: true });
  return cached ?? fetch(request);
}

async function deleteOldCaches() {
  const names = await caches.keys();
  const old = names.filter((name) => name.startsWith("2048-") && name !== CACHE);
  await Promise.all(old.map((name) => caches.delete(name)));
}
