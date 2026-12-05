# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A short story, *Happily Ever After?* (Gab and Hannah), written part by part with the user, plus an animated web comic of it.

- `story.md` is the prose: the source of truth for the story text, one `## Part N` section per part.
- **Every change goes into all three: `story.md`, `script.md` and the comic** (the user asked for this). Never change one without the others.
- `comic-style.md` is the style guide (cast looks, colour moods, motifs, panel sizes, lettering, motion). Follow it for every new or revised page, and update it when a new convention is set.
- `script.md` is the comic script (pages, panels, captions, dialogue). The comic follows it; `comic-plan.md` is the rebuild plan. Built from the script: Parts 1–5 (pages 1–23). Part 6 is still an older one-page version to be rebuilt.
- `comic/` is the web comic: plain HTML/CSS/JS with no build step or dependencies to install. Open `comic/index.html` directly in a browser.

## Apology book (current focus)

`apology-plan.md` plans a separate short book where Gab apologizes to Hannah. While `SHOW_APOLOGY = true` in `comic/js/story/apology.js`, `main.js` renders `APOLOGY` instead of `STORY`: the story pages are hidden, **not deleted** (the user asked for this). Its scenes live in `js/scenes/apology/` (`cover.js`, `pages.js`), its cover theme is `.cover-apology`; its one part uses `label: 'Chapter 0'` and `readLabel` (`Part` supports both), and `Scene.mendedHeart` draws its plastered/cracked heart. The book is six parts (Chapters 0–5); each chapter opens on a `ChapterTitleScene` (`chapterTitle()` in `apology.js`), and only the last part has `fullText` (the whole letter): `Part` shows no prose button when `fullText` is empty. `ApologyScene` (base in `pages.js`) adds `jagged` (the scribbled-out words) and `softGlow` (a radial-gradient light: flat translucent warm fills turn muddy over the grey moods). The ending page can carry a `surprise` (`STORY.ending.surprise`: `{ button, note, message, art, alt }`, rendered by `ComicBook`): a gift button that reveals a note, a scene and a message on click; the apology book's is `LiliesScene`. Its box is `hidden` until the click, so its one-shot animations (including `stem`, a stroke drawing itself via `--len`) start then. **Front page: Gab's room** (`room-plan.md`, renovation: `room-renovation-plan.md`): a book with `room` config gets a first slide `#room` before the cover, drawn by `Room` (`js/core/Room.js`, styles `css/room.css` + `css/desktop.css`). The room is **four walls you turn between**, a CSS 3D box (camera in the middle: `perspective` = half the width `--rw`; `.room-turn` rotates by `--a`, 90° a turn; ‹ › buttons, ←/→ keys, swipe, compass dots). Walls are `RoomWallScene` subclasses in `js/scenes/apology/room/` (`base.js` first, then `desk.js`, `shelf.js`, `door.js`, `window.js`), 1100×620, listed in `room.walls` as front, left, back, right; each sets `static label`, `alt`, and `focus` (the x range kept on tall screens). They get `{ mood, books, label, pet, dates, today }`; wall and floor run far past the viewBox and each wall is clipped at its corners. Only the faced wall is `.seen`/`.facing` (looping motion pauses on the others). Clickable things are `[data-act]` groups (`RoomWallScene.button`), handled by `Room`: `book` → `BookViewer`, `calendar` → `CalendarView` (real date, `room.calendar.dates` circled with a countdown), `computer` → `Desktop` (folders from `room.computer.folders`, kinds books/photos/files/music/games/bin/settings), `cat` (wakes: `.awake`, `meow`/`purr`), `door` (the gym door toggles `.open`). All three overlays extend `RoomOverlay` (zoom out of the clicked thing, Esc/✕/backdrop closes). The wall clock is live (`liveClock`; `Room` turns `g.clock-hand` every second). **Mood:** `Room.mood` is the setting in the computer's Settings (`localStorage` `room-mood`: auto/1/2/3) or, on auto, `room.mood` + `Room.progress` (`room-progress`: 1 once the ending is reached, 2 once the surprise is opened; saved by `ComicBook`). `Room.refresh()` redraws the walls (and re-runs the avatar upgrade via the `redraw` hook) when it changes. Test hook: `index.html?wall=N&mood=M`. The room slide is locked (`data-lock`: `Reader.locked` hides the nav and blocks keys/wheel/swipe; `goTo` still works); `Reader` fires a `slidechange` event on `#comic`. The `open: true` book in the viewer has "Open this book" → `Reader.goTo('cover')`; `locked: true` books show blurred with `note`. Navigate by slide id with `Reader.goTo(id)` (the cover opens to `page-1`). `ending.actions: true` adds "Read from the start" (`BookCover.close()` + cover) and "Back to the room". Headless screenshots don't show the reader scrolling inside an iframe: check navigation by logging `#comic`'s `scrollLeft` with `--dump-dom`. Headless Edge doesn't advance CSS transitions: to see the room mid-turn, inject a long `transition-duration` with a negative `transition-delay`. Apology changes don't go into `story.md`/`script.md`.

## Story workflow

