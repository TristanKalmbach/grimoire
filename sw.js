// Opens the app without a connection. The card list and the collection are kept by the app itself.
const name = 'grimoire-app' + self.location.search
self.addEventListener('install', e => e.waitUntil(caches.open(name).then(c => c.addAll(['./', 'icon.svg', 'manifest.webmanifest']))))
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('grimoire-app') && k !== name) await caches.delete(k); await self.clients.claim() })()))
self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('catalog.bin')) return
  const keep = async r => { if (r.ok) (await caches.open(name)).put(request, r.clone()); return r }
  if (request.mode === 'navigate') e.respondWith((async () => {
    try { return await keep(await fetch(request, { signal: AbortSignal.timeout(4000) })) } catch { return (await caches.match('./')) ?? Response.error() }
  })())
  else if (/\/(assets|icons)\/|icon\.svg$|\.webmanifest$/.test(url.pathname)) e.respondWith(caches.match(request).then(hit => hit ?? fetch(request).then(keep)))
})
