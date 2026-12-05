# Comic style guide — *Happily Ever After?*

How the comic is built, so every new part looks and moves like the ones before it.
Code details live in `CLAUDE.md`; this file is about the look, the storytelling and the rules.

## 1. Keep the three versions in sync

Every change to the story goes into all three, in this order:

1. **`story.md`**: the prose (one `## Part N` per part).
2. **`script.md`**: the comic script (title page, pages, panels, captions, dialogue, SFX).
3. **The comic** (`comic/`): scenes and story data built from the script.

A change in any one (a new part, a revised scene, a renamed character, a changed line) is copied into the other two before publishing. The comic's "Read Part N in full" text is the prose from `story.md`, word for word.

## 2. Cast

| | Look | Notes |
|---|---|---|
| **Gab** | DiceBear Adventurer, hair `short06` (comma fringe), thin round glasses `variant04` | Headset (`phones: true`) whenever he games, streams or is on a call. Shirt colour is the mood's `--shirt`. |
| **Hannah** | Adventurer, hair `long09` | **Faceless until Part 4**: before her Instagram, she is only a gold username tag (`herTag`) and her warm balloon (`herSay`). Her face first appears on page 19, in her Instagram photos; from then on she can appear. |
| Strangers | Never drawn | Only usernames in dark chips ("Mark", "kai_03"…), and plain white balloons. |

Faces: `neutral`, `smile`, `laugh`, `sad`, `calm` (eyes closed), `wow`, `love`. A face change inside one panel is two stacked `person()`s, the top one fading out.

## 3. Colour = how Gab feels

- **Mood 1, grey:** loneliness. Parts 1–2, and any relapse (e.g. page 15 after the stream ends). The only colour allowed is screen light (`--glow`, blue) and small accents.
- **Mood 2, warming:** Hannah is around.
- **Mood 3, full colour:** Gab is happy. First used on page 13 ("They barely knew each other").
- **Gold (`--gold`) is Hannah's colour**, the same in every mood: her tag, her balloon edge and sparkle, her glow on a dark screen, her voice's ribbons.
- Mood is set per page, and can change per panel, so colour can leak in panel by panel.
- Never hard-code a character's colours; use the mood variables.

## 4. Recurring motifs

- **Wall clock** (`clock()`): frozen at the same hour (11:48 / 10:48) in Parts 1–2; hands racing (`racing: true`) once time flies with Hannah.
- **Wall calendar** (`calendar()`): the routine days. In the ending it fills with little doodles.
- **The routine grid**: Work / Play / Work out / Sleep (+ CREATE ROOM in Part 2).
- **Game room counter** (`n/8 players`): 1/8 means alone; it climbs when Hannah hosts.
- **Her voice**: golden music ribbons or light wrapping around Gab (gold stroked paths with `stroke-dasharray` in an `anim('flow', …)`, whose dashes run outward from the phone; page 19).
- **Screens**: chats, buttons and system lines ("… has left the room.") are drawn as real UI.

## 5. Pages and panels

- Each part opens on a **title page**: one 480×320 panel with a kicker ("PART 3"), a big Bangers title, and the opening caption. Each part ends on a hook.
- **3–6 panels per page.** Act the story out; don't narrate it. Dialogue, reactions and sound effects carry the scene; captions only frame it.
- Canvas sizes (`static size`):

| Size | Use |
|---|---|
| 400×260 | default panel |
| 220–260×260 | quiet beats, close-ups, reactions |
| 160×260 | strips (repeating beats side by side) |
| 200×180 | montage cells |
| 600×260 / 800×200 | wide establishing shots and time-lapses |

- Panels in a row share a height. A row of 3+ narrow panels pairs up two to a row on phones.
- Wide panels (2.2:1 or wider) are cut into equal slices on phones, so **keep faces and key props away from the cut lines** (x = 300 on a 600-wide panel, x = 400 on an 800-wide one).
- **Loosening:** from Part 3 on, as Gab's world opens up, panels can tilt (`tilt`, −3° to 3°) and lettering can burst over a border (`burst: true`). Parts 1–2 stay rigid and straight.

## 6. Lettering

