// Opens the app without a connection. The card list and the collection are kept by the app itself.
const name = 'grimoire-app' + self.location.search
const assets = ["assets/index-CB65wSdq.js","assets/index-BotVT1Z7.css","assets/worker-DMpOtE2Z.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js"]
self.addEventListener('install', e => e.waitUntil(caches.open(name).then(c => c.addAll(['./', 'icon.svg', 'manifest.webmanifest', ...assets]))))
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('grimoire-app') && k !== name) await caches.delete(k); await self.clients.claim() })()))
self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope) || url.pathname.endsWith('catalog.bin')) return
  const keep = async r => { if (r.ok) await caches.open(name).then(c => c.put(request, r.clone())).catch(() => {}); return r }
  if (request.mode === 'navigate') e.respondWith((async () => {
    try { return await keep(await fetch(request, { signal: AbortSignal.timeout(4000) })) } catch { return (await (await caches.open(name)).match('./')) ?? Response.error() }
  })())
  else if (/\/(assets|icons)\/|icon\.svg$|\.webmanifest$/.test(url.pathname)) e.respondWith(caches.open(name).then(c => c.match(request, { ignoreVary: true })).then(hit => hit ?? fetch(request).then(keep)))
})
