// WFN App 2.0: Find refuge. Tap how you feel, get a verse, a short prayer and Listen.
(function () {
  "use strict";
  const W = window.WFN2;
  const { esc, icon } = W;
  // Verses copied from the app's own KJV text (app/data/bible).
  const FEEL = [
    {
      "k": "anxious",
      "label": "Anxious",
      "slug": "philippians",
      "ch": 4,
      "v": 6,
      "ref": "Philippians 4:6-7",
      "text": "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
      "prayer": "Father, here is the thing I keep turning over in my mind. I put it in Your hands now, by name. Guard my heart and my thoughts with a peace I can't explain. In Jesus' name, Amen."
    },
    {
      "k": "grieving",
      "label": "Grieving",
      "slug": "psalms",
      "ch": 34,
      "v": 18,
      "ref": "Psalm 34:18",
      "text": "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
      "prayer": "Lord, You are close to the broken, so You are close to me right now. Hold what I can't carry. Sit with me in this, and let me feel that I am not alone in it. Amen."
    },
    {
      "k": "alone",
      "label": "Alone",
      "slug": "hebrews",
      "ch": 13,
      "v": 5,
      "ref": "Hebrews 13:5",
      "text": "…for he hath said, I will never leave thee, nor forsake thee.",
      "prayer": "Jesus, You said You would never leave me. When the room is quiet and nobody calls, be the One who stays. Set me in a family, and let me know Your company today. Amen."
    },
    {
      "k": "afraid",
      "label": "Afraid",
      "slug": "isaiah",
      "ch": 41,
      "v": 10,
      "ref": "Isaiah 41:10",
      "text": "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
      "prayer": "God, I'm afraid, and I'm telling You plainly. Take my hand. Strengthen me for what's in front of me and hold me up when my knees give way. Amen."
    },
    {
      "k": "sick",
      "label": "Sick",
      "slug": "jeremiah",
      "ch": 30,
      "v": 17,
      "ref": "Jeremiah 30:17",
      "text": "For I will restore health unto thee, and I will heal thee of thy wounds, saith the LORD…",
      "prayer": "Lord, You are the God who restores. Touch my body where it hurts. Give wisdom to those who care for me, and rest to my mind while I wait on You. Amen."
    },
    {
      "k": "tempted",
      "label": "Tempted",
      "slug": "1-corinthians",
      "ch": 10,
      "v": 13,
      "ref": "1 Corinthians 10:13",
      "text": "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.",
      "prayer": "Father, show me the way out You've already made, and give me the strength to take it right now. I choose You over this. Amen."
    },
    {
      "k": "weary",
      "label": "Weary",
      "slug": "matthew",
      "ch": 11,
      "v": 28,
      "ref": "Matthew 11:28",
      "text": "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
      "prayer": "Jesus, I'm tired in my body and in my soul. I come to You as You invited me. Trade my weight for Your rest. Amen."
    },
    {
      "k": "sleep",
      "label": "Can't sleep",
      "slug": "psalms",
      "ch": 4,
      "v": 8,
      "ref": "Psalm 4:8",
      "text": "I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.",
      "prayer": "Lord, quiet the noise in my head. You are watching over this house tonight, so I can let go. Give me sleep that restores me. Amen."
    }
  ];
  W.REFUGE = FEEL;

  function chips(cls) {
    return `<div class="feel ${cls || ""}" role="list">${FEEL.map((f) => `<button class="feel-chip" role="listitem" data-feel="${f.k}">${esc(f.label)}</button>`).join("")}</div>`;
  }
  // The card on Today
  W.refugeCard = function () {
    return `<section class="card pad refuge-card" aria-labelledby="refH">
      <span class="eyebrow spruce" style="display:flex;align-items:center;gap:6px">${icon("shield", "xs")}Find refuge</span>
      <h2 id="refH" class="refuge-q">How is your heart right now?</h2>
      <p class="small ink2">Tap one. You’ll get a verse, a short prayer and a way to listen.</p>
      ${chips()}
    </section>`;
  };
  function open(k) {
    const f = FEEL.find((x) => x.k === k); if (!f) return;
    try { const n = W.read("wfn2-refuge", {}); n[k] = (n[k] || 0) + 1; W.write("wfn2-refuge", n); } catch (e) {}
    W.sheet(`<div class="sheet-head"><h2>${esc(f.label)}</h2><button class="btn sm soft" data-close>Close</button></div>
      <div class="refuge-sheet">
        <p class="refuge-verse serif" data-tr>“${esc(f.text)}”</p>
        <span class="refuge-ref">${esc(f.ref)} · KJV</span>
        <span class="eyebrow spruce" style="margin-top:6px">Pray this</span>
        <p class="refuge-prayer serif" data-tr>${esc(f.prayer)}</p>
        <div class="refuge-acts">
          <button class="btn" id="rfListen" aria-pressed="false">${icon("listen", "sm")}Listen</button>
          <a class="btn soft" href="#/bible/${f.slug}/${f.ch}/${f.v}">${icon("bible", "sm")}Read the chapter</a>
          <button class="btn ghost" id="rfShare">${icon("share", "sm")}Share</button>
        </div>
        <a class="refuge-more" href="#/prayer/request">${icon("hand", "sm")}<span>Ask the WFN prayer team to stand with you</span>${icon("chev", "xs")}</a>
      </div>`, (el) => {
      W.$("#rfListen", el).onclick = (e) => W.speak([f.text.replace(/…/g, ""), f.ref.replace(":", ", verse "), f.prayer], e.currentTarget);
      W.$("#rfShare", el).onclick = () => W.shareOrCopy({ title: "Find refuge: " + f.label, text: "“" + f.text + "” " + f.ref + "\n\n" + f.prayer, url: "https://wfnglobal.org/app/" });
      W.$$("a", el).forEach((a) => a.addEventListener("click", () => setTimeout(W.closeSheet, 0)));
    });
  }
  W.openRefuge = open;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-feel]"); if (!b) return;
    e.preventDefault(); open(b.dataset.feel);
  });

  // A page of its own, linked from Prayer: #/refuge or #/refuge/anxious
  W.view("refuge", function (main, parts) {
    main.innerHTML = W.topbar("Find refuge", { back: "#/prayer" }) + `<div class="page">
      <section class="hero refuge-hero"><span class="eyebrow">A place to run to</span>
        <p class="verse">God is our refuge and strength, a very present help in trouble.</p><span class="ref">Psalm 46:1 · KJV</span></section>
      <section class="card pad" style="display:flex;flex-direction:column;gap:12px"><h2 class="refuge-q">How is your heart right now?</h2>${chips()}</section>
      <div class="card list">${FEEL.map((f) => `<button class="row-link" data-feel="${f.k}" style="border:0;width:100%;text-align:left;background:none"><span class="grow"><span class="label">${esc(f.label)}</span><span class="hint">${esc(f.ref)}</span></span><span class="chev">${icon("chev", "xs")}</span></button>`).join("")}</div>
    </div>`;
    if (parts[0]) setTimeout(() => open(parts[0]), 60);
  });
})();
