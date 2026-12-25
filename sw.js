/* HERE. 홈 화면 앱용 서비스 워커
   - 인터넷에서 새 화면을 먼저 받음 (업데이트가 바로 반영)
   - 인터넷이 느려 WAIT 안에 다 못 받거나 끊겼으면 마지막으로 받은 화면을 먼저 보여 주고, 새 화면은 뒤에서 마저 받아 둠
     (새 버전이면 앱의 checkVersion 이 다 받은 뒤에 새로고침)
   - 구글(데이터) 요청은 건드리지 않음 */
var CACHE = 'here-v2', WAIT = 2500;
/** 앱 화면은 주소 뒤에 무엇이 붙어도 한 벌만 보관 */
function keyOf(req) {
  var u = new URL(req.url), home = new URL('./', self.location).pathname;
  return u.origin + (u.pathname === home + 'index.html' ? home : u.pathname);
}
function put(key, res) { return caches.open(CACHE).then(function (c) { return c.put(key, res); }).catch(function () {}); }
self.addEventListener('install', function (e) {
  self.skipWaiting();
  // 첫 설치 때 화면을 받아 둠 (못 받아도 설치는 됨)
  e.waitUntil(Promise.all(['./', 'config.js'].map(function (p) {
    var u = new URL(p, self.location).href;
    return fetch(u, { cache: 'no-store' }).then(function (r) { if (r.ok) return put(u, r); }).catch(function () {});
  })));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.delete('here-v1').catch(function () {}).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || /version\.json$/.test(url.pathname)) return;
  var key = keyOf(req), full = req.headers.get('X-Here-Full');   // 앱이 새 버전을 끝까지 받을 때는 기다림
  // 화면 이동(navigate) 요청은 옵션을 붙여 다시 만들 수 없어서 주소로 새로 요청
  var net = fetch(req.mode === 'navigate' || full ? req.url : req, { cache: 'no-store' });
  // 끝까지 다 받은 것만 보관
  var saved = net.then(function (res) { return res.clone().blob().then(function (b) {
    return res.ok ? put(key, new Response(b, { status: 200, headers: res.headers })) : null;
  }); });
  e.waitUntil(saved.catch(function () {}));
  if (full) { e.respondWith(net.then(function (res) { return saved.then(function () { return res; }); })); return; }
  e.respondWith(caches.match(key).catch(function () {}).then(function (hit) {
    if (!hit) return net;   // 보관한 것이 없으면 끝까지 기다림
    return new Promise(function (ok) {
      var t = setTimeout(function () { ok(hit); }, WAIT);
      saved.then(function () { return net; }).then(function (res) { clearTimeout(t); ok(res.status >= 500 ? hit : res); }, function () { clearTimeout(t); ok(hit); });
    });
  }));
});
