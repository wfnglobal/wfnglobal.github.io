# The Object Study — WFN's shadow-reveal format

Agreed with Oladapo (Dec 2026): a weekly companion video for the Bible
Study posts (which otherwise only get a static poster). One object from
the lesson sits lit in near-dark. Nothing moves except its shadow, which
resolves into a second, larger image — the rest of the story. The object
is the lesson; the shadow is the promise.

This is deliberately **not** a copy of "Keyless" — no keyhole, no
aperture-shaped frame. WFN's own tell is the thin gold line the object
rests on (see "The altar line" below), and the fact that the camera never
moves at all.

## How it's built (so this is cheap to repeat)

It is **not** a new template. It's the existing `social/templates/
reel-scenes.html` engine (same intro, captions, chapter cards, title
card, watermark, Ken-Burns machinery) used two ways on purpose:

1. **No `data-kb` attribute on the scene's `<section>`.** The CSS Ken-Burns
   animations are only defined for `[data-kb="push|pull|panl|panr|rise"]`
   (see the `.scene[data-kb=...]` rules). Omit it entirely and the layer
   gets no transform at all — a genuinely locked-off shot — for free,
   with zero changes to the renderer or its JS driver.
2. **The "reveal" is just two scenes, not one animated shadow.** A
   `-held` scene (the object alone, a small flat shadow, cool/dim light)
   crossfades into a `-cast` scene (the *same* object at the *same*
   position/scale, now warmly lit, with a large shadow silhouette
   stretched across the wall behind it). Because the object doesn't move
   between the two, the ordinary scene crossfade (~2.2s, already built
   into the generic driver) reads as the shadow *arriving*, not a cut.
   Content.json just lists both scene keys in order like any other
   `"template": "scenes"` piece — no new code path in generate-reel.js.

So: new scene art + a 7-ish line content.json is the entire job. The only
genuinely new idea per piece is *what the shadow becomes*.

## The shadow technique

Don't invent a new silhouette from scratch each time — reuse one of the
existing `fig-*` defs (`fig-staff`, `fig-robe`, `fig-raise`, `fig-seated`,
`fig-david`, `fig-modern`, `fig-hind`) or a simple new hand-drawn shape,
but render it as a **flat, single-tone shadow**, not a lit figure:
`fill="#000"` (or a dark tone blended toward the wall colour) at
`opacity ~0.6-0.75`, no `glow8` filter, no `--rim`. Scale/skew it
non-uniformly (e.g. `scale(0.9, 1.6)`) so it reads as *thrown*, not just a
recoloured copy of the asset. The physical object stays genuinely lit
(glow8 + `--rim`, same as any hero figure) — it's the one thing in frame
that never stops being itself.

## The altar line

Every scene in this format — held or cast — carries the same thin gold
horizontal line under the object: `stroke="#C9A24E"`, ~300px wide,
centred. Dim (`opacity ~0.35`) in the `-held` scene, brighter
(`opacity ~0.75`) in the `-cast` scene once the light has arrived. This
is the one constant across every object/every week — it's what makes a
viewer recognise "this is a WFN Object Study" before they've even read
the kicker.

## The verse

Comes in as its own `scripture: true` caption line, same serif as every
other reel, after the shadow has resolved and holds static — the
artwork performs, the words just sit there, exact KJV, fully legible,
never part of the animation.

## Length & caption

Shorter than the daily sermon reel: one object, one reveal, one verse,
one short prayer line — 60-90 words of narration is plenty (~25-35s).
Caption follows the same formula as every other asset, but the link line
is study-specific: `📖 Full study: link in bio` instead of the sermon's
"Read the full sermon" line.

## File naming

`social/reels/study-<bible-study-slug>.json` → renders to
`social/posts/study-<slug>.mp4` / `.cover.png` (the reel-post.yml
workflow renders by filename, not by date, so this naming doesn't
collide with the daily `reel-YYYY-MM-DD.json` pipeline at all).

## The first three (Dec 2026)

| Study | Object (held) | Shadow (cast) | Verse |
|---|---|---|---|
| Avenge Me of Mine Adversary (Luke 18:1-8) | a door and its iron ring-knocker | `fig-raise`, stretched — the judge rising to act | "Shall not God avenge his own elect, which cry day and night unto him?" — Luke 18:7 |
| It Is Enough (1 Kings 19:3-8) | the cake and cruse of water under the juniper tree | `fig-robe`, stretched — the mantled figure at the cave mouth | "And after the fire a still small voice." — 1 Kings 19:12 |
| Because He Believed in His God (Daniel 6) | the stone sealing the den, with the king's signet pressed in wax | a hand-drawn lion's head, calm, mouth shut | "My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me." — Daniel 6:22 |

Scene keys: `knockheld`/`knockcast`, `provheld`/`provcast`,
`sealheld`/`sealcast` — all in `social/templates/reel-scenes.html`.

## Picking the next one

Any Bible Study with a single, nameable, hand-sized object works:
Ruth's handful of grain, the woman's hem, Peter's net, Gideon's fleece,
the widow's two mites, the centurion's sword. Avoid studies whose
"object" is really a place or an abstraction (a storm, a crowd) — those
belong in the regular `reel-scenes.html` illustrated-film format
instead, where the camera is free to move.
