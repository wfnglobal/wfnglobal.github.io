// WFN App 2.0: Bible games that teach the Word.
//   #/game/verse[/<book>/<ch>/<v>[-<v2>]]  Verse builder: build, fill, recall (verse of the day by default)
//   #/game/books                           Books in order, one section at a time
//   #/game/who                             Who said it?
//   #/game/where                           Where is it? (which book tells the story)
// Every answer shows the verse from the King James text, with a link to read it in context.
(function () {
  "use strict";
  const W = window.WFN2;
  if (!W) return;
  const { esc, icon } = W;

  const css = `
  .gm{display:flex;flex-direction:column;gap:16px;padding-bottom:calc(60px + var(--safe-b))}
  .gm-eye{font:600 12px/1.2 var(--sans);color:var(--amber)}
  .gm h1{margin:0;font:400 30px/1.15 var(--serif)}
  .gm .lead{margin:0;color:var(--ink-2);font-size:15px;line-height:23px}
  .gm-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:14px;background:var(--sunk)}
  .gm-steps span{min-height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;font:600 13.5px var(--sans);color:var(--ink-3)}
  .gm-steps span.on{background:var(--card);color:var(--ink);box-shadow:0 1px 3px rgba(31,29,27,.12)}.gm-steps span.ok{color:var(--spruce)}
  .gm-box{background:var(--card);border-radius:20px;box-shadow:var(--shadow);padding:18px;min-height:140px;font:400 20px/1.55 var(--serif)}
  .gm-box .ph{font:400 15px var(--sans);color:var(--ink-3)}
  .gm-ref{display:block;margin-top:10px;font:600 14px var(--sans);color:var(--amber);text-decoration:none}
  .gm-tiles{display:flex;flex-wrap:wrap;gap:8px}
  .gm-tile{min-height:46px;padding:9px 14px;border:0;border-radius:14px;background:var(--card);color:var(--ink);box-shadow:var(--shadow);font:500 16px/1.3 var(--serif);text-align:left}
  .gm-tile.used{visibility:hidden}.gm-tile.ok{background:var(--spruce-soft);color:var(--spruce)}
  .gm-shake{animation:gmshake .35s}@keyframes gmshake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .gm-gap{display:inline-block;min-width:64px;border-bottom:2px solid var(--amber);text-align:center;color:var(--amber);font-weight:600}.gm-gap.f{border-color:var(--spruce);color:var(--spruce)}
  .gm-fl{letter-spacing:.08em;margin:10px 0 0}
  .gm-q{margin:0;font:400 23px/1.32 var(--serif)}
  .gm-opts{display:flex;flex-direction:column;gap:10px}
  .gm-opt{display:flex;align-items:center;gap:12px;min-height:56px;padding:0 16px;border-radius:18px;border:1.5px solid transparent;background:var(--card);color:var(--ink);box-shadow:var(--shadow);font:500 16px var(--sans);text-align:left}
  .gm-opt .k{width:30px;height:30px;border-radius:9px;background:var(--sunk);display:flex;align-items:center;justify-content:center;font:700 13px var(--sans);color:var(--ink-2);flex:none}
  .gm-opt.right{border-color:var(--spruce);background:var(--spruce-soft)}.gm-opt.right .k{background:var(--spruce);color:#fff}
  .gm-opt.wrong{border-color:#B23A2E;background:rgba(178,58,46,.1)}.gm-opt.wrong .k{background:#B23A2E;color:#fff}
  .gm-fb{background:var(--card);border-radius:20px;box-shadow:var(--shadow);padding:16px 18px;display:flex;flex-direction:column;gap:8px}
  .gm-fb .r{font:600 15px var(--sans)}.gm-fb .r.y{color:var(--spruce)}.gm-fb .r.n{color:#B23A2E}
  .gm-fb blockquote{margin:0;font:400 17px/1.5 var(--serif)}
  .gm-bar{display:flex;align-items:center;gap:10px}.gm-track{flex:1;height:6px;border-radius:3px;background:var(--sunk);overflow:hidden}.gm-fill{height:100%;background:var(--amber);transition:width .4s}
  .gm-count{font:600 12.5px var(--sans);color:var(--amber);font-variant-numeric:tabular-nums}
  .gm-sec{display:flex;flex-wrap:wrap;gap:6px}.gm-sec span{font:600 12px var(--sans);padding:5px 10px;border-radius:99px;background:var(--sunk);color:var(--ink-3)}.gm-sec span.on{background:var(--ink);color:var(--bg)}.gm-sec span.ok{background:var(--spruce-soft);color:var(--spruce)}
  .gm-order{display:flex;flex-direction:column;gap:6px;min-height:60px}
  .gm-order div{padding:10px 14px;border-radius:12px;background:var(--spruce-soft);color:var(--spruce);font:500 16px var(--serif)}
  .gm-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .gm-card{display:flex;flex-direction:column;gap:4px;text-decoration:none;color:var(--ink);background:var(--card);border-radius:18px;padding:14px;box-shadow:var(--shadow)}
  .gm-card .ic{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font:600 18px var(--serif);margin-bottom:4px}
  .gm-card .t{font:400 17px/1.25 var(--serif)}.gm-card .s{font-size:12.5px;line-height:1.4;color:var(--ink-2)}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const STOP = new Set("unto that they them their there this with which shall have hath were from when what then thee thou thine your into upon also said came even before after because about every these those whom whose made make him his her and the for not but all are was may might will would should could lord".split(" "));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const shake = (el) => { el.classList.remove("gm-shake"); void el.offsetWidth; el.classList.add("gm-shake"); };
  async function names() { const idx = await W.bookIndex(); return idx; }
  async function verseText(slug, ch, v1, v2) {
    const d = await W.book(slug); const c = d.chapters[ch - 1] || [];
    return c.slice(v1 - 1, (v2 || v1)).map(W.plain).join(" ");
  }
  async function refLabel(slug, ch, v1, v2) { const idx = await names(); const b = idx.find((x) => x.slug === slug); return (b ? (b.name === "Psalms" ? "Psalm" : b.name) : slug) + " " + ch + ":" + v1 + (v2 && v2 > v1 ? "–" + v2 : ""); }
  function head(title, back) { return W.topbar(title, { back: back || "#/puzzles" }); }

  // ------------------------------------------------------------------ Verse builder
  function phrases(text) {
    let parts = text.split(/(?<=[,;:.?!])\s+/).map((s) => s.trim()).filter(Boolean);
    const merged = []; parts.forEach((p) => { if (merged.length && (p.length < 14 || merged[merged.length - 1].length < 14)) merged[merged.length - 1] += " " + p; else merged.push(p); });
    parts = merged;
    if (parts.length < 3) { const w = text.split(/\s+/); const n = Math.max(3, Math.min(6, Math.round(w.length / 5))); const per = Math.ceil(w.length / n); parts = []; for (let i = 0; i < w.length; i += per) parts.push(w.slice(i, i + per).join(" ")); }
    while (parts.length > 7) { let bi = 0, bl = 1e9; for (let i = 0; i < parts.length - 1; i++) { const l = parts[i].length + parts[i + 1].length; if (l < bl) { bl = l; bi = i; } } parts.splice(bi, 2, parts[bi] + " " + parts[bi + 1]); }
    return parts;
  }
  function gapWords(text) {
    const words = text.match(/[A-Za-z']+/g) || []; const seen = new Set(); const out = [];
    const cand = words.map((w, i) => ({ w, i })).filter(({ w }) => w.length >= 5 && !STOP.has(w.toLowerCase()) && !/^[A-Z]/.test(w));
    const step = Math.max(1, Math.floor(cand.length / 4));
    for (let k = 0; k < cand.length && out.length < 4; k += step) { const w = cand[k].w; if (!seen.has(w.toLowerCase())) { seen.add(w.toLowerCase()); out.push(w); } }
    return out;
  }
  async function verseGame(main, parts) {
    let slug, ch, v1, v2, text, label;
    if (parts[1]) { slug = parts[1]; ch = +parts[2]; const vv = String(parts[3] || "1").split("-"); v1 = +vv[0]; v2 = +(vv[1] || vv[0]); text = await verseText(slug, ch, v1, v2); label = await refLabel(slug, ch, v1, v2); }
    else {
      const t = await W.today(); const ref = (t.verse && t.verse.ref) || "John 3:16";
      const idx = await names(); const m = ref.match(/^((?:\d\s)?[A-Za-z ]+?)\s+(\d+):(\d+)(?:-(\d+))?/);
      const b = m && idx.find((x) => x.name.toLowerCase() === m[1].trim().toLowerCase().replace(/^psalm$/, "psalms"));
      if (b) { slug = b.slug; ch = +m[2]; v1 = +m[3]; v2 = +(m[4] || m[3]); text = await verseText(slug, ch, v1, v2); label = await refLabel(slug, ch, v1, v2); }
      else { slug = "john"; ch = 3; v1 = v2 = 16; text = await verseText("john", 3, 16); label = "John 3:16"; }
    }
    const href = "#/bible/" + slug + "/" + ch + "/" + v1;
    const P = phrases(text), G = gapWords(text);
    let pool = [];
    try { const d = await W.book(slug); pool = [...new Set((d.chapters[ch - 1] || []).map(W.plain).join(" ").match(/[a-z']{5,}/g) || [])].filter((w) => !STOP.has(w)); } catch (e) {}
    main.innerHTML = head("Verse builder") + `<div class="page gm">
      <div><span class="gm-eye">${parts[1] ? "Verse builder" : "Verse builder · verse of the day"}</span><h1>${esc(label)}</h1></div>
      <div class="gm-steps" aria-hidden="true"><span id="s1">1 Build</span><span id="s2">2 Fill</span><span id="s3">3 Recall</span></div>
      <div class="gm-box" id="box" aria-live="polite"></div>
      <div class="gm-tiles" id="tiles"></div>
      <div id="foot"></div></div>`;
    const $ = (id) => main.querySelector("#" + id);
    let round = 1, built = [], gi = 0;
    const steps = () => ["s1", "s2", "s3"].forEach((id, i) => { $(id).className = i + 1 === round ? "on" : i + 1 < round ? "ok" : ""; });
    const refLink = `<a class="gm-ref" href="${href}">${esc(label)} · KJV</a>`;
    function r1() {
      round = 1; built = []; steps();
      $("box").innerHTML = `<span class="ph">Tap the phrases in order to build the verse.</span>`;
      $("tiles").innerHTML = shuffle(P.map((p, i) => [p, i])).map(([p, i]) => `<button type="button" class="gm-tile" data-i="${i}">${esc(p)}</button>`).join("");
      $("foot").innerHTML = "";
    }
    function drawGaps() {
      let txt = esc(text);
      G.forEach((w, i) => { txt = txt.replace(new RegExp("\\b" + w + "\\b"), i < gi ? `<span class="gm-gap f">${esc(w)}</span>` : `<span class="gm-gap">${i === gi ? "?" : "&nbsp;"}</span>`); });
      $("box").innerHTML = txt + refLink;
      if (gi >= G.length) { $("tiles").innerHTML = ""; $("foot").innerHTML = `<button class="btn" type="button" id="go3">Next: recall it</button>`; $("go3").onclick = r3; return; }
      const w = G[gi], lw = w.toLowerCase();
      const ds = shuffle(pool.filter((x) => x !== lw && Math.abs(x.length - lw.length) <= 2)).slice(0, 2);
      while (ds.length < 2) ds.push(["grace", "mercy", "spirit", "heaven", "kingdom", "glory"].find((x) => x !== lw && !ds.includes(x)));
      $("tiles").innerHTML = shuffle([w].concat(ds.map((d) => (/^[A-Z]/.test(w) ? d[0].toUpperCase() + d.slice(1) : d)))).map((x) => `<button type="button" class="gm-tile" data-w="${esc(x)}">${esc(x)}</button>`).join("");
    }
    function r2() { round = 2; gi = 0; steps(); $("foot").innerHTML = ""; if (!G.length) return r3(); drawGaps(); }
    function r3() {
      round = 3; steps(); $("tiles").innerHTML = "";
      const firsts = text.split(/\s+/).map((w) => w.replace(/^([^A-Za-z]*)([A-Za-z])[A-Za-z']*/, "$1$2")).join(" ");
      $("box").innerHTML = `<span class="ph">Say the verse out loud, with only the first letters to help you.</span><p class="gm-fl">${esc(firsts)}</p>`;
      $("foot").innerHTML = `<div class="pz-btns"><button class="btn" type="button" id="said">I said it</button><button class="btn soft" type="button" id="peek">Show the verse</button></div>`;
      $("peek").onclick = (e) => { $("box").innerHTML += `<p style="margin:12px 0 0;color:var(--ink-2)">${esc(text)}</p>`; e.currentTarget.remove(); };
      $("said").onclick = () => {
        const mem = W.read("wfn2-memorized", []); const key = slug + "." + ch + "." + v1 + (v2 > v1 ? "-" + v2 : "");
        const f = mem.find((m) => m.key === key); const now = Date.now();
        if (f) { f.reviews = (f.reviews || 0) + 1; f.last = now; } else mem.unshift({ key, label, href, at: now, last: now, reviews: 0 });
        W.write("wfn2-memorized", mem.slice(0, 200));
        ["s1", "s2", "s3"].forEach((id) => { $(id).className = "ok"; });
        $("box").innerHTML = `<span class="gm-eye" style="color:var(--spruce)">Memorized</span><p style="margin:8px 0 0">${esc(text)}</p>${refLink}`;
        $("foot").innerHTML = `<p class="lead" style="margin-bottom:12px">It comes back for a short review tomorrow, then in three days and in a week, so it stays.</p><div class="pz-btns"><button class="btn soft" type="button" id="again">Build it again</button><a class="btn soft" href="#/puzzles">More games</a></div>`;
        $("again").onclick = r1;
      };
    }
    $("tiles").addEventListener("click", (e) => {
      const t = e.target.closest(".gm-tile"); if (!t || t.classList.contains("used")) return;
      if (round === 1) {
        if (+t.dataset.i !== built.length) return shake(t);
        built.push(+t.dataset.i); t.classList.add("used");
        $("box").innerHTML = built.map((i) => esc(P[i])).join(" ") + (built.length === P.length ? refLink : "");
        if (built.length === P.length) { $("tiles").innerHTML = ""; $("foot").innerHTML = `<button class="btn" type="button" id="go2">Next: fill the gaps</button>`; $("go2").onclick = r2; }
      } else if (round === 2) {
        if (t.dataset.w !== G[gi]) return shake(t);
        gi++; drawGaps();
      }
    });
    r1();
  }
  // verses due for review: 1, 3, 7 and 14 days after the last time
  function due() {
    const gaps = [1, 3, 7, 14, 30]; const now = Date.now();
    return W.read("wfn2-memorized", []).filter((m) => now - (m.last || m.at) >= gaps[Math.min(m.reviews || 0, gaps.length - 1)] * 864e5 - 36e5);
  }

  // ------------------------------------------------------------------ Who said it? / Where is it?
  const WHO = [
    ["Here am I; send me.", "Isaiah", ["Jeremiah", "Moses", "Samuel"], "isaiah", 6, 8],
    ["Whither thou goest, I will go.", "Ruth", ["Naomi", "Esther", "Hannah"], "ruth", 1, 16],
    ["Am I my brother's keeper?", "Cain", ["Esau", "Abel", "Jacob"], "genesis", 4, 9],
    ["As for me and my house, we will serve the LORD.", "Joshua", ["Moses", "Caleb", "David"], "joshua", 24, 15],
    ["Speak; for thy servant heareth.", "Samuel", ["Eli", "Isaiah", "Gideon"], "1-samuel", 3, 10],
    ["If I perish, I perish.", "Esther", ["Ruth", "Deborah", "Mary"], "esther", 4, 16],
    ["Lord, I believe; help thou mine unbelief.", "A father with a sick son", ["Thomas", "Peter", "Nicodemus"], "mark", 9, 24],
    ["Thou art the Christ, the Son of the living God.", "Peter", ["John", "Andrew", "Martha"], "matthew", 16, 16],
    ["My Lord and my God.", "Thomas", ["Peter", "Mary Magdalene", "John"], "john", 20, 28],
    ["I know that my redeemer liveth.", "Job", ["David", "Isaiah", "Jeremiah"], "job", 19, 25],
    ["Be it unto me according to thy word.", "Mary", ["Elisabeth", "Hannah", "Sarah"], "luke", 1, 38],
    ["I have fought a good fight, I have finished my course, I have kept the faith.", "Paul", ["Peter", "Timothy", "James"], "2-timothy", 4, 7],
    ["What is truth?", "Pilate", ["Herod", "Caiaphas", "Festus"], "john", 18, 38],
    ["Lord, remember me when thou comest into thy kingdom.", "A thief on the cross", ["Peter", "A Roman centurion", "Joseph of Arimathaea"], "luke", 23, 42],
    ["Let my people go.", "Moses", ["Aaron", "Joshua", "Elijah"], "exodus", 5, 1],
    ["How long halt ye between two opinions?", "Elijah", ["Elisha", "Samuel", "Jeremiah"], "1-kings", 18, 21],
    ["Is any thing too hard for the LORD?", "God, to Abraham", ["Sarah", "Moses", "An angel, to Mary"], "genesis", 18, 14],
    ["But whom say ye that I am?", "Jesus", ["John the Baptist", "Peter", "Paul"], "matthew", 16, 15],
  ];
  const WHERE = [
    ["Daniel in the lions' den", "daniel", 6, 22], ["David and Goliath", "1-samuel", 17, 49], ["Jonah and the great fish", "jonah", 1, 17],
    ["The walls of Jericho fall", "joshua", 6, 20], ["Moses at the burning bush", "exodus", 3, 2], ["Noah builds the ark", "genesis", 6, 14],
    ["The Sermon on the Mount", "matthew", 5, 3], ["The Holy Ghost comes at Pentecost", "acts", 2, 1], ["The Good Samaritan", "luke", 10, 33],
    ["Lazarus raised from the dead", "john", 11, 43], ["Esther goes in to the king", "esther", 5, 2], ["Elijah and the prophets of Baal on Carmel", "1-kings", 18, 38],
    ["Ruth gleans in the field of Boaz", "ruth", 2, 3], ["The valley of dry bones", "ezekiel", 37, 4], ["Gideon's fleece", "judges", 6, 37],
    ["Three Hebrew men in the fiery furnace", "daniel", 3, 25], ["Charity suffereth long", "1-corinthians", 13, 4], ["The whole armour of God", "ephesians", 6, 11],
    ["The lost son comes home to his father", "luke", 15, 20], ["Paul and Silas sing in prison at midnight", "acts", 16, 25],
  ];
  async function quiz(main, kind) {
    const idx = await names();
    const N = 8;
    const items = shuffle(kind === "who" ? WHO : WHERE).slice(0, N);
    let qi = 0, right = 0;
    const title = kind === "who" ? "Who said it?" : "Where is it?";
    main.innerHTML = head(title) + `<div class="page gm"><div><span class="gm-eye">${kind === "who" ? "Famous words of the Bible" : "Find your way around the Bible"}</span><h1>${title}</h1></div>
      <div class="gm-bar"><div class="gm-track"><div class="gm-fill" id="fill" style="width:0"></div></div><span class="gm-count" id="cnt"></span></div><div id="q"></div></div>`;
    const $ = (id) => main.querySelector("#" + id);
    async function draw() {
      const it = items[qi];
      $("cnt").textContent = (qi + 1) + " / " + N; $("fill").style.width = (qi / N * 100) + "%";
      let q, opts, ans, ref;
      if (kind === "who") { q = "“" + it[0] + "”"; ans = it[1]; opts = shuffle([it[1]].concat(it[2])); ref = [it[3], it[4], it[5]]; }
      else {
        const bi = idx.findIndex((b) => b.slug === it[1]); ans = idx[bi].name; ref = [it[1], it[2], it[3]];
        const near = shuffle(idx.filter((b, i) => i !== bi && Math.abs(i - bi) <= 12 && b.testament === idx[bi].testament)).slice(0, 3).map((b) => b.name);
        q = "Which book tells this story? " + it[0] + "."; opts = shuffle([ans].concat(near));
      }
      $("q").innerHTML = `<p class="gm-q">${esc(q)}</p><div class="gm-opts" role="group" aria-label="Answers" style="margin-top:14px">${opts.map((o, i) => `<button type="button" class="gm-opt" data-o="${esc(o)}"><span class="k">${"ABCD"[i]}</span>${esc(o)}</button>`).join("")}</div><div id="fb"></div>`;
      $("q").querySelectorAll(".gm-opt").forEach((b) => b.onclick = async () => {
        const ok = b.dataset.o === ans; if (ok) right++;
        $("q").querySelectorAll(".gm-opt").forEach((x) => { x.disabled = true; if (x.dataset.o === ans) x.classList.add("right"); });
        if (!ok) b.classList.add("wrong");
        const [s, c, v] = ref; const vt = await verseText(s, c, v); const lb = await refLabel(s, c, v);
        const last = qi === N - 1;
        $("fb").innerHTML = `<div class="gm-fb" style="margin-top:14px"><span class="r ${ok ? "y" : "n"}">${ok ? "Right." : "The answer is " + esc(ans) + "."}</span><blockquote>${esc(vt)}</blockquote><a class="gm-ref" style="margin:0" href="#/bible/${s}/${c}/${v}">${esc(lb)} · read it in the Bible</a><button class="btn" type="button" id="nx" style="margin-top:6px">${last ? "See my score" : "Next"}</button></div>`;
        $("nx").onclick = () => { if (last) done(); else { qi++; draw(); window.scrollTo(0, 0); } };
      });
    }
    function done() {
      $("fill").style.width = "100%"; $("cnt").textContent = right + " / " + N;
      const best = W.read("wfn2-game-best", {}); best[kind] = Math.max(best[kind] || 0, right); W.write("wfn2-game-best", best);
      $("q").innerHTML = `<div class="gm-fb"><span class="gm-eye">Your score</span><p class="gm-q">${right} of ${N}</p><p class="lead">${right === N ? "Every one. You know your Bible." : "Each answer showed you the verse. Play again for a new set."}</p>
        <div class="pz-btns"><button class="btn" type="button" id="again">Play again</button><button class="btn soft" type="button" id="share">Share my score</button></div></div>`;
      $("again").onclick = () => quiz(main, kind);
      $("share").onclick = () => W.shareOrCopy({ text: `I got ${right} of ${N} on WFN's "${title}" Bible game.`, url: "https://wfnglobal.org/app/" });
    }
    draw();
  }

  // ------------------------------------------------------------------ Books in order
  const SECTIONS = [["The Law", 0, 5], ["History", 5, 17], ["Poetry", 17, 22], ["Major Prophets", 22, 27], ["Minor Prophets", 27, 39], ["Gospels and Acts", 39, 44], ["Paul's letters", 44, 57], ["Other letters and Revelation", 57, 66]];
  async function books(main) {
    const idx = await names();
    let si = 0, placed = 0, t0 = Date.now(), miss = 0;
    main.innerHTML = head("Books in order") + `<div class="page gm"><div><span class="gm-eye">Learn the 66 books</span><h1>Books in order</h1></div>
      <p class="lead">Tap the books of each section in Bible order. Eight sections, Genesis to Revelation.</p>
      <div class="gm-sec" id="secs"></div><div class="gm-box" style="font-size:16px"><div class="ph" id="sh"></div><div class="gm-order" id="ord" style="margin-top:10px"></div></div><div class="gm-tiles" id="tiles"></div><div id="foot"></div></div>`;
    const $ = (id) => main.querySelector("#" + id);
    const stars = W.read("wfn2-books-done", {});
    function draw() {
      const [nm, a, z] = SECTIONS[si];
      $("secs").innerHTML = SECTIONS.map((s, i) => `<span class="${i === si ? "on" : i < si || stars[s[0]] ? "ok" : ""}">${esc(s[0])}</span>`).join("");
      $("sh").textContent = nm + " · " + (z - a) + " books. Tap the first one.";
      $("ord").innerHTML = ""; placed = 0; $("foot").innerHTML = "";
      $("tiles").innerHTML = shuffle(idx.slice(a, z).map((b, i) => [b.name, i])).map(([n, i]) => `<button type="button" class="gm-tile" data-i="${i}">${esc(n)}</button>`).join("");
    }
    $("tiles").addEventListener("click", (e) => {
      const t = e.target.closest(".gm-tile"); if (!t || t.classList.contains("used")) return;
      const [nm, a, z] = SECTIONS[si];
      if (+t.dataset.i !== placed) { miss++; return shake(t); }
      placed++; t.classList.add("used"); $("ord").insertAdjacentHTML("beforeend", `<div>${placed}. ${esc(t.textContent)}</div>`);
      $("sh").textContent = placed < z - a ? nm + " · " + (z - a - placed) + " to go" : nm + " · in order";
      if (placed === z - a) {
        stars[nm] = 1; W.write("wfn2-books-done", stars);
        const last = si === SECTIONS.length - 1;
        $("foot").innerHTML = last ? `<div class="gm-fb"><span class="gm-eye">Genesis to Revelation</span><p class="gm-q">All 66 books, in order</p><p class="lead">Time ${Math.round((Date.now() - t0) / 1000)} seconds, ${miss} ${miss === 1 ? "wrong tap" : "wrong taps"}.</p><div class="pz-btns"><button class="btn" type="button" id="again">Play again</button><button class="btn soft" type="button" id="share">Share</button></div></div>`
          : `<button class="btn" type="button" id="nx">Next: ${esc(SECTIONS[si + 1][0])}</button>`;
        if (last) { $("again").onclick = () => books(main); $("share").onclick = () => W.shareOrCopy({ text: `I put all 66 books of the Bible in order on the WFN app.`, url: "https://wfnglobal.org/app/" }); }
        else $("nx").onclick = () => { si++; draw(); window.scrollTo(0, 0); };
      }
    });
    draw();
  }

  W.view("game", async function (main, parts) {
    main.innerHTML = head("Bible games") + `<div class="page"><p class="small muted" style="padding:20px 4px">Loading…</p></div>`;
    if (parts[0] === "verse") return verseGame(main, parts);
    if (parts[0] === "books") return books(main);
    if (parts[0] === "who" || parts[0] === "where") return quiz(main, parts[0]);
    W.go("#/puzzles");
  });

  // Cards for the games hub (shown on the Puzzles page).
  W.gamesCards = function () {
    const d = due(); const best = W.read("wfn2-game-best", {});
    const card = (href, ic, cls, t, s) => `<a class="gm-card" href="${href}"><span class="ic ${cls}">${ic}</span><span class="t">${t}</span><span class="s">${s}</span></a>`;
    return `<h2 class="h2" style="padding:0 4px;margin-top:6px">Bible games</h2>
      ${d.length ? `<a class="pz-card" href="${esc(d[0].href.replace("#/bible/", "#/game/verse/"))}"><span class="pz-ic">↻</span><span><span class="t">Review: ${esc(d[0].label)}</span><span class="s">${d.length === 1 ? "One verse is" : d.length + " verses are"} due for a quick review today</span></span></a>` : ""}
      <div class="gm-cards">
        ${card("#/game/verse", "V", "c-spruce", "Verse builder", "Memorize the verse of the day in three rounds")}
        ${card("#/climb", "▲", "c-amber", "The Word Climb", "Five camps from Genesis to Revelation")}
        ${card("#/game/books", "66", "c-slate", "Books in order", "Learn the 66 books, section by section")}
        ${card("#/game/who", "“”", "c-amber", "Who said it?", best.who ? "Your best: " + best.who + " of 8" : "Famous words, and the verse behind them")}
        ${card("#/game/where", "?", "c-spruce", "Where is it?", best.where ? "Your best: " + best.where + " of 8" : "Pick the book that tells the story")}
      </div>`;
  };
  W.verseDue = due;
})();
