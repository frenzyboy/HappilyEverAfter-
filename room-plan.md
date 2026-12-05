# Front page: Gab's room (plan)

The comic now opens in a room instead of straight on the book cover.

## What she sees

1. **The room (new first page).** It's night, and the room is messy and lived-in. Gab sits at his desk under a warm lamp, writing the story, and a thought bubble shows him thinking about Hannah.
   The mess: crumpled drafts on the floor and around an overflowing bin, loose pages, a hoodie over the chair, a mug, sticky notes on the wall, stacked books.
2. **A bookshelf** beside the desk, with a label plate: **"Love story: in progress"**.
   - The blue book **"Chapter Zero: I'm Sorry"** glows softly and wiggles now and then. It's the one to pick.
   - Other spines fill the shelf. **"Happily Ever After?"** (the first story) is there too, marked *still writing…*; it can't be opened yet.
3. **Picking the book:** clicking the glowing spine zooms the book up from the shelf to fill the screen, then lands on the existing **book cover** (sticky note, "Open the book"). From there it reads as before.
4. **The ending ("To be continued… together?")** gets two buttons:
   - **Read from the start**: back to the book cover, closed again.
   - **Back to the room**: back to Gab's room.

The ← / → keys and swiping still work everywhere (from the room, → goes to the cover), so nobody gets stuck.

## How it's built

- `js/core/Room.js`, class `Room` (like `BookCover`): renders the room slide, meaning the art plus an HTML bookshelf whose books are real buttons, and runs the zoom.
- `js/scenes/apology/room.js`, class `RoomScene`: the room drawing (SVG, mood 2, with the desk lamp's `softGlow`).
- `css/room.css`: room layout, shelf, spines, label, zoom, and the ending buttons. On phones the shelf goes under the room.
- `APOLOGY.room` in `js/story/apology.js`: `{ label, art, alt, hint, books: [{ title, color, open?, note? }] }`. `ComicBook` adds the room slide first when a book has `room`.
- `Reader.goTo(id)` moves to a slide by id; the cover opens to the first page by id, not by number.
- `BookCover.close()` shuts the book again for "Read from the start".
- `ending.actions: true` shows the two ending buttons.
- Reduced motion: no zoom or wiggle, the book jumps straight to the cover.

## Checks

- Screenshots: the room at 1280×760 and at a short 1091×540; after clicking the book (the cover); the ending with its buttons.
- Phone width (390px iframe): the shelf stacks under the room.
- No console errors.

## Status

- [x] Built: room, shelf, zoom to cover, ending buttons. Checked: the room at 1280×760 and 1091×540, phone width (shelf stacks under the room), and the ending buttons. Clicking the book moves to the cover (confirmed by the reader's scroll position; headless shots don't capture the scroll inside a frame).
- [ ] Watch the zoom in a real browser (the screenshots can't show it in motion).

## Second round (from the user)

> Remove the nav bar in the room; the only way on is choosing a book. Add the Happily Ever After? book: clicking a book zooms it, and you can click left/right to change books, but Happily Ever After? can't be read: the story is blurred so it can't be read with eyes. Make the boy sad too, improve the room, and have him thinking of Hannah, saying "I'm sorry".

- The room is **locked** (`data-lock` on the slide): no nav bar or progress bar, and no keys, wheel or swipe. The only way on is opening a book. `Reader.goTo` still works, so "Back to the room" and "Read from the start" do too; ← from the cover still returns to the room.
- **Book viewer:** clicking a book on the shelf zooms its cover up into a viewer. ‹ › (or ← →) flip between the books, and Esc or "✕ Back to the shelf" closes it.
  - *Chapter Zero: I'm Sorry*: its real cover, plus **"Open this book →"**, which goes to the book cover.
  - *Happily Ever After?*: its original cover, **blurred**, with a sticky note: *"This story is still a blur. It can't be read with eyes… yet."* and *"🔒 Still being written"*. It can't be opened. ✱ wording by Claude.
- **The room, sadder** (now mood 1, grey): Gab is sad and sighing; rain runs down the window; the calendar has a date circled; his phone lies quiet on the desk; the corners fall into shadow. Only the lamp and Hannah have warmth. His thought shows her face in full colour and **"I'm sorry, Hannah…"**, with the mended heart.

## Third round (from the user)

> Refactor the room: the upper and lower body are separate. Make him sad and sorry. Display the whole frame, like a real room.

- **One room, full screen.** `RoomScene` (1100×620) now fills the whole slide (`preserveAspectRatio` slice on wide screens; on tall screens it shows the middle part, from the shelf to Gab, whole). The HTML shelf is gone: the **bookshelf is drawn in the room**, with its "♥ Love story: in progress" plate, and its titled books are SVG buttons (`g.svg-book[data-book]`, click/Enter/Space) that open the same viewer. The readable one glows and wiggles.
- **Gab is whole:** he sits on his chair at the desk. His head and shoulders are over the desk, his forearms rest on it (one hand writing), and his legs and shoes are under it. He's sad and sighing, with his head tilted.
- **The room:** a wall clock at 3:00, sticky notes, a circled calendar date, the rainy window over an unmade bed, a rug, drafts all over the floor, an overflowing bin, his hoodie on the floor, a mug and his quiet phone. "Pick a book ✨" floats at the bottom.

### Fixes (from the user)

> On the phone, "Open the book" is covered by the pagination. On a computer the room is zoomed in too much, so not all of it is visible.

- **Room:** always shown whole (no more cropping on wide screens). Its wall and floor carry on past the drawing to the screen's edges (the svg overflows), and the vignette is a CSS overlay, so there is no seam at any window shape.
- **Phone cover:** the book is sized by the screen height, and the sticky note is smaller, so the book, note and "Open the book" button all sit above the page buttons.

## Fourth round: renovation

Planned in `room-renovation-plan.md` (four walls you can turn between, a cat, a clickable calendar on the real date with Dec 24 circled, mood backgrounds).
