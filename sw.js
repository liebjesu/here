/* HERE. 홈 화면 앱용 서비스 워커
   - 앱 화면은 기기에 보관한 것으로 바로 엶 (인터넷을 기다리지 않음)
   - 열 때마다 뒤에서 version.json 을 확인 → 새 버전이면 바뀐 조각만 받아 두고, 모두 받은 뒤에만 새 화면으로 바꿈
     (앱의 checkVersion 이 새로고침. 앱에 문제가 있어도 다음에 열면 새 버전)
   - 이름에 지문이 붙은 조각(app.지문.js 등)은 내용이 바뀌면 이름도 바뀌므로 한 번 받으면 다시 받지 않음
   - 구글 · 빠른 길(데이터) 요청은 건드리지 않음 */
var CACHE = 'here-v3', WAIT = 2500, HOME = new URL('./', self.location).href;
var PART = /(?:app|style|art|icons-[a-z]+)\.[0-9a-f]{10}\.(?:js|css)/g, ICON = /^icons-/;
var one = null;   // 새 버전 받기는 한 번에 하나만
function open_() { return caches.open(CACHE); }
function parts(html) { var o = {}; (html.match(PART) || []).forEach(function (n) { o[n] = 1; }); return Object.keys(o); }
function buildOf(html) { return (/HERE_B='(\d+)'/.exec(html) || [])[1] || ''; }
function text(c) { return c.match(HOME).then(function (r) { return r ? r.text() : ''; }); }
function good(r, n) { return r.ok && (/\.css$/.test(n) ? /css/ : /javascript/).test(r.headers.get('Content-Type') || ''); }
/** 조각 하나를 끝까지 받아 보관 (이미 있으면 그대로) */
function part(c, n) {
  var u = HOME + n;
  return c.match(u).then(function (hit) {
    return hit || fetch(u).then(function (r) {
      if (!good(r, n)) throw new Error(n);
      return r.blob().then(function (b) { return c.put(u, new Response(b, { status: 200, headers: r.headers })); });
    });
  });
}
/** v 버전 화면과 조각을 모두 받은 뒤 바꿈. 하나라도 못 받으면 그대로 둠 */
function update(v) {
  if (one) return one;
  one = open_().then(function (c) {
    return text(c).then(function (old) {
      if (v && buildOf(old) === v) return true;
      return fetch(HOME + '?v=' + (v || Date.now()), { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error('home');
        return r.text().then(function (html) {
          var L = parts(html), was = parts(old), b = buildOf(html);
          if (!b || (v && b !== v) || !L.length) throw new Error('아직 옛 화면');
          // 그림 아이콘 묶음은 이 기기가 쓰던 디자인 것만
          var used = was.filter(function (n) { return ICON.test(n); }), have = [];
          return Promise.all(used.map(function (n) { return c.match(HOME + n).then(function (x) { if (x) have.push(n.split('.')[0]); }); })).then(function () {
            return Promise.all(L.filter(function (n) { return !ICON.test(n) || have.indexOf(n.split('.')[0]) >= 0; }).map(function (n) { return part(c, n); }));
          }).then(function () {
            return c.put(HOME, new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
          }).then(function () {   // 이번 것과 바로 앞 것만 남김 (열려 있는 옛 화면이 아직 쓸 수 있음)
            return c.keys().then(function (K) { return Promise.all(K.map(function (q) {
              var n = q.url.split('/').pop(); PART.lastIndex = 0;
              return PART.test(n) && L.indexOf(n) < 0 && was.indexOf(n) < 0 ? c.delete(q) : null;
            })); });
          }).then(function () { return true; });
        });
      });
    });
  });
  var end = function () { one = null; }; one.then(end, end);
  return one;
}
/** 새 버전이 있는지 확인하고 있으면 받아 둠 */
function look() {
  return fetch(HOME + 'version.json?_=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { return j && j.v ? update(String(j.v)) : null; }).catch(function () {});
}
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(update('').catch(function () {}));   // 못 받아도 설치는 됨 → 다음에 열 때 다시
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (K) { return Promise.all(K.filter(function (k) { return /^here-v\d+$/.test(k) && k !== CACHE; }).map(function (k) { return caches.delete(k); })); })
    .catch(function () {}).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || /version\.json$/.test(url.pathname)) return;
  var path = url.origin + url.pathname, name = path.split('/').pop();
  var home = path === HOME || path === HOME + 'index.html';
  if (home && req.headers.get('X-Here-Full')) {   // 앱이 새 버전을 끝까지 받아 달라고 함
    e.respondWith(look().then(function () { return open_(); }).then(text).then(function (t) { return new Response(t, { status: t ? 200 : 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }); })
      .catch(function () { return new Response('', { status: 503 }); }));
    return;
  }
  if (home) {
    var got = open_().then(function (c) { return c.match(HOME); }).catch(function () {});
    e.respondWith(got.then(function (hit) { return hit || fetch(req.url, { cache: 'no-store' }); }));
    e.waitUntil(got.then(function () { return look(); }));
    return;
  }
  PART.lastIndex = 0;
  if (path === HOME + name && PART.test(name)) {
    var kept = open_().then(function (c) { return part(c, name).then(function () { return c.match(path); }); });
    e.respondWith(kept.then(function (r) { return r || fetch(req.url); }, function () { return fetch(req.url); }));
    return;
  }
  // 그 밖의 파일(설치 안내서 · 아이콘): 인터넷 먼저, 늦으면 보관한 것
  var net = fetch(req.mode === 'navigate' ? req.url : req, { cache: 'no-store' });
  var saved = net.then(function (res) { return res.clone().blob().then(function (b) {
    return res.ok ? open_().then(function (c) { return c.put(path, new Response(b, { status: 200, headers: res.headers })); }).catch(function () {}) : null;
  }); });
  e.waitUntil(saved.catch(function () {}));
  e.respondWith(caches.match(path).catch(function () {}).then(function (hit) {
    if (!hit) return net;
    return new Promise(function (ok) {
      var t = setTimeout(function () { ok(hit); }, WAIT);
      saved.then(function () { return net; }).then(function (res) { clearTimeout(t); ok(res.status >= 500 ? hit : res); }, function () { clearTimeout(t); ok(hit); });
    });
  }));
});
