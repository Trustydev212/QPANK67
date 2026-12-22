/* Offline cache: network-first for pages, cache-first for static assets. Bump VERSION on every release. */
var VERSION = "qpan-v46";
var ASSETS = ["./", "index.html", "css/style.css", "js/config.js", "js/questions.js", "js/questions-hp2.js", "js/oral-hp3.js", "js/explanations.js", "js/guide.js", "js/app.js", "assets/logo.png", "assets/favicon.png", "assets/fire-1.webp", "assets/fire-2.webp", "assets/fire-3.webp", "assets/mascot-hello.webp", "assets/mascot-fire.webp", "assets/mascot-scan.webp", "assets/mascot-trophy.webp", "assets/mascot-study.webp", "assets/mascot-sad.webp", "manifest.webmanifest"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Network first and revalidate with the server (skips the 10-minute browser cache) so fixes show up right away; cache is the offline fallback.
  e.respondWith(fetch(req, { cache: "no-cache" }).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match("index.html"); });
  }));
});
