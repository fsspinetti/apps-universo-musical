// Avisos de venta del panel de anuncios (hecho por Claude)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) { d = { title: 'Venta nueva', body: e.data ? e.data.text() : '' }; }
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title || 'Venta nueva', { body: d.body || '', icon: 'media/icono-192.png', badge: 'media/icono-192.png', tag: 'venta-' + Date.now(), renotify: true, vibrate: [200, 100, 200], data: { url: d.url || '/anuncios/' } });
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    cs.forEach(c => c.postMessage({ tipo: 'venta' }));
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of cs) { if (c.url.includes('/anuncios/')) { await c.focus(); return; } }
    await self.clients.openWindow(e.notification.data.url);
  })());
});
