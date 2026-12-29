#!/usr/bin/env node
/*
 * Site upkeep: run by .github/workflows/site-upkeep.yml after each push
 * (and safe to run by hand: `node tools/site-upkeep.js`). It only writes a
 * file when its content changes, so a second run is a no-op.
 *
 *  1. study/<slug>.html  — a readable, search-engine-friendly page for every
 *     Bible study in BIBLE_STUDY (app/js/app.js), from tools/study-template.html.
 *     study/all.html lists them. (study/index.html, the poster link that
 *     forwards to today's study, is left alone.)
 *  2. search-index.json  — sermons, studies, books and films, used by the
 *     "keep reading" endings, the lost page (404.html) and site search.
 *  3. sitemap.xml        — every public page, so Google is told about all of them.
 *  4. Adds the <script src="/assets/js/wfn-engage.js"> tag to every sermon page
 *     (articles/*.html) that doesn't have it yet.
 *
 * It never touches app/data/today.json (that file sends a push to every app
 * user) or anything under social/.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://wfnglobal.org";
const rd = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const ex = (p) => fs.existsSync(path.join(ROOT, p));
let changed = 0;
function write(p, s) {
  const f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.readFileSync(f, "utf8") === s) return;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, s);
  changed++;
  console.log("wrote " + p);
}
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&middot;/g, "·").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&rsquo;/g, "’").replace(/&lsquo;/g, "‘").replace(/&ldquo;/g, "“").replace(/&rdquo;/g, "”").replace(/&mdash;/g, "—").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

/* Pull a top-level `const NAME = [ ... ];` array out of app.js without running the app. */
function readArray(src, name) {
  const at = src.indexOf("const " + name + " = [");
  if (at < 0) return [];
  let i = src.indexOf("[", at), depth = 0, q = null, esc2 = false;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (q) { if (esc2) esc2 = false; else if (c === "\\") esc2 = true; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if (c === "[") depth++;
    else if (c === "]") { depth--; if (depth === 0) {
      try { return vm.runInNewContext("(" + src.slice(i, j + 1) + ")", {}, { timeout: 2000 }); }
      catch (e) { console.error("could not read " + name + ": " + e.message); return []; }
    } }
  }
  return [];
}
function isoDate(s) {
  const d = new Date(String(s || "") + " 12:00 UTC");
  return isNaN(d) ? "" : d.toISOString().slice(0, 10);
}

const app = rd("app/js/app.js");
const studies = readArray(app, "BIBLE_STUDY").filter((s) => s && s.slug && /^[a-z0-9-]+$/.test(s.slug) && Array.isArray(s.body));

