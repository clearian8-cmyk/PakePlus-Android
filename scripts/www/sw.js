/* 碎片灵感连接器 - Service Worker
 * 作用：第一次打开后把页面本身缓存起来，之后断网也能打开。
 * 模型文件由 Transformers.js 自己用浏览器缓存管理，不经过这里。
 * 改动页面后把 CACHE 版本号 +1，旧缓存会在 activate 时清掉。
 */
var CACHE = 'fragment-links-v2';
var CORE = ['./', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
var CDN_HOSTS = ['cdn.jsdelivr.net'];

self.addEventListener('install', function (ev) {
  ev.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).catch(function () {}));
  self.skipWaiting();
});

/* 页面喊“刷新”时立刻接管，配合 index.html 的新版本提示 */
self.addEventListener('message', function (ev) {
  if (ev.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', function (ev) {
  ev.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (ev) {
  var req = ev.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  /* 页面本身：先拿网络，失败就用缓存 */
  if (req.mode === 'navigate') {
    ev.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./', copy); });
        return res;
      }).catch(function () {
        return caches.match('./').then(function (r) { return r || caches.match(req); });
      })
    );
    return;
  }

  var sameOrigin = url.origin === location.origin;
  var isCdn = CDN_HOSTS.some(function (h) { return url.hostname === h; });

  if (!sameOrigin && !isCdn) return;

  /* 静态资源和库文件：先用缓存，后台更新 */
  ev.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