The user sends each new part as rough text in English that's not their first language. For each part:
1. Fix grammar and improve flow, keeping their meaning. Show the result in the chat, with a short list of what changed. Flag any added lines or changes in meaning so they can be dropped.
2. Append it to `story.md` as the next `## Part N`. If the user asks to insert or reorder, renumber the parts.
3. Update the comic (below) so it stays in sync with `story.md`.

## Comic architecture (OOP — keep this structure)

The user asked for an object-oriented structure that stays readable as the story grows. Follow it in all updates; don't fold code back into one big file.

Scripts are classic `<script src>` files (not ES modules) so the page works from `file://`. Top-level classes are shared globals. **Load order in `index.html` matters:** core (`RoomOverlay` before `BookViewer`/`CalendarView`/`Desktop`, before `Room`) → `avatars/` → `assets/SharedDefs.js` → scenes (`scenes/partN/pageNN.js`) → `story/story.js` → `story/partN.js` → `main.js`.

- `js/core/Svg.js`: static helpers (`esc`, `transform`, `paint`). Always escape text through `Svg.esc` / `Scene.text`.
- `js/core/Scene.js`: base class for every panel drawing. A subclass implements `draw()` and returns SVG markup for a 400×260 canvas. Shared shapes are helper methods here: `bg`, `splitBg`, `person`, `bubble`, `thought`, `text`, `sfx`, `typing`, `monitor`, `phone`, `roomScreen`, `loopRing`, `chip`, `use`/`uses`/`animated`, `stars`. Motion helpers are `anim(name, markup, {delay, dur, once, vars})` and `pop(markup, delay)`. If two scenes need the same shape, add a helper here instead of duplicating it.
- `css/animations.css`: all motion. Looping motion (`bob`, `sway`, `laugh`, `talk`, `jump`, `sigh`, `float`, `twinkle`, `pulse`, `ring`…) runs only once its panel is on screen. One-shot entrances (`pop`, `drop`, `fade`, `flash`, `cursor`) wait hidden until then. Panels slide in from alternating sides (`Part.enterFor`). **Never put an animation class on an element that has its own `transform` attribute**, because the CSS transform replaces it. `anim()` always wraps the content in a new `<g>`.
- **Side-scrolling reader.** `ComicBook` renders one row of slides: cover → every comic page → ending. `js/core/Reader.js` turns pages (arrow buttons, ←/→ keys, mouse wheel, swipe, `#page-N` in the address); a page taller than the screen scrolls down before the wheel turns it. On the page in view, Reader adds `.show` to each panel in turn (`Reader.STEP` = 850 ms apart, or the page's own `step`, e.g. `{ step: 280, rows }` on the page-3 montage), playing each panel's sound: `js/core/Sound.js` synthesizes named effects with Web Audio (no sound files; silent until the first click/key; mute button in the nav, saved in localStorage). Each scene sets `static sound = 'type'` etc. (list in `comic-style.md`), and a panel config can override it with `sound`; leaving a page adds `.reset`, so scenes replay on return and nothing animates off screen. Styles: `css/reader.css`.
- Hierarchy: `Part` (pages + full prose, opened in a `<dialog>` from the button under its last page) → `Page` (rows of panels laid out like a printed page; rows share a height and keep each scene's canvas proportions; `{ band: [...] }` rows are caption strips; `layout: 'title'` is a one-panel opening page; on phones the page reflows into a column: neighbouring narrow panels in rows of 3+ pair up two abreast, unpaired square or tall panels shrink to 74%, and extra-wide panels are cut into stacked slices (`Scene.slices` / `renderSlice`: panels 2.2:1 or wider, cut at equal widths; opt out with `static split = false`) so lettering stays readable. Caption boxes never grow wider than one slice; keep faces away from the cut lines) → `Panel` (a Scene plus its captions).
- Scenes set their canvas with `static size = [w, h]` (default 400×260) and get `this.args` from the data. Captions live in the data (`captions: ['…', { text, at: 'bottom', delay }]`) and `Scene.captions()` letters them as yellow boxes inside the art; dialogue/thoughts/SFX live in the scene (`say`, `think`, `sfx`). Other helpers: `captionBox`, `lines`, `arm`, `clock` (frozen in Parts 1–2, `racing` later), `calendar`, `bed`, `screenWord`, `uid` (unique ids for clipPaths), `anim(..., { origin })` to rotate round a point.
- `js/core/BookCover.js` + `css/cover.css` + `js/scenes/cover.js` (`CoverScene`): the first page is a closed book with a sticky note ("You don't need to read this book if you don't want to." — the user's wording, keep it). "Open the book" swings the cover open, then scrolls to `#part-1`. Cover text comes from `STORY.cover` in `story.js`.
- `body { overflow: hidden }`: only the reader scrolls (sideways). Gab wears glasses (Adventurer `glasses: 'variant04'` in his look).
- `js/core/Character.js`: cast registry (`Character.get(id)`). The cast is declared in `story.js`, with one `looks` entry per avatar style.
- `js/core/AvatarLibrary.js`: loads DiceBear at runtime from jsDelivr (`@dicebear/core` + the style's package, pinned to 9.4.3; a style package exports `create`/`meta`/`schema` directly, so import the module itself as the style). It replaces each `g.person`'s `.person-body` with an avatar and applies the style's `extras` transform to `.person-extras`. If loading fails, the hand-drawn fallback from `SharedDefs` stays.
- `js/avatars/`: one `AvatarStyle` subclass per DiceBear style. Each one maps the comic's face names to that style's options and gives its placement in the bust box. **Active: `AdventurerStyle`**, chosen by the user: Gab `short06`, the comma ("sperm") fringe; Hannah `long09`. It's CC BY 4.0, so its `credit` must stay in the footer. It draws heads only, so `torso: true` puts `#torso-<who>` from `SharedDefs` under the head, and `nativeBlush` uses the style's own blush. `OpenPeepsStyle` and `AvataaarsStyle` are earlier looks. Switch styles in `main.js`.
- `js/assets/SharedDefs.js`: reusable `<defs>` (hand-drawn characters, `f-<face>` faces, blush, headphones, note, spark, heart, arrow, cursor).
- `js/scenes/partN/pageNN.js`: the `…Scene` classes for one script page (older parts: `js/scenes/partN.js`). A base class shared by several pages (e.g. `GameRoomScene` in `part2/page08.js`, `PhoneChatScene` in `part4/page17.js`, also used by Part 5) must load before the pages that extend it.
- `js/story/story.js`: `CAST` and the `STORY` frame; each `js/story/partN.js` does `STORY.parts.push({ number, title, mood, pages: [{ layout?, rows | panels }], fullText })`. Panel config: `{ scene, args, captions, alt, tilt, mood }`. `fullText` is copied from `story.md`.

### Adding a new story part to the comic

Write its script pages in `script.md` first (with the user), then build page by page:

1. Create `js/scenes/partN/pageNN.js` per page with one `XxxScene extends Scene` per panel.
   **Act the story out; don't narrate it.** The user wants scenes, not story text. Carry the moment with dialogue bubbles that pop in one after another, thoughts, `sfx` ("DING!", "RING!"), and character motion (`person(..., { anim })`).
2. Add the `<script>` tags in `index.html` after the previous part's scenes, and `js/story/partN.js` after the previous part's data.
3. In `js/story/partN.js`: the pages and rows, each panel's captions from the script, `alt` text, and `fullText` matching `story.md`.
4. Keep the "To be continued…" ending until the user says the story is finished.

### Conventions

- **Mood = colour arc.** `mood: 1` grey (lonely), `2` warming (Hannah arrives), `3` full colour. Scenes paint with mood classes/variables (`wall`, `wall2`, `floor`, `screen`, `accent`, `ui`, `chip`, `her`, `shirt`; `--skin`, `--hair`, `--hairH`…) defined in `css/comic.css`, never with hard-coded character colours. Avatars read these variables too.
- `person(who, { x, y, scale, rotate, face, blush, phones })` draws a 100×120-unit bust. Faces: `neutral`, `smile`, `laugh`, `sad`, `calm`, `wow`, `love`. A new face needs an `f-<name>` def in `SharedDefs` **and** an entry in every style's `FACES` map in `js/avatars/`.
- Open Peeps faces are turned to the viewer's right, so the visible ear is on the left of the head. Put props such as a phone at the ear there.
- Lettering: Google Fonts **Comic Neue** for captions and bubbles, and **Bangers** for titles. In scenes, pass `display: true` to `text()`/`bubble()` for shouts and sound effects (Comic Neue's bold is too light for them).
- Panels have a CSS halftone-dot overlay (`.art::after`). The art is wrapped in `.art` by `Panel`.
- Captions come from the script (Gab's inner voice). The full prose opens from "Read Part N in full" under each part's last page.
- Adventurer faces look straight ahead, so both ears are visible. Put a phone held to the ear at the left ear, at the edge of the face.

## Checking the comic

There are no tests. To check a page, screenshot it with headless Edge (PowerShell), opening `index.html#page-N`. Add `--force-prefers-reduced-motion` to see every page in its finished state (panel entrances are real-time CSS transitions that headless shots often catch half-way):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=15000 --window-size=1280,760 --screenshot="<scratchpad>\shot.png" "file:///D:/Gab/ShortStory/comic/index.html#page-3"
```

Headless Edge won't shrink its window below about 500px, so to check phone layout, load the page in a 390px-wide `<iframe>` from a scratch HTML file (add `--allow-file-access-from-files`). To see console errors, add `--enable-logging=stderr --v=0` and capture stderr (run via `Start-Process ... -RedirectStandardError`). `--virtual-time-budget` gives the avatar library and fonts time to load. If panels come out dark or faded, the shot caught the fade-in: retake it with a larger budget (30000). A still shot shows only one frame of the looping motion, but it does confirm the end state of every entrance.

## Publishing

The comic is published as a private Claude artifact, "Happily Ever After?" (slug `0cd2b9da-c744-4630-a57e-3885a9f9d4d3`). Republish with `publish_files`, sending every file under `comic/` with its relative path as `as`. Hannah may be a real person, so don't share or make it public unless the user asks.