/* ---------- 1. study pages ---------- */
const tpl = rd("tools/study-template.html");
const fill = (t, map) => t.replace(/\{\{([A-Z]+)\}\}/g, (m, k) => (k in map ? map[k] : m));
const items = [];
for (const s of studies) {
  const url = SITE + "/study/" + s.slug + ".html";
  const ref = (s.verses && s.verses[0] && s.verses[0].ref) || "";
  const desc = clip(strip(s.excerpt || s.body[0]), 300);
  const img = s.poster ? SITE + s.poster : SITE + "/app/icons/icon-512.png";
  const date = isoDate(s.date);
  const ld = JSON.stringify({
    "@context": "https://schema.org", "@type": "Article", headline: s.title, description: desc, url, image: img,
    author: { "@type": "Organization", name: "Word and Faith Network" },
    publisher: { "@type": "Organization", name: "Word and Faith Network", logo: { "@type": "ImageObject", url: SITE + "/app/icons/icon-512.png" } },
    mainEntityOfPage: { "@type": "WebPage", "@id": url }, datePublished: date || undefined,
  }).replace(/</g, "\\u003c");
  const poster = s.poster
    ? `  <figure class="article-poster" style="margin:0 auto 40px; max-width:520px;">\n    <img src="${esc(s.poster)}" width="1440" height="1800" alt="${esc(s.posterAlt || s.title)}">\n  </figure>`
    : "";
  const verses = (s.verses || []).map((v) =>
    `  <div class="scripture">\n    <div class="scripture-text">"${esc(v.text)}"</div>\n    <div class="scripture-ref">${esc(v.ref)}, KJV</div>\n  </div>`).join("\n");
  const body = s.body.map((p) => `    <p>${esc(p)}</p>`).join("\n");
  write("study/" + s.slug + ".html", fill(tpl, {
    TITLE: esc(s.title), DESC: esc(desc), URL: url, IMG: img, LDJSON: ld, DATE: esc(s.date || ""), REF: esc(ref),
    SLUG: s.slug, POSTER: poster, VERSES: verses, BODY: body,
  }));
  items.push({ type: "study", title: s.title, ref, desc: clip(desc, 160), url: "/study/" + s.slug + ".html", img: s.poster || "", date });
}
// study/all.html: the list of studies, in the same page style.
{
  const list = items.map((it) =>
    `    <a class="st" href="${esc(it.url)}">${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy" width="96" height="120">` : ""}<span><b>${esc(it.title)}</b><small>${esc(it.ref)}${it.date ? " · " + esc(new Date(it.date + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })) : ""}</small><em>${esc(it.desc)}</em></span></a>`).join("\n");
  let page = fill(tpl, { TITLE: "All Bible Studies", DESC: "Every Word and Faith Network Bible study: sharp, warm and rooted in Scripture, with a new one each morning.", URL: SITE + "/study/all.html", IMG: SITE + "/app/icons/icon-512.png", LDJSON: "{}", DATE: "", REF: "", SLUG: "", POSTER: "", VERSES: "", BODY: "" });
  page = page.replace(/<title>[^<]*<\/title>/, "<title>All Bible Studies — Word and Faith Network</title>");
  page = page.replace(/<main class="article-wrap gutter">[\s\S]*?<\/main>/, `<main class="article-wrap gutter">
  <p class="kicker">Bible Studies &middot; Word and Faith Network</p>
  <h1 class="article-title">All Bible Studies</h1>
  <p class="article-sub">A new study every morning, newest first. Each one opens here to read, or in the app to listen.</p>
  <style>.st{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:start;padding:16px 0;border-top:1px solid var(--border);text-decoration:none;color:inherit}.st img{width:72px;height:90px;object-fit:cover;border-radius:10px}.st b{display:block;font-family:var(--font-display);font-size:19px;line-height:1.25}.st small{display:block;color:var(--gold);font-weight:600;font-size:12.5px;margin:4px 0}.st em{font-style:normal;color:var(--ink-2);font-size:14.5px;line-height:1.55}</style>
  <div class="study-list">
${list}
  </div>
</main>`);
  page = page.replace(/<a class="back-link" id="backLink" href="[^"]*">[^<]*<\/a>/, '<a class="back-link" id="backLink" href="/">&larr; Home</a>');
  write("study/all.html", page);
}

/* ---------- 2. sermons, books, films ---------- */
const isStub = (s) => /http-equiv="refresh"/i.test(s);
for (const f of fs.readdirSync(path.join(ROOT, "articles")).filter((f) => f.endsWith(".html") && f !== "index.html").sort()) {
  const s = rd("articles/" + f);
  if (isStub(s)) continue;
  const title = strip((s.match(/<h1 class="article-title">([\s\S]*?)<\/h1>/) || s.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
  const ref = strip((s.match(/<div class="scripture-ref">([\s\S]*?)<\/div>/) || [])[1]).replace(/,\s*KJV$/, "");
  const desc = strip((s.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
  const img = (s.match(/<figure class="article-poster"[\s\S]*?<img src="([^"]+)"/) || [])[1] || "";
  const date = (s.match(/"datePublished":\s*"(\d{4}-\d\d-\d\d)"/) || [])[1] || "";
  if (title) items.push({ type: "sermon", title, ref, desc: clip(desc, 160), url: "/articles/" + f, img, date });
}
for (const f of fs.readdirSync(path.join(ROOT, "library")).filter((f) => f.endsWith(".html") && f !== "index.html").sort()) {
  const s = rd("library/" + f);
  if (isStub(s)) continue;
  const title = strip((s.match(/<title>([\s\S]*?)<\/title>/) || [])[1]).replace(/\s*[—|-]\s*Word and Faith Network.*$/, "");
  const desc = strip((s.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
  const slug = f.replace(/\.html$/, "");
  const cover = ["jpg", "svg"].map((x) => "/assets/library/" + slug + "-cover." + x).find((p) => ex(p.slice(1))) || "";
  items.push({ type: "book", title, ref: "", desc: clip(desc, 160), url: "/library/" + f, img: cover, date: "" });
}
try {
  for (const v of JSON.parse(rd("videos/manifest.json"))) {
    if (!v || !v.title) continue;
    items.push({ type: "film", title: v.title, ref: "", desc: clip(strip(v.description), 160), url: "/videos/#" + encodeURIComponent(v.id || ""), img: v.posterUrl || "", date: v.date || "" });
  }
} catch (e) { console.error("videos/manifest.json: " + e.message); }

items.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
write("search-index.json", JSON.stringify({ items }) + "\n");

/* ---------- 3. sitemap ---------- */
{
  const fixed = ["/", "/app/", "/articles/", "/study/all.html", "/library/", "/videos/", "/prayer-wall/", "/story/", "/newsletter/", "/dreams/", "/morning/", "/whats-new.html", "/privacy.html", "/terms.html"];
  const story = ex("story") ? fs.readdirSync(path.join(ROOT, "story")).filter((f) => f.endsWith(".html") && f !== "index.html").map((f) => "/story/" + f) : [];
  const storyDirs = ex("story") ? fs.readdirSync(path.join(ROOT, "story"), { withFileTypes: true }).filter((d) => d.isDirectory() && ex("story/" + d.name + "/index.html")).map((d) => "/story/" + d.name + "/") : [];
  const seen = new Set();
  const rows = [];
  const add = (u, d) => { if (seen.has(u)) return; seen.add(u); rows.push(`  <url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`); };
  fixed.forEach((u) => add(u));
  items.filter((i) => i.type !== "film").forEach((i) => add(i.url, i.date));
  story.concat(storyDirs).forEach((u) => add(u));
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`);
}

