// WFN App 2.0 — Library: sermons, Bible studies, films, stories, books,
// reading plans and games in one place, with one search across all of them.
(function () {
  "use strict";
  const W = window.WFN2;
  const { esc, icon, C } = W;

  const SECTIONS = [
    ["all", "All"], ["sermons", "Sermons"], ["studies", "Bible studies"], ["films", "Films"],
    ["stories", "Stories"], ["books", "Books"], ["plans", "Reading plans"], ["games", "Games"],
  ];
  const GAMES = [
    { t: "Today’s Word puzzle", s: "Six words from today’s chapter. About two minutes.", href: "#/puzzle/daily", ic: "sparkle", tone: "amber" },
    { t: "Verse builder", s: "Learn the verse of the day by heart in three rounds.", href: "#/game/verse", ic: "layers", tone: "spruce" },
    { t: "The Word Climb", s: "300 questions, five camps, one summit.", href: "#/climb", ic: "mount", tone: "spruce" },
    { t: "Books in order", s: "Put the 66 books back on the shelf.", href: "#/game/books", ic: "library", tone: "slate" },
    { t: "Who said it?", s: "Famous words, and the person who said them.", href: "#/game/who", ic: "mic", tone: "amber" },
    { t: "Where is it?", s: "Find the book that holds the story.", href: "#/game/where", ic: "pin", tone: "slate" },
    { t: "Word puzzles", s: "A crossword for any chapter, sermon, study or book.", href: "#/puzzles", ic: "summary", tone: "amber" },
    { t: "The Story of Jesus", s: "Walk it like a museum, 12 galleries.", href: "#/jesus", ic: "gate", tone: "spruce" },
  ];

  let filmsCache = null;
  async function films() {
    if (filmsCache) return filmsCache;
    try {
      const r = await fetch(W.BASE + "videos/manifest.json", { cache: "no-cache" });
      const list = await r.json();
      filmsCache = (Array.isArray(list) ? list : []).filter((v) => v.videoUrl && v.title)
        .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    } catch (e) { filmsCache = []; }
    return filmsCache;
  }
  const niceDate = (iso) => { try { return new Date(iso + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); } catch (e) { return iso || ""; } };

  // Every item in the Library, in one shape, so one search can cover them all.
  async function items() {
    const S = window.WFN_STORY || { chapters: [] };
    const out = [];
    (C.SERMONS || []).forEach((s) => out.push({ type: "sermons", t: s.title, s: [s.ref, s.date].filter(Boolean).join(" · "), href: "#/sermon/" + s.slug, img: W.sermonPoster(s.slug), q: [s.title, s.ref, s.excerpt].join(" "), month: (s.date || "").replace(/^([A-Za-z]+) \d+, (\d{4})$/, "$1 $2") }));
    (C.BIBLE_STUDY || []).forEach((s) => out.push({ type: "studies", t: s.title, s: (s.verses || []).map((v) => v.ref).slice(0, 2).join(" · ") || s.ref || "", href: "#/study/" + s.slug, img: s.poster ? W.asset(s.poster) : "", q: [s.title, s.excerpt, (s.verses || []).map((v) => v.ref).join(" ")].join(" ") }));
    (await films()).forEach((v) => out.push({ type: "films", t: v.title, s: niceDate(v.date), href: W.asset(v.videoUrl), ext: true, img: v.posterUrl ? W.asset(v.posterUrl) : "", q: [v.title, v.description].join(" ") }));
    (S.chapters || []).slice().sort((a, b) => b.number - a.number).forEach((c) => out.push({ type: "stories", t: "Chapter " + c.number + ": " + c.title, s: [c.mirror, c.date].filter(Boolean).join(" · "), href: "#/story/" + c.slug, img: c.cards && c.cards[0] ? W.asset(c.cards[0].src) : "", q: [c.title, c.mirror, c.excerpt].join(" ") }));
    (C.LIBRARY_BOOKS || []).forEach((b) => out.push({ type: "books", t: b.title, s: b.badge || "A book by Oladapo Olaleye", href: "#/book/" + b.slug, img: W.BASE + (b.cover || "assets/library/" + b.slug + "-cover.svg"), bg: b.bg1, q: [b.title, b.badge, b.subtitle].join(" ") }));
    (C.READING_PLANS || []).forEach((p) => out.push({ type: "plans", t: p.title, s: p.days.length + " days · " + (p.subtitle || ""), href: "#/plan/" + p.slug, q: [p.title, p.subtitle].join(" ") }));
    (W.REFUGE || []).forEach((f) => out.push({ type: "refuge", t: "Find refuge: " + f.label, s: f.ref + " and a short prayer", href: "#/refuge/" + f.k, ic: "shield", tone: "spruce", q: f.label + " " + f.text + " " + f.prayer + " refuge help comfort" }));
    GAMES.forEach((g) => out.push({ type: "games", t: g.t, s: g.s, href: g.href, ic: g.ic, tone: g.tone, q: g.t + " " + g.s + " game puzzle quiz" }));
    return out;
  }

  const ph = (it) => `<span class="ph c-${it.type === "sermons" ? "slate" : it.type === "studies" ? "amber" : "spruce"}">${esc((it.t || "?").replace(/^Chapter \d+: /, "").charAt(0))}</span>`;
  function row(it) {
    const thumb = it.type === "plans" ? `<span class="ph c-spruce">${icon("check")}</span>`
      : it.ic ? `<span class="ph c-${it.tone}">${icon(it.ic)}</span>`
      : it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy" data-ph="${esc(ph(it))}">` : ph(it);
    return `<a class="thumb-row" href="${esc(it.href)}"${it.ext ? ' target="_blank" rel="noopener"' : ""}>${thumb}<span class="grow"><span class="title">${esc(it.t)}</span><span class="sub">${esc(it.s)}</span></span>${it.ext ? `<span class="lib-ext">${icon("play", "xs")}</span>` : ""}</a>`;
  }
  const filmTile = (it) => `<a class="film-tile" href="${esc(it.href)}" target="_blank" rel="noopener">${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy">` : ""}<span class="film-play">${icon("play", "xs")}</span><span class="t">${esc(it.t)}</span></a>`;
  const bookTile = (it) => `<a class="book-cover" href="${esc(it.href)}"><img src="${esc(it.img)}" alt="" loading="lazy" onerror="this.style.background='${esc(it.bg || "var(--sunk)")}'"><span>${esc(it.t)}</span></a>`;
  const gameTile = (it) => `<a class="card game-tile" href="${esc(it.href)}"><span class="tile-ic c-${it.tone}">${icon(it.ic)}</span><span class="t">${esc(it.t)}</span><span class="s">${esc(it.s)}</span></a>`;
  const head = (title, key, n) => `<div class="section-head"><h2 class="h2">${esc(title)}</h2>${key ? `<button class="lib-more" data-sec="${key}">See all${n ? " " + n : ""}</button>` : ""}</div>`;

  function renderAll(all, t) {
    const by = (k) => all.filter((i) => i.type === k);
    const sermons = by("sermons"), studies = by("studies"), fl = by("films"), books = by("books"), plans = by("plans"), games = by("games");
    return `
      <section class="section">${head("Sermons", "sermons", sermons.length)}<div class="card list">${sermons.slice(0, 3).map(row).join("")}</div></section>
      <section class="section">${head("Bible studies", "studies", studies.length)}<div class="card list">${studies.slice(0, 3).map(row).join("")}</div></section>
      ${fl.length ? `<section class="section">${head("Films", "films", fl.length)}<div class="hscroll">${fl.slice(0, 10).map(filmTile).join("")}</div></section>` : ""}
      ${W.storyFeature ? `<section class="section">${head("Nothing New Under the Sun", "stories")}${W.storyFeature()}</section>` : ""}
      ${books.length ? `<section class="section">${head("Books", "books", books.length)}<div class="hscroll">${books.map(bookTile).join("")}</div></section>` : ""}
      ${plans.length ? `<section class="section">${head("Reading plans", plans.length > 2 ? "plans" : "")}<div class="card list">${plans.slice(0, 2).map(row).join("")}</div></section>` : ""}
      <section class="section">${head("Games", "games")}<div class="game-grid">${games.slice(0, 4).map(gameTile).join("")}</div></section>`;
  }
  function renderSection(key, all) {
    const list = all.filter((i) => i.type === key);
    if (key === "sermons") {
      const months = {};
      list.forEach((s) => { const m = s.month || "Earlier"; (months[m] = months[m] || []).push(s); });
      return `<p class="small muted lib-note">A new sermon every night by midnight · ${list.length} in the archive</p>` +
        Object.entries(months).map(([m, l]) => `<section class="section"><h2 class="eyebrow" style="padding:0 4px">${esc(m)}</h2><div class="card list">${l.map(row).join("")}</div></section>`).join("");
    }
    if (key === "films") return `<p class="small muted lib-note">Short films for the daily study and sermon. They open on the WFN website.</p><div class="film-grid">${list.map(filmTile).join("")}</div>`;
    if (key === "stories") return `${W.storyFeature ? W.storyFeature() : ""}<a class="btn soft block" href="#/stories">${icon("play", "sm")}The series page and trailer</a><div class="card list">${list.map(row).join("")}</div>`;
    if (key === "books") return `<p class="small muted lib-note">Full books by Oladapo Olaleye, free to read. A new book every two weeks.</p><div class="hscroll">${list.map(bookTile).join("")}</div><div class="card list">${list.map(row).join("")}</div>`;
    if (key === "games") return `<p class="small muted lib-note">Every game is built from Scripture, and every answer shows the verse.</p><div class="game-grid">${list.map(gameTile).join("")}</div>`;
    if (key === "studies") return `<p class="small muted lib-note">A new study every morning at 7. A parable, a verse, a character, a doctrine.</p><div class="card list">${list.map(row).join("")}</div>`;
    return `<div class="card list">${list.map(row).join("") || '<div class="empty">Nothing here yet.</div>'}</div>`;
  }
  function renderFind(q, all) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hit = all.filter((i) => { const h = (i.t + " " + i.s + " " + (i.q || "")).toLowerCase(); return words.every((w) => h.includes(w)); });
    const bible = `<a class="card pad-s lib-bible" href="#/search/${encodeURIComponent(q)}"><span class="tile-ic c-amber">${icon("bible")}</span><span class="grow"><span class="serif" style="font-size:17px">Search the Bible for “${esc(q)}”</span><br><span class="small muted">Every verse in the King James Bible</span></span>${icon("chev", "sm")}</a>`;
    if (!hit.length) return `<div class="empty">Nothing in the Library matches “${esc(q)}”.</div>${bible}`;
    return [["refuge", "Find refuge"]].concat(SECTIONS.slice(1)).map(([k, label]) => {
      const l = hit.filter((i) => i.type === k); if (!l.length) return "";
      return `<section class="section"><div class="section-head"><h2 class="h2">${esc(label)}</h2><span class="small muted">${l.length}</span></div><div class="card list">${l.slice(0, 8).map(row).join("")}</div>${l.length > 8 ? `<button class="lib-more" data-sec="${k}" style="align-self:flex-start">See all ${l.length}</button>` : ""}</section>`;
    }).join("") + bible;
  }

  W.view("library", async function (main, parts) {
    let sec = parts[0] || "all";
    const findFirst = sec === "find";
    if (findFirst || !SECTIONS.some((s) => s[0] === sec)) sec = "all";
    main.innerHTML = `
    <header class="page-head"><h1>Library</h1><p class="small muted">Sermons, studies, films, stories, books and games in one place</p></header>
    <div class="page lib">
      <form class="search-field" id="libF" role="search"><span aria-hidden="true">${icon("search", "sm")}</span><input id="libQ" type="search" placeholder="Search everything" aria-label="Search the Library" autocomplete="off" enterkeyhint="search"></form>
      <div class="hscroll lib-chips" role="tablist" aria-label="Sections">${SECTIONS.map(([k, l]) => `<button class="chip" role="tab" data-chip="${k}" aria-selected="${k === sec}" aria-pressed="${k === sec}">${esc(l)}</button>`).join("")}</div>
      <div id="libBody" aria-live="polite"><p class="small muted" style="padding:8px 4px">Opening the Library…</p></div>
    </div>`;
    const all = await items();
    const t = await W.today().catch(() => ({}));
    const body = W.$("#libBody"), q = W.$("#libQ");
    const fixImgs = () => W.$$("img[data-ph]", body).forEach((im) => { im.onerror = () => { im.outerHTML = im.dataset.ph; }; if (im.complete && !im.naturalWidth && im.src) im.onerror(); });
    function show() {
      const term = q.value.trim();
      body.innerHTML = term.length >= 2 ? renderFind(term, all) : sec === "all" ? renderAll(all, t) : renderSection(sec, all);
      fixImgs();
      W.$$("[data-sec]", body).forEach((b) => b.onclick = () => { q.value = ""; pick(b.dataset.sec); window.scrollTo(0, 0); });
    }
    function pick(k) {
      sec = k;
      W.$$("[data-chip]", main).forEach((c) => { const on = c.dataset.chip === k; c.setAttribute("aria-selected", String(on)); c.setAttribute("aria-pressed", String(on)); if (on) c.scrollIntoView({ block: "nearest", inline: "center" }); });
      try { history.replaceState(null, "", "#/library" + (k === "all" ? "" : "/" + k)); } catch (e) {}
      show();
    }
    W.$$("[data-chip]", main).forEach((c) => c.onclick = () => { q.value = ""; pick(c.dataset.chip); });
    let tm = null;
    q.oninput = () => { clearTimeout(tm); tm = setTimeout(show, 160); };
    W.$("#libF").onsubmit = (e) => { e.preventDefault(); q.blur(); show(); };
    show();
    if (findFirst) setTimeout(() => q.focus(), 80);
  });
})();
