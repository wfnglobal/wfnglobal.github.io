// Word and Faith Network — service worker
// Caches the app shell for installability, and the full KJV Bible for offline reading.

// Merge in OneSignal's push worker so it runs under this SAME registration
// (scope /app/) instead of registering a second, separate service worker —
// see "Existing Service Worker Setup" in OneSignal's docs. app/index.html's
// OneSignal.init() points serviceWorkerPath at this file for the same reason.
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

const CACHE_VERSION = "wfn-app-v151";
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
// The Bible and the daily files keep one cache across versions, so an app
// update never downloads the whole Bible again.
const BIBLE_CACHE = "wfn-bible-v1";

const SHELL_ASSETS = [
  "/app/",
  "/app/index.html",
  "/app/classic.html",
  "/app/manifest.webmanifest",
  "/app/css/app2.css",
  "/app/css/wordclimb.css",
  "/app/css/onair.css",
  "/app/js2/core.js",
  "/app/js2/today.js",
  "/app/js2/bible.js",
  "/app/js2/games.js",
  "/app/js2/library.js",
  "/app/js2/refuge.js",
  "/app/js2/climb-diff.js",
  "/app/js2/pages.js",
  "/app/js2/story-data.js",
  "/app/js2/story.js",
  "/app/js2/puzzle.js",
  "/app/js2/you.js",
  "/app/js2/extras.js",
  "/app/js2/climb-refs.js",
  "/app/js2/climb.js",
  "/app/js2/voice.js",
  "/app/js2/onair.js",
  "/app/js/bible.js",
  "/app/js2/content.js",
  "/app/vendor/qrcode.js",
  "/app/js/store.js",
  "/app/js/wfn-tts.js",
  "/app/js/wfn-lookup.js",
  "/app/js/wordclimb.js",
  "/app/icons/icon-192.png",
  "/app/icons/icon-512.png",
];

const SHELL_SET = new Set(SHELL_ASSETS.filter((p) => p !== "/app/"));

async function fillBible() {
  try {
    const bible = await caches.open(BIBLE_CACHE);
    // Move books from an older version's Bible cache instead of downloading them again.
    for (const k of await caches.keys()) {
      if (k === BIBLE_CACHE || !/^wfn-app-.*-bible$/.test(k)) continue;
      const old = await caches.open(k);
      for (const req of await old.keys()) { if (!(await bible.match(req))) { const r = await old.match(req); if (r) await bible.put(req, r); } }
      await caches.delete(k);
    }
    const idxRes = (await bible.match("/app/data/bible/index.json")) || (await fetch("/app/data/bible/index.json"));
    const books = await idxRes.clone().json();
    if (!(await bible.match("/app/data/bible/index.json"))) await bible.put("/app/data/bible/index.json", idxRes);
    for (const b of books) {
      const u = `/app/data/bible/${b.slug}.json`;
      if (!(await bible.match(u))) { try { const r = await fetch(u); if (r.ok) await bible.put(u, r); } catch (e) { return; } }
    }
  } catch (e) {}
}

self.addEventListener("install", (event) => {
  // Only the app's own small files: the new version is ready in a moment.
  event.waitUntil(caches.open(SHELL_CACHE).then((shell) => shell.addAll(SHELL_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("wfn-app-") && k !== SHELL_CACHE && !/-bible$/.test(k)).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "wfn-fill-bible") event.waitUntil(fillBible());
});

// Fetch past the browser's HTTP cache (GitHub Pages serves max-age=600), so
// a fresh deploy of the daily verse/sermon/declaration shows up immediately
// instead of up to 10 minutes later. "no-cache" still revalidates with the
// ETag, so unchanged files cost almost nothing.
function freshFetch(req) {
  if (req.mode === "navigate") return fetch(req.url, { cache: "no-cache", credentials: "same-origin" });
  return fetch(new Request(req, { cache: "no-cache" }));
}

// Network first, but never wait more than `ms` when the phone already has a copy.
function netOrCache(req, cacheName, ms) {
  return (async () => {
    const cache = await caches.open(cacheName);
    const net = freshFetch(req).then((r) => { if (r.ok) cache.put(req, r.clone()); return r; });
    net.catch(() => {});
    const cached = (await cache.match(req)) || (req.mode === "navigate" ? (await cache.match("/app/")) || (await cache.match("/app/index.html")) : undefined);
    if (!cached) {
      try { return await net; } catch (e) { return Response.error(); }
    }
    let usedCopy = false;
    const late = new Promise((res) => setTimeout(() => { usedCopy = true; res(cached); }, ms));
    // If the phone's copy was shown and today's file then arrives, tell the
    // open app so it can redraw with the fresh content.
    if (req.url.indexOf("/app/data/today.json") !== -1) {
      net.then((r) => { if (usedCopy && r.ok) self.clients.matchAll().then((cs) => cs.forEach((c) => c.postMessage({ type: "wfn-fresh-today" }))); }, () => {});
    }
    try { return await Promise.race([net, late]); } catch (e) { return cached; }
  })();
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Today's content snapshot (verse/sermon/declaration): network-first,
  // so the website never shows yesterday's cached content — falls back to
  // cache only when offline.
  if (url.pathname === "/app/data/today.json" || url.pathname === "/app/data/dream-archive.json" || url.pathname === "/app/data/morning-archive.json") {
    event.respondWith(netOrCache(req, BIBLE_CACHE, 3000));
    return;
  }

  // Bible data, chapter summaries, and the names/terms dictionary:
  // cache-first, so anything read once is available offline forever.
  if (url.pathname.startsWith("/app/data/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(BIBLE_CACHE);
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const fresh = await fetch(req);
          if (fresh.ok) cache.put(req, fresh.clone());
          return fresh;
        } catch (e) {
          return cached || Response.error();
        }
      })()
    );
    return;
  }

  // The app's own files (the list above) and opening the app: straight from
  // the phone, so it opens at once, while a fresh copy is fetched in the
  // background for next time. A new version still arrives the usual way
  // (a new sw.js installs, takes over and the app reloads once).
  const key = url.pathname === "/app/index.html" ? "/app/" : url.pathname;
  if (key === "/app/" || SHELL_SET.has(key)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        const cached = await cache.match(key);
        const net = freshFetch(req).then((r) => { if (r.ok) cache.put(key, r.clone()); return r; });
        if (cached) { event.waitUntil(net.catch(() => {})); return cached; }
        try { return await net; } catch (e) { return Response.error(); }
      })()
    );
    return;
  }

  // App shell + everything else under /app/: the network if it answers within
  // 3 seconds, otherwise the copy on the phone (the network copy still lands
  // in the cache for next time). Only a page load ever falls back to the
  // app's start page, never a script or a stylesheet.
  if (url.pathname.startsWith("/app/")) {
    event.respondWith(netOrCache(req, SHELL_CACHE, 3000));
  }
});