/* ---------- 4. engage script on sermon pages ---------- */
const TAG = '<script src="/assets/js/wfn-engage.js" defer></script>';
for (const f of fs.readdirSync(path.join(ROOT, "articles")).filter((f) => f.endsWith(".html") && f !== "index.html")) {
  const s = rd("articles/" + f);
  if (isStub(s) || s.includes("/assets/js/wfn-engage.js")) continue;
  write("articles/" + f, /<\/body>/i.test(s) ? s.replace(/<\/body>/i, TAG + "\n</body>") : s.replace(/\s*$/, "\n" + TAG + "\n"));
}

/* ---------- 5. On Air look and no links to the locked X account ---------- */
// New sermon pages are written nightly from an older template, so every run
// adds the shared On Air stylesheet and swaps any X link for the WhatsApp group.
{
  const WA = "https://chat.whatsapp.com/J0JkLpylQiVKTHKcJkaKEs";
  const LINK = '<link rel="stylesheet" href="/assets/css/onair-pages.css">';
  const fixX = (s) => s.replace(/<a\b([^>]*?)href="https:\/\/(?:x|twitter)\.com\/wfnglobal[^"]*"([^>]*)>([\s\S]*?)<\/a>/g, (m, a, b, inner) => {
    const cls = (a + b).match(/class="[^"]*"/); const c = cls ? " " + cls[0] : "";
    const txt = inner.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "").trim();
    if (/^@wfnglobal$/.test(txt)) return '<a href="/app/">The WFN app</a>';
    if (/Follow @wfnglobal|Join|Get Notified/i.test(txt)) return `<a${c} href="${WA}" target="_blank" rel="noopener">Pray with us on WhatsApp &rarr;</a>`;
    return `<a${c} href="${WA}" target="_blank" rel="noopener">WhatsApp</a>`;
  }).replace(/every day, on X\./g, "every day, with the WFN family.");
  function insLink(t,LINK){ if(/<\/head>/i.test(t)) return t.replace(/<\/head>/i, LINK+'\n</head>'); const m=t.search(/<(body|header|main)\b/i); if(m<0) return t; const head=t.slice(0,m); const k=head.lastIndexOf('</style>'); const at=k>=0?k+8:m; return t.slice(0,at)+'\n'+LINK+t.slice(at); }
  for (const dir of ["articles", "study", "library"]) {
    for (const f of fs.readdirSync(path.join(ROOT, dir)).filter((x) => x.endsWith(".html"))) {
      const s = rd(dir + "/" + f); if (!s || isStub(s)) continue;
      let t = fixX(s);
      if (!t.includes("/assets/css/onair-pages.css")) t = insLink(t, LINK);
      if (t !== s) write(dir + "/" + f, t);
    }
  }
}

console.log(`site-upkeep: ${studies.length} studies, ${items.length} index items, ${changed} file(s) changed`);
