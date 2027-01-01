#!/usr/bin/env node
/*
 * Generates the audiobook for one or more Library books.
 *
 *   node tools/audiobook.js <slug> [<slug>...]            (needs AZURE_SPEECH_KEY + AZURE_SPEECH_REGION)
 *   node tools/audiobook.js <slug> [<slug>...] --dry-run  (no Azure calls; writes the text/SSML per track to a temp dir)
 *
 * Reads library/<slug>.html, splits it into tracks (00 = Introduction,
 * then one track per <article class="chapter">), reads each track with
 * Azure's Andrew HD voice (the same human voice used in WFN videos) and
 * writes assets/library/audio/<slug>/<NN>.mp3 plus manifest.json, which
 * the on-page player (assets/js/wfn-audiobook.js) reads.
 *
 * Runs on GitHub Actions (.github/workflows/audiobook.yml), where the
 * Azure key lives as a repo secret. Listening never uses the Azure
 * allowance: audio is made once here and served as static files.
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const VOICE = process.env.AUDIOBOOK_VOICE || "en-US-Andrew:DragonHDLatestNeural";
const VOICE_FALLBACK = process.env.AUDIOBOOK_VOICE_FALLBACK || "en-US-AndrewMultilingualNeural";
const RATE = "-4%";
const OUTPUT_FORMAT = "audio-24khz-48kbitrate-mono-mp3";
const MAX_CHUNK_CHARS = 4500;

const BREAK_TITLE = 700;
const BREAK_PARA = 400;
const BREAK_STORY = 1200;

// ── HTML helpers ──────────────────────────────────────────────────────
const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…", middot: "·", copy: "©",
  eacute: "é", rarr: "→", larr: "←", times: "×",
};
function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const cp = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try { return String.fromCodePoint(cp); } catch (_) { return ""; }
    }
    const v = NAMED[e.toLowerCase()];
    return v !== undefined ? v : m;
  });
}

const BLOCK_TAGS = new Set(["p", "h1", "h2", "h3", "h4", "li", "div", "blockquote", "cite", "ul", "ol", "section", "article", "nav", "header", "footer"]);
const VOID_TAGS = new Set(["br", "img", "hr", "meta", "link", "input", "source", "wbr"]);

/**
 * Tiny tokenizer: walks the HTML and returns a flat list of events:
 *   { type: "text", text, classes: [...ancestor classes], tags: [...ancestor tags] }
 *   { type: "open"/"close", tag, cls }
 * Text is flushed at every block boundary so each paragraph is one segment.
 */
function walk(html) {
  const events = [];
  const stack = []; // {tag, cls}
  let buf = "";
  const flush = () => {
    const t = buf.replace(/\s+/g, " ").trim();
    buf = "";
    if (!t) return;
    events.push({
      type: "text",
      text: t,
      classes: stack.flatMap((s) => s.cls),
      tags: stack.map((s) => s.tag),
    });
  };
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z0-9]+)([^>]*)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[4] !== undefined) { buf += decodeEntities(m[4]); continue; }
    if (!m[2]) continue; // comment
    const closing = m[1] === "/";
    const tag = m[2].toLowerCase();
    if (VOID_TAGS.has(tag)) { if (tag === "br") buf += " "; continue; }
    const block = BLOCK_TAGS.has(tag);
    if (!closing) {
      if (block) flush();
      const cm = /class\s*=\s*"([^"]*)"/i.exec(m[3] || "");
      const cls = cm ? cm[1].split(/\s+/).filter(Boolean) : [];
      stack.push({ tag, cls });
      if (block) events.push({ type: "open", tag, cls });
    } else {
      if (block) flush();
      // pop to the matching tag (tolerant of sloppy markup)
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag) {
          const [popped] = stack.splice(i, 1);
          stack.length = i;
          if (block) events.push({ type: "close", tag, cls: popped.cls });
          break;
        }
      }
    }
  }
  flush();
  return events;
}

/** Return the inner HTML of the first element with the given opening-tag regex, matching nested tags of the same name. */
function extractElement(html, openRe, tag) {
  const m = openRe.exec(html);
  if (!m) return null;
  const start = m.index + m[0].length;
  const tagRe = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  tagRe.lastIndex = start;
  let depth = 1, t;
  while ((t = tagRe.exec(html))) {
    depth += t[1] ? -1 : 1;
    if (depth === 0) return { inner: html.slice(start, t.index), end: tagRe.lastIndex };
  }
  return { inner: html.slice(start), end: html.length };
}

