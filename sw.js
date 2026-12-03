// 설치용 최소 서비스 워커: 아무것도 저장해 두지 않고, 요청은 그대로 네트워크로 보낸다(항상 최신 화면).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
