# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A short story, *Happily Ever After?* (Gab and Hannah), written part by part with the user, plus an animated web comic of it.

- `story.md` is the prose: the source of truth for the story text, one `## Part N` section per part.
- `comic/` is the web comic: plain HTML/CSS/JS with no build step or dependencies to install. Open `comic/index.html` directly in a browser.

## Story workflow

The user sends each new part as rough text in English that's not their first language. For each part:
1. Fix grammar and improve flow, keeping their meaning. Show the result in the chat, with a short list of what changed. Flag any added lines or changes in meaning so they can be dropped.
2. Append it to `story.md` as the next `## Part N`. If the user asks to insert or reorder, renumber the parts.
3. Update the comic (below) so it stays in sync with `story.md`.

## Comic architecture (OOP — keep this structure)

The user asked for an object-oriented structure that stays readable as the story grows. Follow it in all updates; don't fold code back into one big file.

Scripts are classic `<script src>` files (not ES modules) so the page works from `file://`. Top-level classes are shared globals. **Load order in `index.html` matters:** core → `avatars/` → `assets/SharedDefs.js` → `scenes/partN.js` → `story.js` → `main.js`.

- `js/core/Svg.js`: static helpers (`esc`, `transform`, `paint`). Always escape text through `Svg.esc` / `Scene.text`.
- `js/core/Scene.js`: base class for every panel drawing. A subclass implements `draw()` and returns SVG markup for a 400×260 canvas. Shared shapes are helper methods here: `bg`, `splitBg`, `person`, `bubble`, `thought`, `text`, `sfx`, `typing`, `monitor`, `phone`, `roomScreen`, `loopRing`, `chip`, `use`/`uses`/`animated`, `stars`. Motion helpers are `anim(name, markup, {delay, dur, once, vars})` and `pop(markup, delay)`. If two scenes need the same shape, add a helper here instead of duplicating it.
- `css/animations.css`: all motion. Looping motion (`bob`, `sway`, `laugh`, `talk`, `jump`, `sigh`, `float`, `twinkle`, `pulse`, `ring`…) runs only once its panel is on screen. One-shot entrances (`pop`, `drop`, `fade`, `flash`, `cursor`) wait hidden until then. Panels slide in from alternating sides (`Part.enterFor`). **Never put an animation class on an element that has its own `transform` attribute**, because the CSS transform replaces it. `anim()` always wraps the content in a new `<g>`.
- `js/core/Panel.js`, `Part.js`, `ComicBook.js`: rendering hierarchy (panel → part section → whole book, with cover, ending and reveal-on-scroll).
- `js/core/BookCover.js` + `css/cover.css` + `js/scenes/cover.js` (`CoverScene`): the first page is a closed book with a sticky note ("You don't need to read this book if you don't want to." — the user's wording, keep it). "Open the book" swings the cover open, then scrolls to `#part-1`. Cover text comes from `STORY.cover` in `story.js`.
- `body { overflow-x: clip }` in `comic.css` stops panels waiting to slide in from widening the page on phones. Keep it.
- `js/core/Character.js`: cast registry (`Character.get(id)`). The cast is declared in `story.js`, with one `looks` entry per avatar style.
- `js/core/AvatarLibrary.js`: loads DiceBear at runtime from jsDelivr (`@dicebear/core` + the style's package, pinned to 9.4.3; a style package exports `create`/`meta`/`schema` directly, so import the module itself as the style). It replaces each `g.person`'s `.person-body` with an avatar and applies the style's `extras` transform to `.person-extras`. If loading fails, the hand-drawn fallback from `SharedDefs` stays.
- `js/avatars/`: one `AvatarStyle` subclass per DiceBear style. Each one maps the comic's face names to that style's options and gives its placement in the bust box. **Active: `AdventurerStyle`**, chosen by the user: Gab `short06`, the comma ("sperm") fringe; Hannah `long09`. It's CC BY 4.0, so its `credit` must stay in the footer. It draws heads only, so `torso: true` puts `#torso-<who>` from `SharedDefs` under the head, and `nativeBlush` uses the style's own blush. `OpenPeepsStyle` and `AvataaarsStyle` are earlier looks. Switch styles in `main.js`.
- `js/assets/SharedDefs.js`: reusable `<defs>` (hand-drawn characters, `f-<face>` faces, blush, headphones, note, spark, heart, arrow, cursor).
- `js/scenes/partN.js`: one `…Scene` class per panel for that part.
- `js/story.js`: pure data. `CAST` plus `STORY.parts[]`, each with `number`, `title`, `mood`, `panels: [{ scene, caption, alt }]`, and `fullText` (copied from `story.md`).

### Adding a new story part to the comic

1. Create `js/scenes/partN.js` with one `XxxScene extends Scene` per panel (usually 2–5 panels).
   **Act the story out; don't narrate it.** The user wants scenes, not story text. Carry the moment with dialogue bubbles that pop in one after another, thoughts, `sfx` ("DING!", "RING!"), and character motion (`person(..., { anim })`).
2. Add its `<script>` tag in `index.html` after the previous part's scenes.
3. Add the part to `STORY.parts` in `story.js`: a short `narration` line per panel (scene-setting only, such as "That night…" or "3 hours later…"), `alt` text, and `fullText` matching `story.md`.
4. Keep the "To be continued…" ending until the user says the story is finished.

### Conventions

- **Mood = colour arc.** `mood: 1` grey (lonely), `2` warming (Hannah arrives), `3` full colour. Scenes paint with mood classes/variables (`wall`, `wall2`, `floor`, `screen`, `accent`, `ui`, `chip`, `her`, `shirt`; `--skin`, `--hair`, `--hairH`…) defined in `css/comic.css`, never with hard-coded character colours. Avatars read these variables too.
- `person(who, { x, y, scale, rotate, face, blush, phones })` draws a 100×120-unit bust. Faces: `neutral`, `smile`, `laugh`, `sad`, `calm`, `wow`, `love`. A new face needs an `f-<name>` def in `SharedDefs` **and** an entry in every style's `FACES` map in `js/avatars/`.
- Open Peeps faces are turned to the viewer's right, so the visible ear is on the left of the head. Put props such as a phone at the ear there.
- Lettering: Google Fonts **Comic Neue** for captions and bubbles, and **Bangers** for titles. In scenes, pass `display: true` to `text()`/`bubble()` for shouts and sound effects (Comic Neue's bold is too light for them).
- Panels have a CSS halftone-dot overlay (`.art::after`). The art is wrapped in `.art` by `Panel`.
- Narration boxes are short scene-setting lines. The full prose lives in the collapsed "Read Part N in full" `<details>`.
- Adventurer faces look straight ahead, so both ears are visible. Put a phone held to the ear at the left ear, at the edge of the face.

## Checking the comic

There are no tests. To check the comic visually, take a full-page screenshot with headless Edge (PowerShell), then view it in parts:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=15000 --window-size=1000,6400 --screenshot="<scratchpad>\shot.png" "file:///D:/Gab/ShortStory/comic/index.html"
```

Headless Edge won't shrink its window below about 500px, so to check phone layout, load the page in a 390px-wide `<iframe>` from a scratch HTML file (add `--allow-file-access-from-files`). To see console errors, add `--enable-logging=stderr --v=0` and capture stderr (run via `Start-Process ... -RedirectStandardError`). `--virtual-time-budget` gives the avatar library and fonts time to load. If panels come out dark or faded, the shot caught the fade-in: retake it with a larger budget (30000). A still shot shows only one frame of the looping motion, but it does confirm the end state of every entrance.

## Publishing

The comic is published as a private Claude artifact, "Happily Ever After?" (slug `0cd2b9da-c744-4630-a57e-3885a9f9d4d3`). Republish with `publish_files`, sending every file under `comic/` with its relative path as `as`. Hannah may be a real person, so don't share or make it public unless the user asks.