// ── Speakable text ────────────────────────────────────────────────────
const BOOKS = [
  "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth", "Samuel", "Kings",
  "Chronicles", "Ezra", "Nehemiah", "Esther", "Job", "Psalms", "Psalm", "Proverbs", "Ecclesiastes",
  "Song of Solomon", "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos",
  "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi",
  "Matthew", "Mark", "Luke", "John", "Acts", "Romans", "Corinthians", "Galatians", "Ephesians",
  "Philippians", "Colossians", "Thessalonians", "Timothy", "Titus", "Philemon", "Hebrews", "James",
  "Peter", "Jude", "Revelation",
];
const ORDINAL = { 1: "First", 2: "Second", 3: "Third" };
const BOOK_ALT = BOOKS.map((b) => b.replace(/ /g, "\\s+")).join("|");
// e.g. "2 Timothy 4:9-11, 16-17"  /  "Exodus 17:11-12"  /  "1 Peter 5:7"
const REF_RE = new RegExp(
  `\\b(?:([123])\\s+)?(${BOOK_ALT})\\s+(\\d+):(\\d+(?:\\s*[-–]\\s*\\d+)?(?:\\s*,\\s*\\d+(?:\\s*[-–]\\s*\\d+)?)*)`,
  "g"
);

function speakVerses(spec) {
  const parts = spec.split(/\s*,\s*/).map((p) => p.replace(/\s*[-–]\s*/, " to "));
  const plural = parts.length > 1 || /to/.test(parts[0]);
  return (plural ? "verses " : "verse ") + (parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1] : parts[0]);
}
function speakRef(num, book, ch, verses) {
  const b = (num ? ORDINAL[num] + " " : "") + book.replace(/\s+/g, " ");
  if (/^Psalms?$/.test(b)) return `Psalm ${ch}, ${speakVerses(verses)}`;
  if (/^(Philemon|Jude|Obadiah)$/.test(b) || (num && /^John$/.test(book) && num !== "1" && ch === "1")) return `${b}, ${speakVerses(verses)}`;
  return `${b} chapter ${ch}, ${speakVerses(verses)}`;
}

function speakable(text) {
  let s = text;
  s = s.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "");
  s = s.replace(/\s*[—–]\s*KJV\b/g, "").replace(/,\s*KJV\b/g, "").replace(/\bKJV\b/g, "");
  // "(Exodus 17:15)" → ", Exodus chapter 17, verse 15,"  — parentheses around a reference read as a short aside.
  s = s.replace(REF_RE, (m, num, book, ch, verses) => speakRef(num, book, ch, verses));
  // Chapter-only and single-chapter-book references: "Mark 11", "Numbers 22-24", "Jude 3", "Philemon 24".
  s = s.replace(new RegExp(`\\b(?:([123])\\s+)?(${BOOK_ALT})\\s+(\\d+)(?:\\s*[-–]\\s*(\\d+))?\\b(?!:)`, "g"), (m, num, book, a, b) => {
    const name = (num ? ORDINAL[num] + " " : "") + book.replace(/\s+/g, " ");
    if (/^(Philemon|Jude|Obadiah)$/.test(name)) return `${name}, ${b ? `verses ${a} to ${b}` : `verse ${a}`}`;
    if (/^Psalms?$/.test(name)) return b ? `Psalms ${a} to ${b}` : `Psalm ${a}`;
    return b ? `${name} chapters ${a} to ${b}` : `${name} chapter ${a}`;
  });
  s = s.replace(/\bch\.\s*(\d+)/gi, "chapter $1").replace(/\bchapters (\d+)\s*[-–]\s*(\d+)/g, "chapters $1 to $2");
  s = s.replace(/\(\s*vv?\.\s*(\d+)(?:\s*[-–]\s*(\d+))?\s*:/gi, (m, a, b) => `(${b ? `verses ${a} to ${b}` : `verse ${a}`}:`);
  // Bare references inside parentheses: "(1:18)", "(v.5)", "(vv. 2-3)".
  s = s.replace(/\((\d+):(\d+(?:\s*[-–]\s*\d+)?(?:\s*,\s*\d+(?:\s*[-–]\s*\d+)?)*)\)/g, (m, ch, v) => `, chapter ${ch}, ${speakVerses(v)}`);
  s = s.replace(/\(\s*vv?\.\s*(\d+(?:\s*[-–]\s*\d+)?(?:\s*,\s*\d+(?:\s*[-–]\s*\d+)?)*)\s*\)/gi, (m, v) => `, ${speakVerses(v)}`);
  s = s.replace(/\(([^()]*\b(?:chapter \d+|Psalm \d+|Philemon|Jude|Obadiah|John), verses? [^()]*)\)/g, ", $1");
  // Em dashes become a spoken pause.
  // Crisis-line numbers read digit by digit, not as large numbers.
  s = s.replace(/\b116 123\b/g, "1 1 6, 1 2 3").replace(/\b988\b/g, "9 8 8");
  s = s.replace(/\s*[—–]\s*/g, ", ");
  s = s.replace(/\.\.\./g, "…");
  s = s.replace(/&/g, " and ");
  s = s.replace(/\s+([,.;:!?])/g, "$1").replace(/,\s*,/g, ",").replace(/,\s*\./g, ".").replace(/\(\s*\)/g, "");
  s = s.replace(/^[,\s]+/, "").replace(/\s{2,}/g, " ").trim();
  return s;
}

