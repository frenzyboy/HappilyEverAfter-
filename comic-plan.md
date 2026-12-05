# Plan: turning the script into the comic

The script ([script.md](script.md)) has 25 pages and about 110 panels. The comic has 5 parts and 18 panels right now, so this is a full rebuild. Most panels will be drawn new. Four existing scenes can be reused as starting points:

- the incoming call;
- the long phone call;
- asking for her Instagram;
- the song covers.

## 1. Add pages to the structure

The comic currently goes part → panels. It will become **part → pages → panels**, and each page gets a layout:

- **Title page:** one big panel with the part's subtitle (pages 1, 6, 11, 16, 21).
- **Grid:** the normal layout. Panels can be marked wide, small or large.
- **Montage:** rows of small panels that repeat, with the final row shrinking like a tunnel (page 3, the routine).
- **Strip:** narrow panels side by side (page 9's strangers joining and leaving).
- **Loose:** tilted, overlapping panels, for Hannah's arrival and later.

A new `Page.js` class handles the layout. Panels get `size` and `tilt` settings.

## 2. Lettering

The script has captions, dialogue, thoughts, chat lines, on-screen text and sound effects in every panel. Captions become yellow comic **caption boxes drawn inside the panel**, so a panel can have several, instead of the one line above it now. New helpers:

- chat lines;
- on-screen text;
- crossed-out drafts;
- small, quiet lettering ("I always wished I could sing like that, too.").

## 3. New drawings

- **The clock:** frozen at the same hour in Parts 1–2, hands blurring once they talk, times racing past midnight in Parts 4–5.
- **Rooms and screens:** the building at night with one lit window, the room seen from above, the wall calendar, the "1/8 players" counter, the VICTORY screen, the call timer.
- **Hannah's voice:** golden music ribbons that wrap around Gab.
- **Inset styles:** sketchy "storybook" panels for Hannah's stories, and a faded-edge flashback of young Gab singing into a hairbrush.

## 4. Colour

Colour is set per page and per panel instead of per part:

- Part 3 starts grey and warms as Page 13 goes on.
- Page 15 goes grey again, with a gold glow on the monitor.
- By Page 25 the room is fully gold.
- A new gold/pink "her warmth" colour appears whenever she talks.

## 5. File layout

So the code stays readable:

- scenes move to one file per page: `js/scenes/part1/page02.js` and so on;
- story data moves to one file per part: `js/story/part1.js` and so on.

Part titles become the script's: *The Loop, Searching, The Girl Who Joined, Her Voice, The Calls*. Each part's full prose from story.md stays in its "Read in full" section. CLAUDE.md gets updated so future parts get a script page as well.

## 6. Build it in steps

One part at a time: Part 1 first, then 2, 3, 4 and 5. After each part:

1. check it on desktop and phone sizes;
2. republish the link for review.

With about 110 animated panels, animations will pause on panels that are off screen so phones stay smooth.

## Decisions for you (recommendation first)

1. **Hannah's face:** the script hides it until Part 4, but the current cover shows her.
   - *Recommended:* keep her on the cover, and only hide her in Part 3, where she appears as a username and a voice.
2. **Glasses:** Page 2 mentions Gab's glasses, but his avatar has none.
   - *Recommended:* add glasses to his avatar everywhere.
   - Or drop that one detail.
3. **New details:** the script adds things that aren't in story.md, like Mark the nurse, the hairbrush flashback, the 4-hour call and the final question.
   - *Recommended:* the comic follows the script, and story.md stays the prose version.
   - Or add those details to story.md too.
