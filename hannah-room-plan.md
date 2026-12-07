# Hannah's room (plan)

Follows `map-plan.md`. From the user:

> Make a plan for what Hannah's room looks like.

**Built.** Round 1 with the defaults: the room is empty (A), Gab's lilies on her desk after the surprise, no song yet. Round 2, from the user ("make the room [like] Gab's, that can be rotated too"): **four walls you turn between**, like Gab's room:

| Wall | What's on it |
|---|---|
| **Stage** (front, where you start) | The rug, mic and ring light, a speaker each side (lyrics scrolling on one), fairy lights, "Sing your heart out ♪", headphones, song books, the framed record, an ON AIR light ✱ |
| **Desk** (left) | The desk with the mirror, lamp, lyrics notebook and Gab's lilies; a shelf of CDs and song books with a little trophy ✱; framed sheet music; a plant |
| **Door** (behind) | Her door with a "♪ Hannah ♪" plaque; a wardrobe with a hat box ✱; her scarf on a hook ✱; a corkboard of concert tickets ✱; a beanbag ✱ |
| **Window** (right) | The window with the weather; her bed with the bunny; a nightstand with a lamp, her phone and an alarm clock; a rug |

Round 3, from the user ("make her room full screen too, just like Gab's; like a new page, but in Hannah's house"): her room fills the screen like Gab's room. "‹ Back to the map" sits top left, the compass on top, ‹ › at the sides, the wall's name at the bottom; on phones each wall shows its middle part.

Round 4, from the user ("add Hannah in her house, her current status is sick"): Hannah is in bed on the Window wall, sick: eyes shut, fevered cheeks, a cold towel on her forehead, a thermometer, the blanket pulled up, an "achoo!" now and then; medicine, a glass of water, tissues and a "Get well soon ♥" card ✱ on the nightstand, used tissues on the floor. The room now opens facing her. Her status is one setting (`HannahRoom.STATUS`) so it can change when she's better.

Round 5, from the user ("adjust her house in mobile view too"): on phones each wall shows a closer view of its main things (the bed wall: Hannah, her bed and the nightstand, now beside the bed; the stage: mic, ring light and sign; the desk: shelf and desk; the door: door, scarf, corkboard, beanbag), Hannah is drawn a bit bigger, and the line at the bottom wraps.

Round 6, from the user ("improve the stage, make it more similar to the view on the PC"): the stage pieces are gathered closer (the speakers right beside the rug, the record, sign and ON AIR above), so a phone shows the whole stage the way a computer does; plants and the song books fill the computer's wider sides.

Round 7, from the user ("new images for Hannah's house: next to the trophy add a camera that's clickable; when it zooms, show them in the camera"): her camera stands on the CD shelf beside the trophy. Click it: a big camera zooms up with her photos on its screen (the four from `comic/images/image for hannah rooms/`); ‹ ›, the arrow keys, a swipe or the shutter button go through them, with a flash and a click.

The other clickable things are still to come.

What we know she likes: **singing**. Everything else below is my guess and is marked ✱. Change or drop it. The questions at the end decide the rest.

## How she gets there

1. On the map, click **Hannah's house**. The map flies in on it, as it does now.
2. A new button appears in the line under the map: **"Visit her room ♪"** ✱. Gab's house could get "Back to my room" later.
3. Her room opens over the map like the kitchen door opens over Gab's room: it zooms out of her house. ✕, Esc or a click outside goes back to the map.

## What it looks like

**One wide wall** ✱ (1100×620, the same size as one of Gab's walls), not four you turn between. It's smaller to build, and it can become four walls later if she likes it.

| Where | What | Singing touch |
|---|---|---|
| **Middle: her little stage** | A round rug as a stage, a **microphone on a stand**, a ring light, fairy lights along the wall above it | The heart of the room |
| **Left: the music corner** | A **karaoke speaker** with a small screen, a pair of **pink headphones** on a hook, a stack of song books | Lyrics scroll on the screen ✱ |
| **Wall above** | A framed **vinyl record** (like the window on her house), music-note decals, a hand-lettered sign **"Sing your heart out ♪"** ✱ | |
| **Right: bed and window** | A bed with pastel pink and lilac covers, a plushie or two ✱, a window with the real Quezon City weather and day/night (as in Gab's room) | |
| **Desk by the window** | A lamp, a notebook of song lyrics, a mirror with photo strips ✱ | |
| **Gab's lilies** ✱ | The vase of white lilies from the surprise, on her desk, **only once she has opened the surprise** (`Room.progress` 2) | Ties her room to the apology book |

**Colours:** her colours from the map house: pink walls, purple trim, warm yellow lights. They follow the room's mood like everything else: grey in mood 1, warming in 2, full colour in 3. At night the fairy lights and the ring light glow.

**Motion (gentle loops):** notes drifting up from the speaker, fairy lights twinkling, the curtain moving a little.

## Is Hannah in it?

Pick one (question 2 below):

- **A. The room is empty** ✱ (my pick): it's her room, waiting for her. Gab is visiting the map, not her home, so she isn't shown.
- **B. She's there, singing** into the mic, eyes closed, notes rising (her comic avatar, Adventurer `long09`).

## Things to click (a later round, listed here so the drawing leaves room for them)

- **Microphone:** notes burst out and a short sung melody plays (made with Web Audio, like the other sounds).
- **Karaoke speaker:** plays the songs on the radio (reusing `Radio`) and shows a scrolling title.
- **Headphones:** a little "♪ her favourite song" card ✱ (needs the song from you).
- **Lilies:** zoom in, with Gab's message from the surprise.
- **Window:** opens, like Gab's window.

## How it's built

| Piece | File |
|---|---|
| `HannahRoomScene extends RoomWallScene` (the wall) | `comic/js/scenes/apology/room/hannah.js` |
| `HannahRoom extends RoomOverlay` (opens over the map, zoom out of her house) | `comic/js/core/HannahRoom.js` |
| "Visit her room" button, shown when Hannah's house is picked | `MapView.js` |
| Styles (overlay, her palette, motion) | `css/room.css` |
| Load order | after `MapView.js` / `room/map.js` in `index.html` |

Apology book only: no changes to `story.md` or `script.md`.

## Questions for you

1. **What else does she like?** Favourite colour, hobbies, a favourite singer or kind of music, an instrument (guitar? keyboard?), pets, plushies, a favourite snack or flower. Each one can become something in the room.
2. **Is she in the room** (B) or not (A)?
3. **One wall now, or four walls** you turn between like Gab's room?
4. **A real song?** Is there a song she loves (or one you sing together) for the headphones or the karaoke screen?
5. **The lilies on her desk** after the surprise: yes or no?