function xmlEscape(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

// ── Building tracks ───────────────────────────────────────────────────
// A track is a list of pieces: { text } or { pause: ms }.
function piecesFromEvents(events) {
  const pieces = [];
  const pause = (ms) => {
    const last = pieces[pieces.length - 1];
    if (!last) return;
    if (last.pause !== undefined) last.pause = Math.max(last.pause, ms);
    else pieces.push({ pause: ms });
  };
  for (const ev of events) {
    if (ev.type === "open" && (ev.cls.includes("story-block") || ev.cls.includes("testimony-block"))) { pause(BREAK_STORY); continue; }
    if (ev.type === "close" && (ev.cls.includes("story-block") || ev.cls.includes("testimony-block"))) { pause(BREAK_STORY); continue; }
    if (ev.type === "open" && ev.cls.includes("selah-block")) { pause(BREAK_STORY); continue; }
    if (ev.type !== "text") continue;
    const c = ev.classes;
    if (c.includes("selah-label")) { pieces.push({ text: "Selah. Pause and consider." }); pause(BREAK_TITLE); continue; }
    let text = speakable(ev.text);
    if (!text) continue;
    if (ev.tags[ev.tags.length - 1] === "cite" || c.includes("scripture-ref")) {
      // reference after a quoted verse: attach to the previous paragraph as a short tag line
      pieces.push({ text: text.replace(/[.,;:]?$/, ".") });
      pause(BREAK_PARA);
      continue;
    }
    if (!/[.!?…"”'’:]$/.test(text)) text += ".";
    pieces.push({ text });
    const isTitle = c.includes("chapter-eyebrow") || c.includes("chapter-title") || c.includes("story-label") || c.includes("testimony-label") || /^h[1-4]$/.test(ev.tags[ev.tags.length - 1] || "");
    pause(isTitle ? BREAK_TITLE : BREAK_PARA);
  }
  while (pieces.length && pieces[pieces.length - 1].pause !== undefined) pieces.pop();
  return pieces;
}

function stripSkipped(html) {
  // Remove containers that are not read aloud.
  return html
    .replace(/<nav[\s\S]*?<\/nav>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "");
}

function buildTracks(slug) {
  const file = path.join(ROOT, "library", `${slug}.html`);
  const html = stripSkipped(fs.readFileSync(file, "utf8"));
  const title = speakable(decodeEntities((/<h1 class="book-title">([\s\S]*?)<\/h1>/.exec(html) || [])[1] || slug).replace(/<[^>]+>/g, ""));
  const sub = speakable(decodeEntities((/<p class="book-sub">([\s\S]*?)<\/p>/.exec(html) || [])[1] || "").replace(/<[^>]+>/g, ""));
  const intro = extractElement(html, /<div class="book-section[^"]*">/i, "div");
  const tracks = [];

  const introPieces = [
    { text: `${title}.` }, { pause: 500 },
    ...(sub ? [{ text: `${sub}.` }, { pause: 500 }] : []),
    { text: "By Ogbeni. Word and Faith Network." }, { pause: 1200 },
    { text: "Introduction." }, { pause: BREAK_TITLE },
    ...(intro ? piecesFromEvents(walk(intro.inner)) : []),
  ];
  tracks.push({ title: "Introduction", pieces: introPieces });

  const artRe = /<article class="chapter"[^>]*>/gi;
  let m;
  while ((m = artRe.exec(html))) {
    const el = extractElement(html.slice(m.index), /<article class="chapter"[^>]*>/i, "article");
    const inner = el.inner;
    const eyebrow = decodeEntities((/<p class="chapter-eyebrow">([\s\S]*?)<\/p>/.exec(inner) || [])[1] || "").replace(/<[^>]+>/g, "").trim();
    const chTitle = decodeEntities((/<h2 class="chapter-title">([\s\S]*?)<\/h2>/.exec(inner) || [])[1] || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    tracks.push({
      title: eyebrow ? `${eyebrow}: ${chTitle}` : chTitle,
      pieces: piecesFromEvents(walk(inner)),
    });
  }
  return { title: decodeEntities((/<h1 class="book-title">([\s\S]*?)<\/h1>/.exec(html) || [])[1] || slug).replace(/<[^>]+>/g, "").trim(), tracks };
}

/** Split a track's pieces into SSML request bodies of at most MAX_CHUNK_CHARS of text each. */
function chunkPieces(pieces) {
  const chunks = [];
  let cur = [], len = 0;
  for (const p of pieces) {
    const plen = p.text ? p.text.length : 0;
    if (p.text && len + plen > MAX_CHUNK_CHARS && cur.some((x) => x.text)) {
      while (cur.length && cur[cur.length - 1].pause !== undefined) cur.pop();
      chunks.push(cur); cur = []; len = 0;
    }
    if (!cur.length && p.pause !== undefined) continue;
    if (p.text && plen > MAX_CHUNK_CHARS) {
      // very long paragraph: split at sentence boundaries
      const sentences = p.text.match(/[^.!?…]+[.!?…]+["”’']?\s*|.+$/g) || [p.text];
      for (const s of sentences) {
        if (len + s.length > MAX_CHUNK_CHARS && cur.length) { chunks.push(cur); cur = []; len = 0; }
        cur.push({ text: s.trim() }); len += s.length;
      }
      continue;
    }
    cur.push(p); len += plen;
  }
  while (cur.length && cur[cur.length - 1].pause !== undefined) cur.pop();
  if (cur.length) chunks.push(cur);
  return chunks;
}

function ssmlFor(chunk, voice) {
  const body = chunk.map((p) => (p.text !== undefined ? xmlEscape(p.text) + " " : `<break time="${p.pause}ms"/>`)).join("");
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">` +
    `<voice name="${voice}"><prosody rate="${RATE}">${body.trim()}</prosody></voice></speak>`
  );
}

// ── Azure ─────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let useFallbackVoice = false;

async function synth(chunk, key, region) {
  async function request(voice) {
    return fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": OUTPUT_FORMAT,
        "User-Agent": "wfnglobal-audiobook",
      },
      body: ssmlFor(chunk, voice),
    });
  }
  let lastErr = "";
  for (let attempt = 1; attempt <= 4; attempt++) {
    let res = await request(useFallbackVoice ? VOICE_FALLBACK : VOICE);
    if (!res.ok && !useFallbackVoice && res.status !== 429 && res.status < 500) {
      // HD voices are not enabled on every resource/region — drop to the
      // standard Andrew Multilingual voice once, for the rest of the run.
      const t = await res.text().catch(() => "");
      console.warn(`Voice ${VOICE} failed (${res.status}: ${t}); falling back to ${VOICE_FALLBACK}.`);
      useFallbackVoice = true;
      res = await request(VOICE_FALLBACK);
    }
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    lastErr = `${res.status}: ${await res.text().catch(() => "")}`;
    if (res.status === 429 || res.status >= 500) {
      const wait = Number(res.headers.get("retry-after")) * 1000 || 4000 * attempt * attempt;
      console.warn(`Azure ${lastErr} — retrying in ${Math.round(wait / 1000)}s (attempt ${attempt}/4)`);
      await sleep(wait);
      continue;
    }
    break;
  }
  throw new Error(`Azure Speech request failed (${lastErr})`);
}

function ffprobeDuration(file) {
  const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file]).toString().trim();
  return Math.round(parseFloat(out) * 10) / 10;
}

