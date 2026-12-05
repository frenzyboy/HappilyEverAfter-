# Gab's room: renovation (plan)

Follows `room-plan.md` (rounds 1–3 are built). This round, from the user:

> Make the room bigger. Add a cat as a pet. Make the room able to rotate. The calendar is clickable and zooms in; its date follows the current date, and Dec 24 is circled: a date with Hannah. Add several backgrounds that change with the mood.

Second message:

> Computer instead of paper. Make the clock work on the current time. Add a door to the gym room. Add Dota 2 and Monster Hunter posters on the wall.

Third message:

> Make the computer work: it can be clicked and shows some folders (you decide for now). Add settings in the computer where I can set the background to the mood I want.

Lines marked ✱ are my wording or my reading of the request. Change or drop them.

## What she sees

### 1. A bigger room that turns

The room becomes **four walls**, and you can turn round to see each one. ✱ "Rotate" read as turning to look round the room, not spinning the picture.

| Wall | What's on it |
|---|---|
| **Desk** (front, where you start) | Gab at his desk, now **at a computer** (section 5), lamp, **the working clock** (section 6), sticky notes, **the calendar**, his thought of Hannah. |
| **Shelf** (left) | The bookshelf, now full-height and wider, with the books to pick (the viewer works as before). A reading chair. |
| **Window** (right) | The bed under a big window. **The view out of the window changes with the mood** (section 4). The cat's favourite spot. |
| **Door** (behind) | The room's door, **the door to the gym room** (section 7), a coat hook with his hoodie, a corkboard of photos (one of Hannah ✱), the cat's bowl and bed. |

**The posters** (section 8) go on the shelf wall and the window wall ✱, so both are seen while turning.

- **Turning:** ↺ / ↻ buttons at the screen's sides, ← / → keys, dragging or swiping sideways. Each turn is 90°, played as a 3D turn (the walls are the inside of a CSS 3D box, `perspective` + `rotateY`), and the room snaps to the next wall.
- A small compass of four dots at the bottom shows which wall you face.
- The room stays locked: turning is the only way to move, and you still leave it only by opening a book. "Pick a book ✨" points the way ("the shelf is to your left ←" ✱ when you're not facing it).
- **Bigger:** each wall is its own full drawing (1100×620, like now), so the room has four times the space. The shelf no longer squeezes in next to the desk.
- Reduced motion: no 3D turn, the wall just changes, with a short fade.

### 2. The cat

A pet cat lives in the room ✱ (name, colour and breed still to choose: placeholder a grey-and-white cat called **"Mochi"** ✱).

- It's drawn once (`Scene.cat(x, y, { pose, scale })`, poses: `sleep`, `sit`, `loaf`, `stretch`) and appears on a different wall depending on the mood ✱: curled up asleep on the bed (mood 1), sitting on the windowsill watching out (mood 2), on Gab's desk beside him (mood 3).
- Its tail sways and it breathes slowly (looping motion, only while its wall is in view).
- **Click/tap the cat:** it wakes, a little "mrrp ♥" bubble pops up, and it purrs (a new synthesized `meow` / `purr` sound in `Sound.js`). Then it settles back. It's a button (keyboard too).
- The cat's colours are mood-proof: it stays grey-and-white in every mood (mood colours don't change it), or picks up colour with the room ✱ (decide).

### 3. The calendar

- The calendar on the desk wall is a button. Clicking it zooms it up off the wall into a **month view**, like the book viewer: dark backdrop, ✕ to close, Esc.
- **It follows the real date:** it opens on today's month (`new Date()`), with today marked.
- **Dec 24 is circled in red** with a heart and the note *"Date with Hannah ♥"* ✱. If today is before Dec 24, a line under it counts down: *"19 days to go"* ✱ (on Dec 5). On the day: *"Today!"* ✱. After it (Dec 25 onwards), it points to next year's Dec 24 ✱.
- ‹ › flip months, so from any month she can reach December.
- On the wall (small), the calendar shows today's month and day too, with the red circle drawn on it only when it's December.
- Reduced motion: no zoom, the month view just appears.

