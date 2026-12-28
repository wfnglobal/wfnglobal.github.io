/*
 * WFN engage: keeps readers with Word and Faith Network after they finish.
 *
 *  - Sermon and study pages (.closing-card): replaces the "follow us on X"
 *    ending with "Keep going": two related pieces to read next (from
 *    /search-index.json), a "Share this verse" picture and the email list.
 *  - Home page (#wfnToday): "Today with WFN", three small steps a day (verse,
 *    study, prayer) with a seven-day streak, saved only on the reader's own
 *    device (localStorage), no sign-up.
 *
 * Plain script, no libraries. Everything fails quietly: if anything here
 * breaks, the page underneath still reads normally.
 */
(function () {
  "use strict";
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) { if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function track(name, params) { try { if (window.gtag) window.gtag("event", name, params || {}); } catch (e) {} }
  function localDay(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var indexPromise = null;
  function loadIndex() {
    if (!indexPromise) indexPromise = fetch("/search-index.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) { return d.items || []; }).catch(function () { return []; });
    return indexPromise;
  }
  function loadToday() { return fetch("/app/data/today.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).catch(function () { return null; }); }

  var CSS = "" +
    ".wk{margin-top:44px;padding-top:32px;border-top:1px solid var(--border)}" +
    ".wk h3{font-family:var(--font-display);font-size:1.6rem;font-weight:600;margin:0 0 6px}" +
    ".wk p.wk-sub{color:var(--ink-2);margin:0 0 18px;font-size:15px}" +
    ".wk-cards{display:grid;gap:12px}" +
    ".wk-card{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:10px;text-decoration:none;color:inherit;min-height:64px}" +
    ".wk-card img,.wk-card .wk-ph{width:72px;height:90px;object-fit:cover;border-radius:10px;background:var(--gold-light,#D3AE75)}" +
    ".wk-card b{display:block;font-family:var(--font-display);font-size:18px;line-height:1.25}" +
    ".wk-card small{display:block;color:var(--gold);font-weight:600;font-size:12.5px;margin-top:4px}" +
    ".wk-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}" +
    ".wk-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 20px;border-radius:100px;border:1.5px solid var(--gold);background:var(--gold);color:#FFFDF8;font:600 14px/1 var(--font-body,inherit);cursor:pointer;text-decoration:none}" +
    ".wk-btn.o{background:transparent;color:var(--ink)}" +
    ".wk-btn:focus-visible,.wk-card:focus-visible,.wk-in:focus-visible,.wt-step:focus-visible{outline:3px solid var(--gold);outline-offset:2px}" +
    ".wk-mail{margin-top:22px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:18px}" +
    ".wk-mail b{font-family:var(--font-display);font-size:19px;display:block;margin-bottom:4px}" +
    ".wk-mail form{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}" +
    ".wk-in{flex:1 1 200px;min-height:46px;border:1px solid var(--border);border-radius:100px;padding:0 16px;font-size:16px;background:var(--bg,#fff);color:var(--ink)}" +
    ".wk-note{font-size:13.5px;color:var(--ink-3,#8C8678);margin-top:8px}" +
    ".wk-x{display:block;margin-top:18px;font-size:13.5px;color:var(--ink-3,#8C8678)}" +
    ".wk-x a{color:inherit}" +
    ".wt{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:20px;margin:0 0 22px}" +
    ".wt h3{font-family:var(--font-display);font-size:1.45rem;font-weight:600;margin:2px 0 4px}" +
    ".wt .wt-k{font-size:12.5px;font-weight:600;color:var(--gold)}" +
    ".wt-steps{display:grid;gap:8px;margin:14px 0}" +
    "@media(min-width:820px){.wt-steps{grid-template-columns:repeat(3,minmax(0,1fr))}}" +
    ".wt-step{display:grid;grid-template-columns:32px minmax(0,1fr);gap:12px;align-items:center;text-align:left;background:var(--bg,#FAF8F3);border:1px solid var(--border);border-radius:14px;padding:12px;min-height:60px;cursor:pointer;color:inherit;font:inherit;text-decoration:none}" +
    ".wt-ck{width:30px;height:30px;border-radius:50%;border:2px solid var(--gold);display:grid;place-items:center;color:#fff;font-weight:700;font-size:15px}" +
    ".wt-step.done .wt-ck{background:#6F8C7D;border-color:#6F8C7D}" +
    ".wt-step b{display:block;font-weight:600;font-size:15px;line-height:1.3}" +
    ".wt-step small{color:var(--ink-3,#8C8678);font-size:12.5px}" +
    ".wt-verse{margin:4px 0 0;padding:12px 14px;border-radius:12px;background:var(--gold-wash,#F1E7D5);font-family:var(--font-display);font-style:italic;font-size:17px;line-height:1.5}" +
    ".wt-days{display:flex;gap:6px;margin-top:8px}" +
    ".wt-days span{flex:1;height:34px;border-radius:9px;background:var(--surface-3,#EEE5D2);display:grid;place-items:center;font-size:11.5px;font-weight:600;color:var(--ink-3,#8C8678)}" +
    ".wt-days span.on{background:var(--gold);color:#fff}" +
    ".wt-msg{font-size:13.5px;font-weight:600;color:var(--gold);margin-top:10px}";
  document.head.appendChild(el("style", {}, CSS));

  /* ---------- Today with WFN ---------- */
  var T_KEY = "wfn-today-steps", D_KEY = "wfn-today-days";
  function todayState() {
    var s = LS.get(T_KEY, null);
    if (!s || s.day !== localDay()) s = { day: localDay(), done: [] };
    return s;
  }
  function markStep(id) {
    var s = todayState();
    if (s.done.indexOf(id) < 0) s.done.push(id);
    LS.set(T_KEY, s);
    if (s.done.length >= 3) {
      var days = LS.get(D_KEY, []);
      if (days.indexOf(s.day) < 0) { days.push(s.day); days = days.slice(-60); LS.set(D_KEY, days); track("today_complete"); }
    }
    return s;
  }
  function streak() {
    var days = LS.get(D_KEY, []), n = 0, d = new Date();
    if (days.indexOf(localDay(d)) < 0) d.setDate(d.getDate() - 1);
    while (days.indexOf(localDay(d)) >= 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function renderToday(box, t) {
    if (!t || !t.verse) return;
    var study = t.bibleStudy || {};
    var steps = [
      { id: "verse", title: "Read the verse", sub: t.verse.ref || "1 min", href: null },
      { id: "study", title: study.title || "Today's Bible study", sub: "Bible study · about 6 min", href: study.slug ? "/study/" + encodeURIComponent(study.slug) + ".html" : "/study/" },
      { id: "prayer", title: "Pray today's declaration", sub: (t.declaration && t.declaration.ref) || "2 min", href: "#prayer" }
    ];
    function draw() {
      var s = todayState(), n = streak(), all = s.done.length >= 3;
      var days = LS.get(D_KEY, []), row = "", d = new Date();
      d.setDate(d.getDate() - 6);
      for (var i = 0; i < 7; i++) {
        var key = localDay(d);
        row += '<span class="' + (days.indexOf(key) >= 0 ? "on" : "") + '">' + "SMTWTFS".charAt(d.getDay()) + "</span>";
        d.setDate(d.getDate() + 1);
      }
      var msg = all ? (n > 1 ? n + "-day streak. Well done, see you tomorrow." : "Today is done. Come back tomorrow to start a streak.")
        : (n > 0 ? n + "-day streak · finish today's three steps to make it " + (n + 1) : "Three small steps, about ten minutes. Finish all three to start a streak.");
      box.innerHTML = '<div class="wt"><span class="wt-k">Today with WFN</span><h3>' + esc(t.verse.text ? "Your ten minutes with God" : "Today") + "</h3>" +
        '<div class="wt-steps">' + steps.map(function (st) {
          var on = s.done.indexOf(st.id) >= 0;
          var inner = '<span class="wt-ck">' + (on ? "&#10003;" : "") + "</span><span><b>" + esc(st.title) + "</b><small>" + esc(st.sub) + "</small></span>";
          return st.href ? '<a class="wt-step' + (on ? " done" : "") + '" data-id="' + st.id + '" href="' + esc(st.href) + '">' + inner + "</a>"
            : '<button type="button" class="wt-step' + (on ? " done" : "") + '" data-id="' + st.id + '">' + inner + "</button>";
        }).join("") + "</div>" +
        (s.done.indexOf("verse") >= 0 ? '<p class="wt-verse">&ldquo;' + esc(t.verse.text) + "&rdquo; " + esc(t.verse.ref || "") + "</p>" : "") +
        '<p class="wt-msg">' + esc(msg) + '</p><div class="wt-days" aria-label="This week">' + row + "</div></div>";
      Array.prototype.forEach.call(box.querySelectorAll(".wt-step"), function (b) {
        b.addEventListener("click", function () { markStep(b.getAttribute("data-id")); track("today_step", { step: b.getAttribute("data-id") }); draw(); });
      });
    }
    draw();
  }
  var todayBox = document.getElementById("wfnToday");
  if (todayBox) loadToday().then(function (t) { renderToday(todayBox, t); });

  /* ---------- Keep going (sermon and study pages) ---------- */
  var closing = document.querySelector("main .closing-card");
  if (!closing) return;
  var path = location.pathname;
  var pageType = path.indexOf("/study/") === 0 ? "study" : "sermon";
  var refEl = document.querySelector(".scripture .scripture-ref");
  var textEl = document.querySelector(".scripture .scripture-text");
  var ref = refEl ? refEl.textContent.replace(/,\s*KJV\s*$/i, "").trim() : "";
  var verseText = textEl ? textEl.textContent.trim().replace(/^["“]|["”]$/g, "") : "";
  var book = ref.replace(/\s*\d+[:\d\-–, ]*$/, "").trim();
  var title = (document.querySelector("h1") || {}).textContent || document.title;

  // Reaching the end of today's study counts as a "Today with WFN" step.
  loadToday().then(function (t) {
    var slug = t && t.bibleStudy && t.bibleStudy.slug;
    if (!slug || path !== "/study/" + slug + ".html") return;
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { markStep("study"); io.disconnect(); } });
    io.observe(closing);
  });

  var wrap = el("section", { "class": "wk", "aria-label": "Keep going" });
  wrap.innerHTML = '<h3>Keep going</h3><p class="wk-sub">Read on while the word is fresh.</p><div class="wk-cards" id="wkCards"></div>' +
    '<div class="wk-row">' + (verseText ? '<button type="button" class="wk-btn" id="wkShare">Share this verse</button>' : "") +
    '<a class="wk-btn o" href="/prayer-wall/">Pray with us</a></div>' +
    '<div class="wk-mail"><b>Get the Word in your inbox</b><span class="wk-note" style="margin:0">Email from WFN when there\'s something worth sending. No spam, unsubscribe any time.</span>' +
    '<form id="wkForm"><label class="sr-only" for="wkEmail" style="position:absolute;left:-9999px">Email address</label><input class="wk-in" type="email" id="wkEmail" placeholder="you@example.com" required autocomplete="email">' +
    '<button class="wk-btn" type="submit" id="wkJoin">Join</button></form><p class="wk-note" id="wkMsg" hidden></p></div>' ;
  closing.parentNode.replaceChild(wrap, closing);

  loadIndex().then(function (items) {
    var others = items.filter(function (i) { return i.url !== path && i.type !== "film" && i.type !== "book"; });
    var same = others.filter(function (i) { return book && i.ref && i.ref.indexOf(book) === 0; });
    var pick = [];
    function take(list, n) { list.forEach(function (i) { if (pick.length < n && pick.indexOf(i) < 0) pick.push(i); }); }
    take(same.filter(function (i) { return i.type !== pageType; }), 1);
    take(same, 1);
    take(others.filter(function (i) { return i.type !== pageType; }), pick.length ? 2 : 1);
    take(others, 2);
    var box = document.getElementById("wkCards");
    box.innerHTML = pick.slice(0, 2).map(function (i) {
      return '<a class="wk-card" href="' + esc(i.url) + '">' + (i.img ? '<img src="' + esc(i.img) + '" alt="" loading="lazy" width="72" height="90">' : '<span class="wk-ph"></span>') +
        "<span><b>" + esc(i.title) + "</b><small>" + (i.type === "study" ? "Bible study" : "Sermon") + (i.ref ? " · " + esc(i.ref) : "") + "</small></span></a>";
    }).join("");
    Array.prototype.forEach.call(box.querySelectorAll("a"), function (a) { a.addEventListener("click", function () { track("keep_going_click", { to: a.getAttribute("href") }); }); });
  });

  /* Email list: same HubSpot form as the home page's "Get the Word in Your Inbox". */
  var form = document.getElementById("wkForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("wkEmail"), msg = document.getElementById("wkMsg"), btn = document.getElementById("wkJoin");
    btn.disabled = true; btn.textContent = "Joining…";
    fetch("https://api.hsforms.com/submissions/v3/integration/submit/343790969/ada88d1d-4e62-470a-8372-4128f7a626b7", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields: [{ name: "email", value: input.value }], context: { pageUri: location.href, pageName: document.title } })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      msg.textContent = "Thank you. You're on the list."; msg.hidden = false; form.reset(); track("letter_signup", { from: pageType });
    }).catch(function () {
      msg.textContent = "That didn't go through. Please try again in a moment."; msg.hidden = false;
    }).then(function () { btn.disabled = false; btn.textContent = "Join"; });
  });

  /* Share this verse: draws a 1080x1350 picture and hands it to the phone's share sheet. */
  var shareBtn = document.getElementById("wkShare");
  if (shareBtn) shareBtn.addEventListener("click", function () {
    var c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
    var x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, "#2B2419"); g.addColorStop(1, "#5A4528");
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    var r = x.createRadialGradient(540, 1350, 50, 540, 1350, 900); r.addColorStop(0, "rgba(211,174,117,0.28)"); r.addColorStop(1, "rgba(211,174,117,0)");
    x.fillStyle = r; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = "#D3AE75"; x.textAlign = "center";
    x.font = "600 26px Inter, -apple-system, sans-serif"; x.fillText("WORD & FAITH NETWORK", 540, 150);
    var text = "“" + verseText.replace(/\s+/g, " ") + "”";
    var size = text.length > 260 ? 44 : text.length > 160 ? 52 : 62;
    x.fillStyle = "#F6EBD6"; x.font = "italic 500 " + size + "px Newsreader, Fraunces, Georgia, serif";
    var words = text.split(" "), lines = [], line = "";
    words.forEach(function (w) { var t = line ? line + " " + w : w; if (x.measureText(t).width > 880) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line);
    var lh = size * 1.32, y = 675 - (lines.length * lh) / 2 + size * 0.8;
    lines.slice(0, 14).forEach(function (l, i) { x.fillText(l, 540, y + i * lh); });
    x.fillStyle = "#D3AE75"; x.font = "600 34px Inter, -apple-system, sans-serif"; x.fillText(ref, 540, Math.min(1180, y + lines.length * lh + 50));
    x.fillStyle = "rgba(246,235,214,0.75)"; x.font = "500 28px Inter, -apple-system, sans-serif"; x.fillText("wfnglobal.org", 540, 1270);
    track("share_verse", { page: path });
    c.toBlob(function (blob) {
      if (!blob) return;
      var file = new File([blob], "wfn-verse.png", { type: "image/png" });
      var url = location.origin + path;
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: title.trim(), text: ref + " · " + url }).catch(function () {});
      } else {
        var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "wfn-verse.png";
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      }
    }, "image/png");
  });
})();