// ── Main ──────────────────────────────────────────────────────────────
async function main() {
  const args = process.argv.slice(2);
  const dry = args.includes("--dry-run");
  const slugs = args.filter((a) => !a.startsWith("--"));
  // --only=0,3 remakes just those tracks and keeps the rest of an existing book
  // (e.g. --only=0 to re-record only the Introduction).
  const onlyArg = args.find((a) => a.startsWith("--only="));
  const only = onlyArg ? onlyArg.slice(7).split(",").filter(Boolean).map(Number) : null;
  if (!slugs.length) {
    console.error("Usage: node tools/audiobook.js <slug> [<slug>...] [--dry-run] [--only=0,1]");
    process.exit(2);
  }
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!dry && (!key || !region)) throw new Error("AZURE_SPEECH_KEY and AZURE_SPEECH_REGION must be set (or use --dry-run).");

  const dryDir = dry ? fs.mkdtempSync(path.join(os.tmpdir(), "wfn-audiobook-")) : null;
  let grandText = 0, grandSsml = 0;

  for (const slug of slugs) {
    const book = buildTracks(slug);
    const outDir = path.join(ROOT, "assets", "library", "audio", slug);
    const work = fs.mkdtempSync(path.join(os.tmpdir(), `wfn-ab-${slug}-`));
    if (!dry) fs.mkdirSync(outDir, { recursive: true });
    const manifest = { slug, title: book.title, voice: "Andrew", generated: new Date().toISOString(), tracks: [] };
    let old = null;
    if (only) {
      try { old = JSON.parse(fs.readFileSync(path.join(outDir, "manifest.json"), "utf8")); } catch (e) { throw new Error(`--only needs an existing ${slug} manifest`); }
      if (old.tracks.length !== book.tracks.length) throw new Error(`${slug}: the book now has ${book.tracks.length} tracks but its audio has ${old.tracks.length}; remake the whole book instead`);
    }
    let bookText = 0, bookSsml = 0;

    for (let i = 0; i < book.tracks.length; i++) {
      const tr = book.tracks[i];
      const nn = String(i).padStart(2, "0");
      if (only && !only.includes(i)) { manifest.tracks.push(old.tracks[i]); continue; }
      const chunks = chunkPieces(tr.pieces);
      const textChars = tr.pieces.reduce((a, p) => a + (p.text ? p.text.length + 1 : 0), 0);
      const ssmlChars = chunks.reduce((a, c) => a + ssmlFor(c, VOICE).length, 0);
      bookText += textChars; bookSsml += ssmlChars;

      if (dry) {
        const d = path.join(dryDir, slug);
        fs.mkdirSync(d, { recursive: true });
        fs.writeFileSync(path.join(d, `${nn}.txt`), tr.pieces.map((p) => (p.text !== undefined ? p.text : `   [pause ${p.pause}ms]`)).join("\n"));
        fs.writeFileSync(path.join(d, `${nn}.ssml.xml`), chunks.map((c) => ssmlFor(c, VOICE)).join("\n\n<!-- next request -->\n\n"));
        console.log(`  ${slug} ${nn}  ${String(textChars).padStart(6)} chars  ${chunks.length} request(s)  ${tr.title}`);
        continue;
      }

      const parts = [];
      for (let c = 0; c < chunks.length; c++) {
        const buf = await synth(chunks[c], key, region);
        const p = path.join(work, `${nn}-${String(c).padStart(3, "0")}.mp3`);
        fs.writeFileSync(p, buf);
        parts.push(p);
      }
      const list = path.join(work, `${nn}.txt`);
      fs.writeFileSync(list, parts.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join("\n"));
      const out = path.join(outDir, `${nn}.mp3`);
      execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", out]);
      const duration = ffprobeDuration(out);
      manifest.tracks.push({ n: i, title: tr.title, file: `${nn}.mp3`, duration });
      console.log(`  ${slug} ${nn}  ${Math.round(duration / 60)} min  ${tr.title}`);
    }

    if (!dry) {
      fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
    }
    fs.rmSync(work, { recursive: true, force: true });
    console.log(`${slug}: ${book.tracks.length} tracks, ${bookText.toLocaleString()} text characters (${bookSsml.toLocaleString()} incl. SSML markup)`);
    grandText += bookText; grandSsml += bookSsml;
  }

  if (dry) console.log(`Dry run: text and SSML written to ${dryDir}`);
  console.log(`Total characters ${dry ? "that would be" : ""} billed: ~${grandText.toLocaleString()} (text) / ${grandSsml.toLocaleString()} (incl. SSML markup)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