### 4. Backgrounds that change with the mood

The room has three looks, one per mood (the comic's colour arc: 1 grey, 2 warming, 3 full colour). Mood changes the wall and floor colours (through the mood classes, as now) **and** the view out of the window, plus a few details:

| Mood | Window | Room |
|---|---|---|
| **1, grey (now)** | Rainy night, moon, rain on the glass | Grey, drafts everywhere, Gab sad and sighing, the cat asleep |
| **2, warming** ✱ | Dawn: rain stopped, a pink-orange sky, a few birds | Warmer walls, fewer drafts, curtains open, Gab calm, the cat at the window |
| **3, full colour** ✱ | A clear day with sun and clouds (or a starry night with fairy lights ✱ pick one) | Full colour, tidy desk, lilies in a vase (from the surprise), Gab smiling, the cat on his desk |

**What sets the mood** ✱ (recommended): her progress through the book, saved in `localStorage`:
- mood 1 until she has opened the apology book,
- mood 2 once she has read to the ending,
- mood 3 once she has opened the surprise (the lilies).

So coming "Back to the room" after the ending, the room has changed. A small "↺ reset" in the corner ✱ (or none) puts it back to grey.

Alternative: a light switch / lamp on the desk wall that cycles the three moods by hand.

### 5. A computer instead of paper

- Gab writes the story **on a computer**, not on paper: a monitor (the `monitor` helper), keyboard and mouse on the desk; his hands are on the keyboard.
- On the screen, his words type and get deleted, again and again ✱ (`typing` helper): *"Dear Hannah, I"* → deleted → *"I'm sorry"* … with the `type` sound when its wall comes into view.
- The screen's glow lights his face (a cool `softGlow`), next to the warm lamp.
- The mess changes to match ✱: no loose pages on the desk; instead, empty energy-drink cans / snack wrappers and a few sticky notes. The crumpled paper on the floor goes, except a few old printed drafts in the bin ✱ (or keep all the paper balls? decide).
- Mood 1: a dim screen at night; mood 3: on the screen, a photo of the two of them as wallpaper ✱.

### 5b. The computer works: a desktop with folders and settings

**Clicking the monitor** zooms it up to fill the screen (like the book viewer and the calendar) and shows **Gab's desktop** ✱: a wallpaper, folder icons, a taskbar with the real time (same clock as the wall), and ✕ / Esc to step back from the desk. Double-click (or one tap on phones) opens a folder in a window you can close.

The folders, my choice for now ✱ (all can be renamed, removed or filled later):

| Folder | Inside |
|---|---|
| **📖 Our Story** | The two books as files: *Chapter Zero: I'm Sorry* (opens it, same as from the shelf: zoom → cover) and *Happily Ever After?* (blurred, "still being written"). |
| **🖼️ Photos** | A few drawn "photos" of moments from the comic (thumbnails of existing scenes, e.g. their first chat, Hannah smiling), opened one by one with ‹ ›. No real photos. |
| **📝 Drafts** | Gab's failed apology attempts: *sorry_v1.txt*, *sorry_v2_final.txt*, *sorry_v2_final_REAL.txt* …, each one or two lines, crossed out, ending with the one he sent ✱. |
| **🎵 Music** | A short playlist ✱ ("songs that remind me of you"): titles only, or a play button for a soft synthesized melody (`Sound.js`, no music files). |
| **🎮 Games** | Dota 2 and Monster Hunter shortcuts. Clicking one: a popup *"Not now. I have something more important to finish."* ✱ |
| **🗑️ Recycle Bin** | Crumpled drafts; "Empty bin" plays a crumple sound ✱. |
| **⚙️ Settings** | See below. |

**⚙️ Settings: Room background**

- A panel with the room's mood, picked by you:
  - **Auto** (default): follows her progress through the book (section 4).
  - **Rainy night** (mood 1, grey)
  - **Dawn** (mood 2, warming)
  - **Full colour** (mood 3)
- Each choice shows a small preview of the window view. Picking one changes the room behind the computer straight away (the walls, window view, cat's spot and details), and it's saved in `localStorage`, so the room opens that way next time.
- Also in Settings ✱: **Desktop wallpaper** (a few choices: plain, stars, a drawn photo of them), **Sound** on/off (the same mute as the nav), and **Clock**: 12h / 24h.
- This answers open question 3: the mood follows her progress unless it's set by hand here.

### 6. The clock works

- The wall clock shows **the real time** (`new Date()`); its hands move: minute and hour hands update every minute, and a second hand ticks ✱.
- It's a live clock drawn in the SVG; `Room` updates the hands' rotation while the desk wall is in view (stops when the room is left).
- Reduced motion: hands still show the right time, but the second hand doesn't sweep.
- ✱ Optional: the window's sky follows the time too (night/day), but the planned mood views (section 4) win; decide.

### 7. The door to the gym room

- On the door wall, a second door with a sign: **"GYM"** ✱ (dumbbell icon).
- **Clicking it opens the door** (swings in 3D), showing a peek into a home gym ✱: a bench, a dumbbell rack, a barbell, a punching bag, a mirror, a towel. Click again or ✕ to close it.
- You can't go in ✱: the room stays the only room. (If the gym should be a full room you can walk into, that's a bigger build: say so.)
- A door creak sound (`door`, new in `Sound.js`).

### 8. Game posters: Dota 2 and Monster Hunter

- Two posters taped on the walls ✱ (corners curling a little):
  - **Dota 2:** dark red poster with a hand-drawn emblem in the spirit of the game's logo and "DOTA 2" lettered in Bangers ✱.
  - **Monster Hunter:** a poster with a big monster silhouette (a wyvern) and crossed hunting weapons, lettered "MONSTER HUNTER" ✱.
- They're drawn in the comic's own hand-drawn style, not copied logo images (no image files; everything stays SVG). Note: the real logos are trademarks; for a private gift this is fan-style decoration, but they shouldn't be traced from the official art.
- They follow the mood: grey in mood 1, colour in mood 3.

## How it's built

- **`RoomScene` splits into four wall scenes** in `js/scenes/apology/room.js` (or `room/` with one file per wall): `DeskWallScene`, `ShelfWallScene`, `WindowWallScene`, `DoorWallScene`, all `extends RoomWallScene extends ApologyScene`, each 1100×620. `RoomWallScene` holds the shared parts: the endless wall and floor, the skirting, the rug edge, and `this.mood` (from `args`) so each wall draws its mood's version.
- **`Room` (`js/core/Room.js`)** builds the 3D box: four `.room-wall` faces in a `.room-turn` that rotates by 90° steps; it handles the ↺ ↻ buttons, keys, drag/swipe, the compass, and only marks the facing wall `.show` (so looping motion runs on that wall only, like panels).
- **Calendar viewer:** a new small class `CalendarView` (`js/core/CalendarView.js`), opened from `g.svg-calendar` on the desk wall. It builds the month grid in HTML (real buttons and text, easy to letter) and reads the special dates from the config. The wall drawing gets a `Scene.calendar` option for today's day/month.
- **Computer:** the desk wall uses `monitor`/`typing`; a new `Scene.keyboard()` helper if no existing shape fits.
- **Clock:** `Scene.clock(..., { live: true })` draws hands as `g.clock-h`, `g.clock-m`, `g.clock-s` (rotated round the clock's centre with `anim(..., { origin })`-style wrappers, not on elements with their own `transform`); `Room` sets their `rotate` from the time every second while the desk wall faces you.
- **Computer:** a new class `Desktop` (`js/core/Desktop.js`) builds the desktop in HTML (icons and windows are real buttons, easy to read on phones): `open(folderId)`, `close()`, a simple window per folder. The folders and their files are data in the room config (`room.computer.folders`), so they're easy to change. Clicking `g.svg-monitor` on the desk wall opens it with a zoom; styles in `css/desktop.css`.
- **Settings:** `Desktop` reads and writes `localStorage` (`room-mood`: `auto` | `1` | `2` | `3`; `desk-wallpaper`; `clock-24h`) and calls `Room.setMood(n)`, which redraws the walls with the new mood (the wall scenes take `mood` from `args`).
- **Gym door:** `g.svg-door[data-door="gym"]` on the door wall; the open state draws the peek (`GymPeek` part of `DoorWallScene`); `Room` toggles `.open`.
- **Posters:** `Scene.poster(x, y, { kind: 'dota' | 'mh', rotate })` draws them.
- **Cat:** `Scene.cat()` helper (all walls can use it), CSS in `css/animations.css` (`tail`, `breathe`, `purr`); click wiring in `Room` (`g.svg-cat`). New sounds `meow`, `purr` in `Sound.js` (listed in `comic-style.md`).
- **Mood:** `Room` reads the saved progress (`localStorage` key `room-mood` ✱), sets `mood-N` on the room and passes `mood` to the wall scenes. `ComicBook` saves progress when the ending is reached and when the surprise is opened. `room.mood` in the config becomes the starting mood.
- **Config** in `js/story/apology.js`:
  ```js
  room: {
    label, hint, books,              // as now
    walls: [DeskWallScene, ShelfWallScene, WindowWallScene, DoorWallScene],
    start: 0,                        // the wall you face first
    pet: { name: 'Mochi' },          // ✱ placeholder
    calendar: { dates: [{ month: 12, day: 24, note: 'Date with Hannah ♥' }] },
    moods: { start: 1, progress: true }
  }
  ```
- `css/room.css`: the 3D box, turn buttons, compass, calendar viewer. On phones the turn buttons sit at the bottom corners, above the page buttons.
- `CLAUDE.md` and `comic-style.md` get the new helpers, sounds and the room's mood rule. Apology changes stay out of `story.md` / `script.md`.

## Build order

1. Split the room into four walls (desk wall = today's drawing), with turning and the compass.
2. Move and enlarge the shelf on its own wall; draw the window and door walls.
3. The calendar on the wall + `CalendarView` (current date, Dec 24, countdown).
4. The computer on the desk and the live clock.
5. The posters, the gym door and its peek.
6. The desktop: zoom from the monitor, folders, windows; then Settings and `Room.setMood`.
7. The cat (helper, poses, click, sounds).
8. The three moods: window views and room details per mood, and the progress that sets them.

## Checks

- Screenshots of each wall at 1280×760 and 1091×540, and at phone width (390px iframe), in each mood (`localStorage` set before the shot ✱, or a `#room?mood=2` test hook).
- The calendar opened, with today marked and Dec 24 circled; a check with a faked date after Dec 24.
- Turning by button and key (log the facing wall with `--dump-dom`, as headless shots don't show motion).
- No console errors.

## Open questions for the user

1. **Rotate:** turning round to see four walls (planned), or something else (spinning the room picture, a tilted 3D model you can drag)?
2. **The cat:** name, colour/breed? Should it be Gab's, or a cat they share in the story?
3. ~~What changes the mood~~ Decided: her progress through the book (Auto), or set by hand in the computer's Settings.
4. **Mood 3 window:** sunny day or starry night with fairy lights?
5. **The note on Dec 24:** "Date with Hannah ♥" or your own words?
6. **Paper mess:** with the computer, remove the crumpled paper on the floor, or keep it?
7. **Gym:** just a peek through the open door (planned), or a real room you can walk into?
8. **Computer folders:** keep my folders (Our Story, Photos, Drafts, Music, Games, Recycle Bin, Settings), or change them? What should the drafts say: my wording, or yours?
9. **Clock:** should the window's sky also follow the real time (dark at night, light by day)?

## Fourth round (from the user)

> Keep Mochi and the gym peek. The window follows the mood and the real time. The thoughts, Dec 24 note, music, photo captions and drafts depend on the mood: when the mood is happy, change what he thinks.

- **Day and night** (6 pm – 6 am by the real clock), a version of each mood's window: 1 a grey rainy day / a rainy night; 2 dawn / a clear night with a full moon; 3 a sunny day / a starry night with **fairy lights** on the curtain rod. Lamps are lit at night. The room checks every minute and redraws at nightfall and daybreak.
- **Words by mood** (✱ all drafts by Claude, to be replaced with Gab's own):
  - Gab's thought: "I'm sorry, Hannah…" → "Maybe she can forgive me…" → "She read it all! ♥ Thank you, Hannah".
  - Dec 24: "Date with Hannah ♥ (if she still wants to)" → "… I hope…" → "… Can't wait!".
  - Photo captions wistful → as they were → happy (♥); music "3 AM rain" → "After the rain" → "Sunny day", with notes to match; the sent draft ends "(This is the one I sent.)" → "(Sent. She read it.)" → "(Sent. She read it, and she smiled ♥)"; mood 3 adds **thank_you.txt**; the Games message turns into "Maybe later… I want to talk to her first ♥".
- Settings' names follow: Rainy / After the rain / Full colour.

## Fifth round (from the user)

> Name the cat Molly and add a new orange cat named Max.

- **Molly** (grey and white, was "Mochi"): asleep on the bed (mood 1), on the windowsill (2), on Gab's desk (3).
- **Max** (orange tabby, amber eyes): asleep in the cat bed by the door (1), curled on the beanbag (2), sitting on the bed (3). Clicking him wakes him like Molly ("mrrp ♥").
- The cat bed's label reads "MOLLY & MAX". Config: `room.pets: [{ name, coat }]`, coats in `RoomWallScene.COATS`.

## Sixth round (from the user)

> Add a setting where I can adjust my mood, and set the current mood to happy.

- Settings → **My mood** (first section): Same as the room / 😢 Sad / 🙂 Hopeful / 😊 Happy. It sets Gab's own mood apart from the room background: his face and motion, his thought and its heart, his screen, and the wording everywhere (calendar note, photo captions, music, drafts, games message). Saved in `localStorage` (`gab-mood`).
- **Starts on Happy** (`room.feeling: '3'`): Gab smiles and thinks "She read it all! ♥ Thank you, Hannah" even while the room is still grey and rainy, until the setting changes. A long thought wraps onto two lines.

## Seventh round (from the user)

> Make Happily Ever After? readable.

- The shelf's *Happily Ever After?* is no longer blurred or locked: it glows like the apology book, and its viewer has **"Open this book →"**. It opens the story comic (cover → Parts 1–6, pages 1–24), swapped in after the room; its ending has "Read from the start" and "Back to the room". From the room, either book can be opened, as often as she likes.
- Reading the story doesn't change the room's mood (only the apology book's ending and surprise do).

## Status

- [x] Built (2026-12-05) with the defaults: four walls you turn between, cat "Mochi" (placeholder), Dec 24 "Date with Hannah ♥", mood 3 = sunny day, mood set by her progress (Auto) or by hand in Settings, gym = a peek through the open door, the window's sky follows the mood (not the clock), paper mess kept only as old drafts in mood 1.
- Checked: each wall at 1280×760 and 1091×540, moods 1–3, a mid-turn frame (a real 3D corner), the calendar (December 2026, today marked, Dec 24 circled, "19 days to go"), the desktop (Settings, Photos, Drafts), picking Dawn in Settings redraws the room, the gym door open, phone width (390px), opening the book still lands on the cover. No console errors.
- [ ] Watch the turn, the cat and the zooms in a real browser (headless shots can't show motion), and listen to the new sounds.
