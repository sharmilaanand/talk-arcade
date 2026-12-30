/* Speech Mantra service worker: shows the daily practice reminder and opens the app when it's tapped.
   It does not cache anything (no fetch handler), so app updates keep loading the way they do now. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (err) { p = { data: { body: e.data && e.data.text() } }; }
  // FCM wraps our fields in "data" (or "notification" if one was sent)
  const d = Object.assign({}, p.notification || {}, p.data || {});
  const title = d.title || 'Time to talk!';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || 'A few minutes of Speech Mantra practice today keeps the streak going.',
    icon: 'icons/icon-192.png',
    tag: 'daily-practice',
    renotify: true,
    data: { link: d.link || './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.link) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if (c.url.startsWith(self.registration.scope) && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  })());
});
