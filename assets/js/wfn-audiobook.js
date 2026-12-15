/*
 * WFN Library — "Listen to this book" audiobook player.
 *
 * Mounts into <div id="wfnAudiobook" data-slug="<slug>"></div> on a book
 * page, loads /assets/library/audio/<slug>/manifest.json (written by
 * tools/audiobook.js) and renders a chapter-by-chapter player. If the
 * manifest isn't there (audio not generated yet), nothing is shown.
 */
(function () {
  "use strict";
  var mount = document.getElementById("wfnAudiobook");
  if (!mount) return;
  var slug = mount.getAttribute("data-slug");
  if (!slug || !window.fetch) return;
  var base = "/assets/library/audio/" + slug + "/";
  var STORE = "wfn-audiobook-" + slug;
  var SPEEDS = [1, 1.25, 1.5, 0.85];

  var CSS = [
    ".wab{max-width:520px;margin:28px auto 0;background:var(--surface,#fff);border:1px solid var(--border,rgba(35,31,24,.11));border-radius:16px;padding:18px 18px 8px;box-shadow:0 10px 30px var(--shadow,rgba(80,64,24,.09));font-family:var(--font-body,Inter,system-ui,sans-serif);color:var(--ink,#231F18);text-align:left}",
    ".wab-head{display:flex;align-items:center;gap:14px}",
    ".wab-play{flex-shrink:0;width:56px;height:56px;border-radius:50%;border:none;background:var(--gold,#9C7A34);color:#FFFDF8;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 16px rgba(156,122,52,.35)}",
    ".wab-play svg{width:24px;height:24px}",
    ".wab-play:active{transform:scale(.95)}",
    ".wab-meta{min-width:0;flex:1}",
    ".wab-kicker{font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--gold,#9C7A34);margin:0 0 3px}",
    ".wab-title{font-family:var(--font-display,Fraunces,Georgia,serif);font-size:1.12rem;font-weight:600;line-height:1.25;margin:0}",
    ".wab-sub{font-size:12.5px;color:var(--ink-3,#8C8370);margin:3px 0 0}",
    ".wab-now{font-size:13px;color:var(--ink-2,#564E3E);margin:14px 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}",
    ".wab-seek{width:100%;margin:0;accent-color:var(--gold,#9C7A34);height:22px;cursor:pointer}",
    ".wab-times{display:flex;justify-content:space-between;font-size:11.5px;color:var(--ink-3,#8C8370);font-variant-numeric:tabular-nums;margin-top:-2px}",
    ".wab-ctrls{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 6px}",
    ".wab-btn{min-width:44px;height:40px;padding:0 12px;border-radius:100px;border:1px solid var(--border,rgba(35,31,24,.11));background:var(--surface-2,#F4EEE0);color:var(--ink,#231F18);font:600 12.5px var(--font-body,Inter,system-ui,sans-serif);display:inline-flex;align-items:center;justify-content:center;gap:4px;cursor:pointer}",
    ".wab-btn svg{width:18px;height:18px}",
    ".wab-list-toggle{display:flex;width:100%;align-items:center;justify-content:space-between;background:none;border:none;border-top:1px solid var(--border,rgba(35,31,24,.11));padding:12px 2px 10px;margin-top:6px;font:600 13px var(--font-body,Inter,system-ui,sans-serif);color:var(--ink,#231F18);cursor:pointer}",
    ".wab-list-toggle svg{width:16px;height:16px;transition:transform .2s}",
    ".wab-list-toggle[aria-expanded=true] svg{transform:rotate(180deg)}",
    ".wab-list{list-style:none;margin:0 0 8px;padding:0}",
    ".wab-list li{display:flex;align-items:center;gap:8px;border-top:1px solid var(--border,rgba(35,31,24,.11))}",
    ".wab-track{flex:1;min-width:0;display:flex;align-items:baseline;gap:10px;background:none;border:none;padding:11px 2px;text-align:left;cursor:pointer;color:var(--ink,#231F18);font:500 13.5px/1.35 var(--font-body,Inter,system-ui,sans-serif)}",
    ".wab-track .n{font-family:var(--font-display,Fraunces,Georgia,serif);font-style:italic;color:var(--gold,#9C7A34);width:18px;flex-shrink:0}",
    ".wab-track .t{flex:1;min-width:0}",
    ".wab-track .d{font-size:11.5px;color:var(--ink-3,#8C8370);font-variant-numeric:tabular-nums;flex-shrink:0}",
    ".wab-list li.is-current .wab-track{color:var(--gold,#9C7A34);font-weight:700}",
    ".wab-dl{flex-shrink:0;width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;color:var(--ink-3,#8C8370);border-radius:50%}",
    ".wab-dl svg{width:16px;height:16px}",
    ".wab-dl:hover{color:var(--gold,#9C7A34)}",
    "@media print{.wab{display:none!important}}"
  ].join("\n");

  var ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>'
  };

  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (sec < 10 ? "0" : "") + sec;
  }
  function total(s) {
    var mins = Math.round(s / 60), h = Math.floor(mins / 60), m = mins % 60;
    return h ? h + " hr " + m + " min" : m + " min";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function load() { try { return JSON.parse(localStorage.getItem(STORE) || "null") || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) {} }

  fetch(base + "manifest.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(function () { /* no audio for this book yet: stay hidden */ });

  function render(man) {
    if (!man || !man.tracks || !man.tracks.length) return;
    var tracks = man.tracks;
    var sum = tracks.reduce(function (a, t) { return a + (t.duration || 0); }, 0);
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var state = load();
    var cur = Math.min(Math.max(state.track || 0, 0), tracks.length - 1);
    var speedIdx = Math.max(0, SPEEDS.indexOf(state.speed || 1));

    mount.innerHTML =
      '<section class="wab" aria-label="Audiobook">' +
        '<div class="wab-head">' +
          '<button class="wab-play" type="button" aria-label="Play">' + ICON.play + '</button>' +
          '<div class="wab-meta">' +
            '<p class="wab-kicker">Audiobook</p>' +
            '<h2 class="wab-title">Listen to this book</h2>' +
            '<p class="wab-sub">Read by ' + esc(man.voice || "Andrew") + ' &middot; ' + total(sum) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="wab-now" aria-live="polite"></p>' +
        '<input class="wab-seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Seek">' +
        '<div class="wab-times"><span class="wab-cur">0:00</span><span class="wab-dur">0:00</span></div>' +
        '<div class="wab-ctrls">' +
          '<button class="wab-btn wab-back" type="button" aria-label="Back 15 seconds">' + ICON.back + '15</button>' +
          '<button class="wab-btn wab-speed" type="button" aria-label="Playback speed">1&times;</button>' +
          '<button class="wab-btn wab-fwd" type="button" aria-label="Forward 30 seconds">30' + ICON.fwd + '</button>' +
        '</div>' +
        '<button class="wab-list-toggle" type="button" aria-expanded="false">Chapters (' + tracks.length + ')' + ICON.chev + '</button>' +
        '<ol class="wab-list" hidden>' +
          tracks.map(function (t, i) {
            return '<li data-i="' + i + '">' +
              '<button class="wab-track" type="button"><span class="n">' + (i === 0 ? "&#10022;" : i) + '</span><span class="t">' + esc(t.title) + '</span><span class="d">' + fmt(t.duration) + '</span></button>' +
              '<a class="wab-dl" href="' + base + esc(t.file) + '" download aria-label="Download ' + esc(t.title) + '">' + ICON.dl + '</a>' +
            '</li>';
          }).join("") +
        '</ol>' +
      '</section>';

    var $ = function (sel) { return mount.querySelector(sel); };
    var audio = new Audio();
    audio.preload = "none";
    var playBtn = $(".wab-play"), seek = $(".wab-seek"), now = $(".wab-now");
    var curEl = $(".wab-cur"), durEl = $(".wab-dur"), speedBtn = $(".wab-speed");
    var list = $(".wab-list"), toggle = $(".wab-list-toggle");
    var seeking = false, pendingTime = 0;

    function setSpeed() {
      audio.playbackRate = SPEEDS[speedIdx];
      speedBtn.innerHTML = String(SPEEDS[speedIdx]).replace(/^0/, "0") + "&times;";
    }
    function persist() { save({ track: cur, time: audio.currentTime || pendingTime || 0, speed: SPEEDS[speedIdx] }); }
    function highlight() {
      Array.prototype.forEach.call(list.children, function (li, i) { li.classList.toggle("is-current", i === cur); });
      now.textContent = tracks[cur].title;
      durEl.textContent = fmt(tracks[cur].duration);
    }
    function setTrack(i, time, autoplay) {
      cur = i;
      pendingTime = time || 0;
      audio.src = base + tracks[i].file;
      audio.preload = autoplay ? "auto" : "none";
      highlight();
      curEl.textContent = fmt(pendingTime);
      seek.value = tracks[i].duration ? Math.round((pendingTime / tracks[i].duration) * 1000) : 0;
      updateSession();
      if (autoplay) play();
    }
    function play() {
      setSpeed();
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    }
    function updateSession() {
      if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: tracks[cur].title,
          artist: "Oladapo Olaleye · Word and Faith Network",
          album: man.title || "",
          artwork: [{ src: "/assets/library/" + slug + "-cover.jpg", sizes: "1200x1800", type: "image/jpeg" }]
        });
      } catch (e) {}
    }

    audio.addEventListener("loadedmetadata", function () {
      if (pendingTime) { try { audio.currentTime = pendingTime; } catch (e) {} pendingTime = 0; }
      setSpeed();
    });
    audio.addEventListener("play", function () { playBtn.innerHTML = ICON.pause; playBtn.setAttribute("aria-label", "Pause"); });
    audio.addEventListener("pause", function () { playBtn.innerHTML = ICON.play; playBtn.setAttribute("aria-label", "Play"); persist(); });
    audio.addEventListener("timeupdate", function () {
      var d = audio.duration || tracks[cur].duration || 0;
      if (!seeking) seek.value = d ? Math.round((audio.currentTime / d) * 1000) : 0;
      curEl.textContent = fmt(audio.currentTime);
      if (audio.duration) durEl.textContent = fmt(audio.duration);
      if (Math.floor(audio.currentTime) % 5 === 0) persist();
    });
    audio.addEventListener("ended", function () {
      if (cur < tracks.length - 1) setTrack(cur + 1, 0, true);
      else { save({ track: 0, time: 0, speed: SPEEDS[speedIdx] }); }
    });

    playBtn.addEventListener("click", function () { if (audio.paused) play(); else audio.pause(); });
    $(".wab-back").addEventListener("click", function () { audio.currentTime = Math.max(0, (audio.currentTime || 0) - 15); });
    $(".wab-fwd").addEventListener("click", function () {
      var d = audio.duration || tracks[cur].duration || 0;
      audio.currentTime = Math.min(d ? d - 0.5 : Infinity, (audio.currentTime || 0) + 30);
    });
    speedBtn.addEventListener("click", function () { speedIdx = (speedIdx + 1) % SPEEDS.length; setSpeed(); persist(); });
    seek.addEventListener("input", function () {
      seeking = true;
      var d = audio.duration || tracks[cur].duration || 0;
      curEl.textContent = fmt((seek.value / 1000) * d);
    });
    seek.addEventListener("change", function () {
      var d = audio.duration || tracks[cur].duration || 0;
      var t = (seek.value / 1000) * d;
      if (audio.readyState > 0) audio.currentTime = t; else pendingTime = t;
      seeking = false;
      persist();
    });
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      list.hidden = open;
    });
    list.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest(".wab-track");
      if (!btn) return;
      var i = parseInt(btn.parentNode.getAttribute("data-i"), 10);
      setTrack(i, 0, true);
    });

    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.setActionHandler("previoustrack", function () { if (cur > 0) setTrack(cur - 1, 0, true); });
        navigator.mediaSession.setActionHandler("nexttrack", function () { if (cur < tracks.length - 1) setTrack(cur + 1, 0, true); });
        navigator.mediaSession.setActionHandler("seekbackward", function () { audio.currentTime = Math.max(0, audio.currentTime - 15); });
        navigator.mediaSession.setActionHandler("seekforward", function () { audio.currentTime = audio.currentTime + 30; });
      } catch (e) {}
    }
    window.addEventListener("pagehide", persist);

    setSpeed();
    setTrack(cur, state.track === cur ? state.time || 0 : 0, false);
  }
})();
