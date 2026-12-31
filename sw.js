// 페이지가 닫혀 있어도 알림을 받는 부분 (서비스 워커)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', ev => ev.waitUntil(self.clients.claim()));
// 알림 서버에서 온 내용을 화면에 띄운다
self.addEventListener('push', ev => {
  let m = {}; try { m = ev.data.json(); } catch { }
  ev.waitUntil(self.registration.showNotification(m.title || '시험 알림', { body:m.text || '', icon:'icon.png' }));
});
// 알림을 누르면 열려 있는 페이지를 앞으로 가져오고, 없으면 새로 연다
self.addEventListener('notificationclick', ev => {
  ev.notification.close();
  ev.waitUntil((async () => {
    const [page] = await self.clients.matchAll({ type:'window', includeUncontrolled:true });
    if (page) { page.postMessage('opened'); return page.focus(); }
    return self.clients.openWindow('./#push');
  })());
});
