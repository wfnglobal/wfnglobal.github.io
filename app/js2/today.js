// WFN App 2.0 — Today
(function () {
  "use strict";
  const W = window.WFN2;
  const { esc, icon, C } = W;

  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function doneToday() { const all = W.read("wfn2-done", {}); return all[dayKey()] || {}; }
  function markDone(k, v) {
    const all = W.read("wfn2-done", {});
    const t = all[dayKey()] || {};
    if (v === false) delete t[k]; else t[k] = true;
    all[dayKey()] = t;
    // keep the last 60 days only
    Object.keys(all).sort().slice(0, -60).forEach((x) => delete all[x]);
    W.write("wfn2-done", all);
  }
  // One-time fix: earlier builds ticked steps just for opening a page. Start today clean.
  try { if (!localStorage.getItem("wfn2-done-v2")) { const all = W.read("wfn2-done", {}); delete all[dayKey()]; W.write("wfn2-done", all); localStorage.setItem("wfn2-done-v2", "1"); } } catch (e) {}
  // What you've actually opened today. A step can be ticked only once it has
  // been opened (Verse of the Day ticks itself); Night prayer opens at 6pm.
  function seenToday() { const all = W.read("wfn2-seen", {}); return all[dayKey()] || {}; }
  function markSeen(k) {
    const all = W.read("wfn2-seen", {});
    Object.keys(all).filter((d) => d !== dayKey()).forEach((d) => delete all[d]);
    const s = all[dayKey()] || {}; if (s[k]) return; s[k] = true; all[dayKey()] = s; W.write("wfn2-seen", all);
  }
  const NIGHT_HOUR = 18;
  function canTick(k) {
    if (k === "verse" || doneToday()[k]) return true;
    if (k === "night" && new Date().getHours() < NIGHT_HOUR) return false;
    return !!seenToday()[k];
  }
  W.markDone = markDone; W.doneToday = doneToday; W.dayKey = dayKey; W.markSeen = markSeen;

  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  }

  function shareHidden() { try { return localStorage.getItem("wfn-app-share-dismissed") === "1"; } catch (e) { return false; } }

  W.view("", async function (main) {
    main.innerHTML = '<div class="page" data-boot style="min-height:60vh;display:flex;align-items:center;justify-content:center"><p class="muted" style="font-size:15px">Opening today\u2019s Word\u2026</p></div>';
    const t = await W.today();
    const p = W.profile();
    const name = p.name ? ", " + esc(p.name.split(" ")[0]) : "";
    const date = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    const evening = new Date().getHours() >= 18;
    // Your day in the Word starts itself: Verse of the Day is ticked the first
    // time Today opens each day. Everything after it is ticked by hand.
    const autoKey = "wfn2-verse-auto-" + dayKey();
    if (!W.read(autoKey, false)) { markDone("verse"); W.write(autoKey, true);
      try { Object.keys(localStorage).filter((k) => k.indexOf("wfn2-verse-auto-") === 0 && k !== autoKey).forEach((k) => localStorage.removeItem(k)); } catch (e) {} }
    const done = doneToday();
    const steps = [
      ["verse", "Verse of the Day", "#/"],
      ["declaration", "Today’s declaration", "#/prayer/declaration"],
      ["study", "Bible study", "#/study/" + t.study.slug],
      ["sermon", "Sermon", "#/sermon/" + t.sermon.slug],
      ["night", "Night prayer", "#/prayer/night"],
    ];
    const nDone = steps.filter((s) => done[s[0]]).length;
    function tail(k, d) {
      if (d[k]) return '<span class="small muted" style="padding-right:6px">Done</span>';
      if (k === "night" && new Date().getHours() < NIGHT_HOUR) return '<span class="small muted" style="padding-right:4px">From 6pm</span>';
      return `<span class="chev">${icon("chev", "xs")}</span>`;
    }
    const plan = (C.READING_PLANS || [])[0];
    const prog = plan ? W.S.getPlanProgress(plan.slug) : null;
    const nextDay = plan ? Math.min(plan.days.length, (prog && prog.completedDays ? prog.completedDays.length : 0) + 1) : 0;
    const lastRead = W.read("wfn2-last-read", null);
    const declPreview = (t.declaration.lines || []).filter(Boolean).slice(0, 2);

    main.innerHTML = `
    <header class="page-head">
      <div class="row">
        ${W.emblem(30, document.documentElement.dataset.theme === "dark" ? "#EFEBE4" : "#1F1D1B")}
        <span style="flex-grow:1"></span>
        <a class="icon-btn" href="#/library/find" aria-label="Search everything">${icon("search")}</a>
      </div>
      <p class="eyebrow" style="margin-top:10px">${esc(date)}</p>
      <h1>${greeting()}${name}</h1>
    </header>

    <div class="page">
      <section class="hero" id="votd" aria-labelledby="votdH">
        <div style="display:flex;align-items:center;gap:8px;margin:-6px -10px -6px 0"><h2 id="votdH" class="eyebrow" style="flex-grow:1">Verse of the Day</h2>
          <button class="icon-btn on-hero" id="vMore" aria-label="More: meaning, listen, share, translate" aria-expanded="false" aria-controls="votdMore">${icon("summary")}</button></div>
        <p class="verse" data-tr>${esc(t.verse.text)}</p>
        <span class="ref">${esc(t.verse.ref)} · KJV${done.verse ? ` <span class="amen-dot" title="Amen’d">${icon("check", "xs")}</span>` : ""}</span>
        <div class="reveal" id="votdMore" hidden>
          ${t.verse.summary ? `<p class="summary" data-tr>${esc(t.verse.summary)}</p>` : ""}
          <div class="mini-actions" role="toolbar" aria-label="Verse actions">
            <button class="glass-ic" id="vListen" aria-label="Listen" aria-pressed="false">${icon("listen", "sm")}</button>
            <button class="glass-ic" id="vShare" aria-label="Share">${icon("share", "sm")}</button>
            <button class="glass-ic" type="button" data-translate="#votd" aria-label="Translate">${icon("globe", "sm")}<span data-tlab class="sr">Translate</span></button>
            <span style="flex-grow:1"></span>
            <button class="amen-pill ${done.verse ? "on" : ""}" id="vAmen" aria-pressed="${!!done.verse}">${icon("check", "xs")}<span>${done.verse ? "Amen’d" : "Amen"}</span></button>
          </div>
        </div>
      </section>

      ${W.refugeCard ? W.refugeCard() : ""}

      <section class="card pad" aria-labelledby="dayH" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;align-items:baseline"><h2 id="dayH" class="h2" style="flex-grow:1">Your day in the Word</h2><span class="small muted" id="dayCount" style="font-variant-numeric:tabular-nums">${nDone} of ${steps.length}</span></div>
        <div style="display:flex;gap:4px" aria-hidden="true">${steps.map((s) => `<span data-bar="${s[0]}" style="flex:1;height:5px;border-radius:9px;transition:background .25s;background:${done[s[0]] ? "var(--spruce)" : "var(--sunk)"}"></span>`).join("")}</div>
        <div class="list day-list" style="margin:0 -18px">
          ${steps.map((s) => `<div class="row-link" style="min-height:52px;padding:0 10px 0 6px;gap:4px">
            <button class="day-tick" type="button" data-tick="${s[0]}" role="checkbox" aria-checked="${!!done[s[0]]}" aria-label="${s[1]}: mark ${done[s[0]] ? "not done" : "done"}"><span class="radio-dot ${done[s[0]] ? "on" : canTick(s[0]) ? "" : "locked"}" aria-hidden="true"></span></button>
            <a class="grow day-go" href="${s[2]}" data-go="${s[0]}" style="flex-direction:row;align-items:center;min-height:52px;text-decoration:none;color:var(--ink)"><span class="label" style="flex-grow:1;${done[s[0]] ? "color:var(--ink-3)" : ""}">${s[1]}</span><span class="day-tail">${tail(s[0], done)}</span></a>
          </div>`).join("")}
        </div>
      </section>

      <div class="duo" role="group" aria-label="Today’s study and sermon">
        <a class="duo-card" href="#/study/${esc(t.study.slug)}">
          ${t.study.poster ? `<img src="${esc(W.asset(t.study.poster))}" alt="${esc(t.study.posterAlt || "")}" loading="lazy">` : `<span class="duo-ph c-amber">${icon("summary")}</span>`}
          <span class="duo-meta"><span class="eyebrow amber">Bible study</span><span class="duo-t">${esc(t.study.title)}</span><span class="small muted">${esc((t.study.verses || []).map((v) => v.ref)[0] || t.study.ref || "")}</span></span>
        </a>
        <a class="duo-card" href="#/sermon/${esc(t.sermon.slug)}">
          <img src="${esc(W.sermonPoster(t.sermon.slug))}" alt="" loading="lazy" onerror="this.outerHTML='<span class=&quot;duo-ph c-slate&quot;></span>'">
          <span class="duo-meta"><span class="eyebrow slate">Sermon</span><span class="duo-t">${esc(t.sermon.title)}</span><span class="small muted">${esc(t.sermon.ref || "")}</span></span>
        </a>
      </div>

      ${(() => {
        const h = new Date().getHours();
        let c;
        if (h < 4) c = { href: "#/dreams/fire", ic: "flame", tone: "slate", eb: "Before you sleep", t: (t.dreamFire && t.dreamFire.title) || "Fire prayer", s: "Twelve prayer points to cover you through the night." };
        else if (h < 14 && t.morning && t.morning.title) c = { href: "#/morning", ic: "sun", tone: "amber", eb: "Command the Morning", t: t.morning.title, s: "Pray it out loud before you step out. " + (t.morning.points || []).length + " prayer points for the day ahead." };
        else if (h < 18) c = { href: "#/prayer/declaration", ic: "flame", tone: "spruce", eb: "This afternoon · Today’s declaration", t: declPreview[0] || "Declare it out loud", s: "Speak it again over the rest of your day." };
        else c = { href: "#/prayer/night", ic: "moon", tone: "slate", eb: "Before you close your eyes", t: "Night prayer", s: (t.night.text || "").slice(0, 120) + "…" };
        return `<a class="card pad hour-card" href="${c.href}" style="display:flex;flex-direction:column;gap:8px;text-decoration:none;color:var(--ink)">
          <span style="display:flex;align-items:center;gap:8px"><span class="tile-ic c-${c.tone}">${icon(c.ic)}</span><span class="eyebrow ${c.tone}" style="flex-grow:1">${esc(c.eb)}</span>${icon("chev", "sm")}</span>
          <span class="serif" style="font-size:20px;line-height:27px">${esc(c.t)}</span>
          <span class="small ink2">${esc(c.s)}</span></a>`;
      })()}

      <section class="card pad today-play" aria-labelledby="playH" style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:baseline"><h2 id="playH" class="eyebrow amber" style="flex-grow:1">Today’s Word game</h2><a class="small" href="#/library/games" style="font-weight:600;color:var(--spruce);text-decoration:none">All games</a></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <a href="#/puzzle/daily" style="text-decoration:none;color:var(--ink);background:var(--bg);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:2px"><span class="serif" style="font-size:17px">Word puzzle</span><span class="small muted">Six words, two minutes</span></a>
          <a href="#/game/verse" style="text-decoration:none;color:var(--ink);background:var(--bg);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:2px"><span class="serif" style="font-size:17px">Verse builder</span><span class="small muted">Learn today’s verse</span></a>
        </div>
      </section>

      ${lastRead ? `<a class="card pad-s" href="#/bible/${esc(lastRead.slug)}/${lastRead.ch}" style="display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--ink)">
        <span class="tile-ic c-amber">${icon("bible")}</span>
        <span style="flex-grow:1;display:flex;flex-direction:column;gap:2px"><span class="small muted">Continue reading</span><span class="serif" style="font-size:18px">${esc(lastRead.name)} ${lastRead.ch}</span></span>${icon("chev", "sm")}</a>` : ""}

      <p class="small muted today-end">That’s the whole day. Sermons, studies, films, books and games are all in <a href="#/library">Library</a>.</p>
    </div>`;

    const toggle = (btn, panel, on) => { panel.hidden = !on; btn.setAttribute("aria-expanded", String(on)); };
    const vMore = W.$("#vMore"), vPanel = W.$("#votdMore");
    vMore.onclick = () => toggle(vMore, vPanel, vPanel.hidden);
    W.$("#vListen").onclick = (e) => W.speak([W.$("#votd .verse").textContent, t.verse.ref.replace(":", ", verse ")], e.currentTarget);
    W.$("#vShare").onclick = () => W.shareOrCopy({ title: "Verse of the Day", text: "“" + t.verse.text + "” " + t.verse.ref, url: "https://wfnglobal.org/app/" });
    const amen = (btn, key, onTxt, offTxt, msg) => {
      const on = !doneToday()[key];
      markDone(key, on);
      btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", String(on));
      btn.querySelector("span").textContent = on ? onTxt : offTxt;
      if (on) W.toast(msg);
      refreshDay();
    };
    W.$("#vAmen").onclick = (e) => amen(e.currentTarget, "verse", "Amen’d", "Amen", "Amen. Verse kept for today.");
    // Your day in the Word: nothing is ticked for you; tick any step, in any order.
    const tail2 = (k, d) => tail(k, d);
    function refreshDay() {
      const d = doneToday();
      const n = steps.filter((s) => d[s[0]]).length;
      const c = W.$("#dayCount"); if (c) c.textContent = n + " of " + steps.length;
      W.$$("[data-bar]", main).forEach((b) => { b.style.background = d[b.dataset.bar] ? "var(--spruce)" : "var(--sunk)"; });
      W.$$("[data-tick]", main).forEach((b) => {
        const k = b.dataset.tick, on = !!d[k];
        b.setAttribute("aria-checked", String(on));
        b.querySelector(".radio-dot").classList.toggle("on", on);
        b.querySelector(".radio-dot").classList.toggle("locked", !on && !canTick(k));
        const row = b.parentElement, lab = row.querySelector(".label"), tail = row.querySelector(".day-tail");
        lab.style.color = on ? "var(--ink-3)" : "";
        tail.innerHTML = tail2(k, d);
      });
    }
    W.$$("[data-tick]", main).forEach((b) => b.onclick = () => { const k = b.dataset.tick;
      if (!canTick(k)) {
        if (k === "night") return W.toast("Night prayer opens at 6pm. Come back tonight.");
        const names = { declaration: "the declaration", study: "the Bible study", sermon: "the sermon" };
        W.toast("Open " + (names[k] || "it") + " first, then tick it.");
        { const a = b.parentElement.querySelector(".day-go"); if (a) setTimeout(() => (location.hash = a.getAttribute("href")), 700); }
        return;
      }
      markDone(k, !doneToday()[k]); refreshDay();
      const map = { verse: ["#vAmen", "Amen’d"] }; const m = map[k];
      if (m) { const on = !!doneToday()[k], a = W.$(m[0]); a.classList.toggle("on", on); a.setAttribute("aria-pressed", String(on)); a.querySelector("span").textContent = on ? m[1] : "Amen"; } });
    W.$$('[data-go="verse"]', main).forEach((a) => a.onclick = (e) => { e.preventDefault(); const v = W.$("#votd"); v.scrollIntoView({ behavior: "smooth", block: "center" }); toggle(vMore, vPanel, true); v.classList.add("pulse-once"); setTimeout(() => v.classList.remove("pulse-once"), 1400); });
  });
})();
