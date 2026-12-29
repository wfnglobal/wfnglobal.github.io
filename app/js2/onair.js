/* WFN On Air for the app: adds the live strip (on now, today's guide, next
   countdown) and a films row with a full-screen theatre to the Today screen.
   Reads the same files the daily tasks write (data/today.json,
   ../videos/manifest.json); it changes nothing else, and fails quietly. */
(function () {
  "use strict";
  var BASE = typeof window.WFN_BASE === "string" ? window.WFN_BASE : "/";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function torMin() { var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Toronto", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" }).formatToParts(new Date()); var g = function (t) { return +p.filter(function (x) { return x.type === t; })[0].value; }; return g("hour") * 60 + g("minute") + g("second") / 60; }
  function fmt(m) { return new Date(Date.now() + (m - torMin()) * 60000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }
  var T = null, FILMS = [], SL = [], sel = -1, timer = 0;
  var get = function (u) { return fetch(u, { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
  var ready = Promise.all([get(BASE + "app/data/today.json"), get(BASE + "videos/manifest.json")]).then(function (r) {
    T = r[0]; FILMS = r[1] || [];
    var st = T && T.bibleStudy || {}, se = T && T.sermon || {}, f = FILMS[0] || {};
    var poster = function (k, slug) { return slug ? BASE + "assets/posters/" + k + "/" + slug + ".jpg" : ""; };
    SL = [
      { m: 0, name: "Midnight refuge", title: f.title || "Midnight refuge", what: "A short film for the sleepless", img: f.posterUrl ? BASE + f.posterUrl.replace(/^\//, "") : "", film: f.id },
      { m: 360, name: "Morning prayer", title: (T && T.morning && T.morning.title) || "Command the Morning", what: "Command the Morning", img: poster("study", st.slug), go: "#/morning" },
      { m: 420, name: "Bible study", title: st.title, what: st.ref, img: poster("study", st.slug), go: "#/study/" + st.slug },
      { m: 1080, name: "Prayer for you", title: "Today's declaration", what: (T && T.declaration && T.declaration.ref) || "", img: poster("sermons", se.slug), go: "#/prayer/declaration" },
      { m: 1200, name: "Sermon", title: se.title, what: se.ref, img: poster("sermons", se.slug), go: "#/sermon/" + se.slug },
      { m: 1320, name: "Altar Hour", title: "Before you close your eyes", what: "Night prayer · come as you are", img: poster("sermons", se.slug), go: "#/prayer/night" }
    ];
  });
  function cur() { var n = torMin(), c = SL.length - 1; SL.forEach(function (s, i) { if (n >= s.m) c = i; }); return c; }
  function strip() {
    var c = cur(), s = SL[sel < 0 ? c : sel], n = torMin();
    var lab = (sel < 0 || sel === c) ? '<i class="air-dot"></i>On now · ' + esc(s.name) : (s.m > n ? "Coming up at " + fmt(s.m) : "Replay") + " · " + esc(s.name);
    return '<div class="air-hero ' + (s.film ? "film" : "poster") + '" style="background-image:url(\'' + esc(s.img) + '\')"><div class="air-cap"><span class="air-lab">' + lab + '</span><div class="air-t">' + esc(s.title || s.name) + '</div><div class="air-m">' + esc(s.what || "") + "</div>" +
      (s.film ? '<button class="air-go" data-air-film="' + esc(s.film) + '">▶ Watch</button>' : '<a class="air-go" href="' + esc(s.go) + '">▶ Open</a>') + "</div></div>" +
      '<div class="air-next"><span id="airNextL"></span><b id="airNextC"></b></div><div class="air-row">' +
      SL.map(function (x, i) { return '<button class="air-slot' + (i === c ? " now" : "") + (i === sel ? " sel" : "") + '" data-air-slot="' + i + '">' + fmt(x.m) + "<b>" + esc(x.name) + "</b>" + (i === c ? '<span style="color:#ffb4a8">On now</span>' : x.m > n ? "Later" : "Replay") + "</button>"; }).join("") + "</div>";
  }
  function tick() {
    var l = document.getElementById("airNextL"); if (!l) { clearInterval(timer); timer = 0; return; }
    var n = torMin(), nx = SL.filter(function (s) { return s.m > n; })[0] || SL[0], t = Math.floor((((nx.m - n) + 1440) % 1440) * 60);
    l.textContent = "Up next · " + nx.name + " at " + fmt(nx.m);
    document.getElementById("airNextC").textContent = Math.floor(t / 3600) + ":" + String(Math.floor(t % 3600 / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
  }
  function films() { return FILMS.length ? '<section class="card pad-s" style="margin:0 0 18px"><h2 class="eyebrow" style="margin:0 0 10px">Films</h2><div class="air-films">' + FILMS.slice(0, 10).map(function (f) { return '<button class="air-film" data-air-film="' + esc(f.id) + '"><i style="background-image:url(\'' + esc(BASE + String(f.posterUrl || "").replace(/^\//, "")) + '\')"></i><span>' + esc(f.title) + "</span></button>"; }).join("") + "</div></section>" : ""; }
  function mount() {
    var hero = document.getElementById("votd"); if (!hero || document.getElementById("air") || !SL.length) return;
    var box = document.createElement("section"); box.className = "air"; box.id = "air"; box.setAttribute("aria-label", "On air"); box.innerHTML = strip();
    hero.parentNode.insertBefore(box, hero);
    var fw = document.createElement("div"); fw.innerHTML = films(); if (fw.firstChild) hero.parentNode.insertBefore(fw.firstChild, hero.nextSibling);
    tick(); if (!timer) timer = setInterval(tick, 1000);
    var g = box.querySelector(".air-slot.now"); if (g) box.querySelector(".air-row").scrollLeft = Math.max(0, g.offsetLeft - 18);
  }
  document.addEventListener("click", function (e) {
    var s = e.target.closest("[data-air-slot]"); if (s) { sel = +s.dataset.airSlot; var b = document.getElementById("air"); b.innerHTML = strip(); tick(); return; }
    var f = e.target.closest("[data-air-film]"); if (f) { e.preventDefault(); theatre(f.dataset.airFilm); }
  });
  function theatre(id) {
    var i = Math.max(0, FILMS.map(function (f) { return f.id; }).indexOf(id)), order = FILMS.slice(i).concat(FILMS.slice(0, i)).slice(0, 10);
    var th = document.createElement("div"); th.className = "air-th";
    th.innerHTML = order.map(function (f) { return '<div class="air-reel"><video src="' + esc(BASE + String(f.videoUrl).replace(/^\//, "")) + '" poster="' + esc(BASE + String(f.posterUrl).replace(/^\//, "")) + '" playsinline muted loop preload="metadata"></video><div>' + esc(f.title) + "</div></div>"; }).join("");
    var x = document.createElement("button"); x.className = "air-x"; x.style.right = "14px"; x.textContent = "✕"; x.setAttribute("aria-label", "Close films");
    var snd = document.createElement("button"); snd.className = "air-x"; snd.style.left = "14px"; snd.textContent = "Sound on";
    document.body.append(th, x, snd); var muted = true;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target.querySelector("video"); if (e.isIntersecting) { v.muted = muted; v.play().catch(function () {}); } else v.pause(); }); }, { root: th, threshold: 0.6 });
    [].forEach.call(th.querySelectorAll(".air-reel"), function (r) { io.observe(r); r.querySelector("video").addEventListener("click", function () { this.paused ? this.play() : this.pause(); }); });
    x.onclick = function () { io.disconnect(); th.remove(); x.remove(); snd.remove(); };
    snd.onclick = function () { muted = !muted; [].forEach.call(th.querySelectorAll("video"), function (v) { v.muted = muted; }); snd.textContent = muted ? "Sound on" : "Sound off"; };
  }
  function watch() { var m = document.getElementById("main"); if (!m) return; new MutationObserver(function () { ready.then(mount); }).observe(m, { childList: true }); ready.then(mount); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
})();