- **Fonts:** Comic Neue for captions, balloons and chat; Bangers (`display: true`) for titles, shouts and SFX.
- **Captions** (Gab's inner voice): yellow boxes, written in the story data, not in the scene. Top-left captions set the scene and come first; bottom-right captions land after the action.
- **Gab and strangers:** white balloons with a black outline (`say`).
- **Hannah:** cream balloon with a gold outline and a twinkling gold sparkle at the tail (`herSay`).
- **Thoughts:** cloud bubbles (`think`).
- **Quiet lines** (whispers, sleepy voices): smaller size, italic.
- **SFX:** Bangers with a white outline, tilted (`sfx`). They are coloured for emotion (red alarm, gold for Hannah moments, grey for empty ones).
- Keep text at least 13 units in a 400-wide panel, and keep balloons inside the panel unless the panel bursts.

## 7. Motion

- Panels on the page in view appear one at a time, 0.85 s apart (`Reader.STEP`). Busy montages set a faster page `step` (page 3: 280 ms). Turning back replays them.
- **Every panel makes a sound that fits its picture** as it appears (`js/core/Sound.js`, made with Web Audio, no files; mute button in the nav). A scene names it with `static sound = '…'`; a panel config can override it with `sound`. Caption bands tick. The sounds:
  - `chime`: the default soft pop.
  - `type`: keyboard. `click`: mouse or button. `game`: lasers. `victory`: fanfare.
  - `chat`: message blip. `ding`: notification. `buzz`: phone vibrating. `ring`: an incoming call.
  - `alarm`: the alarm clock. `clock`: ticking. `thud`: a drop or a workout. `whoosh`: time passing. `swipe`: scrolling a feed.
  - `poof`: someone leaving. `off`: a screen going dark. `hum`: empty, lonely rooms. `sad`: a falling two-note sigh.
  - `laugh`. `heart`: a heartbeat for nerves and shyness. `music`: songs.
  - `sparkle`: Hannah, the sound version of her gold. Give her moments this sound.
  - Gab's room: `meow` and `purr` (the cat), `creak` (the gym door and the kitchen door), `kibble` (cat food shaken into the bowls), `breeze`/`latch` (the bedroom window opening/closing), `swipe` (turning round), `click` (the computer).
- Inside a panel, things happen in reading order: captions fade in, then balloons pop about 1 s apart (`pop` delays such as 0.3 → 1.4 → 2.4), and SFX hit with the action.
- Characters keep a small looping motion that fits the mood (`bob` content, `sigh` sad, `laugh`, `talk`, `jump` for surprise or joy, `breathe` for stillness).
- One-shot moves tell beats: `drop` (a notification lands), `slidein` (a name arrives), `lower` (a fist drops), `out` / `fade` (a smile fades, a light goes out).

## 8. Before publishing

1. Desktop check: headless Edge at 1280×760 with reduced motion, one shot per page (`#page-N`).
2. Phone check: a 390-wide iframe. Look for sliced panels cutting through faces, text too small, and panels too big.
3. Confirm `story.md`, `script.md` and the comic all match.
4. Republish the private artifact.

## Gab's room (front page of the apology book)

- **Four walls, one mood.** Desk (front), Shelf (left), Door (back), Window (right). The room's mood shows in the wall colours *and* the view out of the window: 1 rainy night (grey, cans and old drafts, Gab sad), 2 dawn (warmer walls, `.room-slide.mood-2` overrides, fewer drafts, the cat on the windowsill), 3 a sunny day (full colour, tidy, the cat on his desk, lilies on the wall shelf, Gab smiling).
- **Day and night.** The window follows the real clock too (6 pm – 6 am is night): rain (grey day / rainy night), after the rain (dawn / clear night, full moon), full colour (sunny day / stars with fairy lights on the curtain rod). Lamps are lit at night in every mood.
- **Words follow the mood.** Gab's thought, the Dec 24 note, photo captions, music, the drafts and the games message all get happier with the room (sorry → hopeful → happy); mood 3 adds a `thank_you.txt`.
- Gab writes on a **computer**, not paper. Two cats keep their own colours in every mood: **Molly** (grey and white: bed → windowsill → desk) and **Max** (orange tabby: cat bed → beanbag → bed); posters go grey in mood 1 (`.mood-1 .poster`).
- Game posters (Dota 2, Monster Hunter) are drawn in the comic's own style, inspired by the games, never traced from the official art.
- Everything clickable glows on hover and has a keyboard focus ring; overlays zoom out of the thing clicked.
