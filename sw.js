/* Portal moved to https://thathaclan.github.io/ — this worker removes itself and its caches. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate('https://thathaclan.github.io/'));
  })());
});
self.addEventListener('fetch', () => {});
