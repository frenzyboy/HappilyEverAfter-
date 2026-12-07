# Gab's room: the map (plan)

Follows `room-renovation-plan.md`. This round, from the user:

> A new button, map, same as the cat room. When the button is clicked the map shows. That's all for now: the map is full of houses, but not clickable for now.

**Built** (all the ✱ choices below went in as written). Lines marked ✱ are my wording or my reading of the request. Change or drop them.

## What she sees

### 1. The map button

- A **round button with a folded-map icon** 🗺, under the kitchen door button on the right of the room (same size, colours, border and hop on hover as the door button).
- Tooltip / label: "Open the map" ✱.
- It shows on every wall, like the door button (it doesn't belong to one wall).

### 2. The map

Clicking the button **zooms the map out of the button**, exactly like the kitchen door: a dark backdrop, a card in the middle, ✕ Close, Esc or a click on the backdrop closes it.

- A **neighbourhood seen from above**, drawn like the rest of the comic (thick black outlines, flat colours, hand-drawn feel), not a real street map.
- **Full of houses**: rows of small houses with coloured roofs along a grid of streets ✱, a few trees, a small park or basketball court ✱, a road through the middle.
- **Gab's house** has a little pin or a heart and the label "Gab's house" ✱, so she knows where she is. No other labels for now.
- A line under the map ✱: "Our neighbourhood. More to see soon…" (placeholder; you can give the wording).
- **Follows the room**: mood colours (grey → warming → full colour) and night (dark streets, lit windows), like the feeding scene. ✱
- **Nothing on the map is clickable yet.** Houses are drawn so they can become buttons later (each one its own group with an id) without redrawing.

### 3. Small motion ✱

Only gentle loops, so the map feels alive but stays quiet: clouds drifting over, a tree sway, Gab's pin bobbing. One-shot: the houses pop in row by row when the map opens. Easy to drop.

## How it's built (follows the CatFeeder pattern)

| Piece | File | Notes |
|---|---|---|
| `MapView extends RoomOverlay` | `comic/js/core/MapView.js` (new) | `render()` → `.room-overlay.map-view` with `.map-card`, `.map-art`, `.map-line`, ✕ Close. `bind(root, { sound })`, `open(from, { mood, night })` draws the scene and calls `reveal(from, card)`. Like `CatFeeder`, minus the feed buttons. |
| `MapScene extends Scene` | `comic/js/scenes/apology/room/map.js` (new) | `static size = [900, 560]` ✱, `static alt`. Draws streets, then houses from a seeded list (fixed positions, so the map is the same every time), trees, park, Gab's house + pin. Helper `#house(x, y, roof)` per house, each `<g class="map-house" data-house="N">` for clicking later. Colours by mood classes/variables, never hard-coded character colours. |
| Button | `comic/js/core/Room.js` | `this.map = new MapView()`; in the markup, after `.room-feed-btn`: `<button class="room-map-btn" data-map …>${Room.MAP_ICON}</button>`; add `this.map.render()`, `bind`, click → `this.map.open(btn, { mood, night })`; add `this.map.isOpen` to `overlayOpen`. `static MAP_ICON` = a small folded-map SVG. |
| Styles | `comic/css/room.css` | `.room-map-btn` beside `.room-feed-btn` (`top: calc(50% + 110px)`), shared look. `.map-view` / `.map-card` like `.feeder` / `.feed-card` (width fits the screen at 900:560). Animations for clouds/pin/houses in the same file, inside the existing reduced-motion rules. |
| Load order | `comic/index.html` | `MapView.js` after `CatFeeder.js` (after `RoomOverlay`, before `Room`); `room/map.js` after `room/feeding.js`. |
| Sound ✱ | `Sound.js` | A soft paper "rustle" when the map opens, if easy; otherwise none. |

### Phones

- The button stacks under the door button. On phones the radio's round `.radio-btn` sits at the bottom right (`bottom: 176px`): check the three buttons don't overlap on short screens, and move the map button up (or the radio button down) if they do.
- The map card scales to the screen width; houses stay small but the map doesn't scroll ✱ (it can get pan/zoom later, when houses become clickable).

### 4. Hannah's house (added)

From the user: "Make one house for Hannah, far from Gab's house… the design is based on what she likes. Hannah likes singing."

- In the top-right block, across the main road from Gab's ✱ (the far corner that has room for a label).
- Pink walls, a purple roof with a round window like a vinyl record, an arched door, windows with a ♪ and flower boxes ✱.
- Music notes (♪ ♫ ♬) rising from the chimney, one after another; a microphone on its stand in the yard ✱.
- Label "HANNAH'S HOUSE ♪". Follows the mood and night like the rest. Not clickable yet.

### 5. Zoom and click (added)

From the user: "Make the map zoomable and clickable."

- **Zoom:** mouse wheel (round the pointer), pinch on phones, + − ⟲ buttons top right of the map, or the + − 0 keys. 1× to 5×. Drag (or the arrow keys) to move round once zoomed in.
- **Click a house:** the map glides in on it, the house glows yellow, and the line under the map says whose it is ✱:
  - Gab's house: "Where I sit and write to you."
  - Hannah's house: "Where the singing comes from." (a little chime)
  - Any other house: "A neighbour's house. Nothing here yet…"
- The hint line before a pick: "Scroll or pinch to zoom, drag to move, tap a house." ✱

## Not in this round

- Houses opening something bigger (a memory, a photo, a scene).
- A real map, live location.
- No changes to `story.md` / `script.md` (room changes are apology book only).

## Checking

- Headless Edge shots of the room with the button (`index.html?wall=0`) and with the map open (inject a click on `[data-map]`), in moods 1/2/3 and `&hour=21` for night, desktop and the 390px phone iframe.
- Esc, ✕ and backdrop close it; the room's ‹ › keys don't turn the room while the map is open.
- Update `CLAUDE.md` (room section) and `comic-style.md` if the map sets a new convention; then commit and republish.
