/* Corinthians Mundo Eterno — PWA shell.
   O mundo 3D usa bibliotecas externas e ainda exige conexão com a internet. */
const CACHE_NAME = "corinthians-mundo-eterno-v61-3-pwa-v2";
const SHELL = ["./", "./index.html", "./manifest.webmanifest",
               "./icons/icon-192.png", "./icons/icon-512.png", "./icons/corinthians.svg"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("corinthians-mundo-eterno-") && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(req);
        if (response && response.ok) (await caches.open(CACHE_NAME)).put("./index.html", response.clone());
        return response;
      } catch {
        return (await caches.match("./index.html")) ||
          new Response("Sem conexão. Conecte-se à internet para abrir o Corinthians Mundo Eterno.", {
            status:503, headers:{"Content-Type":"text/plain; charset=utf-8"}
          });
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    try {
      const response = await fetch(req);
      if (response && response.ok && response.type === "basic") (await caches.open(CACHE_NAME)).put(req, response.clone());
      return response;
    } catch { return new Response("", {status:504, statusText:"Gateway Timeout"}); }
  })());
});
