# Apology book: plan

A small book, separate from *Happily Ever After?*, where Gab says sorry to Hannah.
It uses the same comic, look and characters, but it's short and quiet: a few pages, no jokes.

## Status

- [x] The story's pages are hidden, not deleted. `SHOW_APOLOGY = true` in `comic/js/story/apology.js` swaps in this book. Set it to `false` to bring the story back.
- [x] New cover: a dusk-blue book, Gab with his head down holding out a heart with a plaster on it, and a sticky note.
- [x] Title: **Chapter Zero: I'm Sorry** (chosen by the user).
- [x] Questions answered; pages written and built (5 pages + ending).
- [ ] You read it through and change any line that doesn't sound like you.
- [ ] Republish (only when you say so).

## Title options

Chosen: **Chapter Zero: I'm Sorry**, subtitle *A book that only says sorry*. It comes before every other chapter of the story.
Other options considered:

| Title | Feel |
|---|---|
| **The Page I Got Wrong** | Owns the mistake, ties into the comic |
| **Before Ever After** | Hopeful: fixing things before the happy ending |
| **Sorry, Hannah** | Plain and direct |
| **Chapter Zero: I'm Sorry** | Comes before everything else in the book |
| **One Page to Say Sorry** | Small and humble, asks for very little |
| **Still Writing Us** | Says you're not giving up |

Each can take a subtitle: *A book that only says sorry*, *From Gab, to Hannah*, *I'm not done learning*.

## What happened (from the user)

> I said something that really hurt her. I made her sad with what I said.

Draft line for page 2 (Gab's caption): *"I said something that really hurt you. My words made you sad, and that's on me."*
("and that's on me" is added: drop it if it doesn't sound like you.)

## Your answers (from the user)

- How she felt: **hurt**.
- What I'll do: *"I want to grow and improve myself so I can do better, and make her believe that I believe in her all the time. I'm sorry for showing my negative side."*
- What I hope: *"I hope she feels better, and I deserve it if she doesn't talk to me anymore."*

## Second round (from the user)

> Make page 4 about how I regretted what I did. And she doesn't talk to me anymore, I deserve that, but still I try and try just to make us good again. Add more pages.

## Final script (built, 8 pages)

| Page | Picture | Words |
|---|---|---|
| 1 | Gab alone, grey, head down | Title: CHAPTER 0 / I'M SORRY. Gab: "I'm sorry." |
| 2 | Jagged balloon, words scribbled out, CRACK · Hannah's face falls · the balloon in pieces | "I said something that really hurt you." / "My words made you sad, and that's on me." ✱ |
| 3 | Hannah alone, rain · dark cloud over Gab | "You were hurt, and it was because of me." / "I'm sorry I let my negative side out on you." / "You didn't deserve that." ✱ |
| 4 **new** | 3 a.m., awake in bed, thinking "Why did I say that?" ✱ · his words drifting out of reach | "I regret what I did." / "I wish I could take those words back." ✱ |
| 5 (grey, sad) | Gab beside a wilting plant; one tiny new leaf comes up · alone, he holds a photo of Hannah (the only colour) and whispers | "I want to grow and improve myself, so I can do better." / (whisper) "I believe in you. All the time." / "I should have told you this, instead of what I said." ✱ |
| 6 (grey) | Their chat: Gab "I'm sorry." / Hannah "I can't promise I'll talk to you tomorrow." · Gab with his quiet phone | "You said you can't promise you'll talk to me tomorrow." / "And I know I deserve that." / "Though I'd be sad if you really meant it." |
| 7 **new** | Crumpled drawings piling up, "again…" · Gab holds up this book, finished | "But I still try, and try…" / "…just to make us better." |
| 8 (warmer) | The mended heart on her doorstep · the dark cloud over Gab fades, gold sparks arrive · Gab holds the heart; little gold balloons from her pop up one by one | "I hope you feel better." / "These past 3 weeks, you made me better." / "You made me feel that you believe in me, and slowly I forgot the negative thoughts I used to have." / "I appreciate every effort you have given me." |
| 9 (warmer) | A calendar with the planned date circled · Gab thinking of her, "?!" · Gab holds out the heart; small hearts lead away, one step at a time | "I still hope the date we planned can still happen." ✱ / "Every day I'm curious about you, and every day you surprise me." / "So I'm asking you for a chance to show you how I really feel." / "I don't want to rush. I want to know you more." |
| 10 (warmer) | Gab writing page after page · the open book *Happily Ever After?* full of their little moments · Gab and Hannah side by side, a road with a few rocks leading to a sunrise | "You're the reason I'm so motivated right now." / "I'm writing our story so I can remember how beautiful our moments are." / "I don't want to forget them." / "I really want to see a good ending to our story, and how exciting our future could be." / "Even when life gives us challenges, I want to face them with you." |
| 11 (one big panel) | An open book glowing softly, pages still turning: "Gab & Hannah" on the left, "Chapter ∞ … to be continued" on the right; Gab and Hannah smiling either side | "I want us to have a never-ending chapter." |
| Ending | | "I'm sorry, Hannah." |

✱ = added by Claude, not the user's words; drop any that don't sound right.
(Earlier: page 8's old line ("if you don't want to talk to me anymore, I understand") moved into page 6 in the user's own words, so page 8 now ends on a gentle open door.

## Tone rules

- Say "I'm sorry for…", never "I'm sorry if…" or "sorry, but…".
- No excuses and no explaining why it wasn't that bad.
- Keep it about her, not about how bad Gab feels.
- Short. One idea per page.
- Colour arc: start grey (mood 1), end slightly warm (mood 2), never full colour: that's hers to decide.

## How it's built

- Data: `comic/js/story/apology.js` (`APOLOGY`, same shape as `STORY`). Pages go in `APOLOGY.parts` as one part.
- Cover art: `comic/js/scenes/apology/cover.js` (`ApologyCoverScene`). Page scenes: `comic/js/scenes/apology/pageNN.js`.
- Cover theme: `.cover-apology` in `comic/css/cover.css`.
- The story files (`story.md`, `script.md`, Parts 1–6) are untouched.
- Publishing: not yet. The artifact is private; it is not shared until you say so.

## Third round (from the user)

> Instead of "Whenever you're ready, I'll be here": I still believe the date we planned will still happen, and ask you to give me a chance to become your partner. I don't want to rush, I want to know you more. Every day I'm curious about you and every day it feels like a surprise. You made me better in these past 3 weeks. You make me feel that you believe in me, and slowly I forgot that I used to think negatively. I appreciate every effort you give me.

✱ "I still **believe** the date… will still happen" became "I still **hope** the date we planned can still happen": "believe" can sound like she has no choice. Switch back if you want.

## Fourth round (from the user)

> Change "give me a chance to become your partner" to: give me a chance to show you how I really feel. You're the reason I'm so motivated right now, and I'm writing our own story so I can remember how beautiful our moments are. I don't want to forget this. I really want to see a good ending in our story, how exciting our future could be; even when we face challenges in life, I want to face them with you.

Built as page 9's new ask + a new page 10.

## Fifth round (from the user)

> Add a new page saying I want to have a no-ending chapter.

Read as "never-ending chapter". Built as page 11.

## Sixth round: chapters, more feeling, more hope (from the user)

> Refactor the story, adding more feeling and more chapters, and hoping.

The book is now six chapters (16 pages). Each chapter opens on its own title page with one line of feeling.

| Chapter | Pages | Title-page line ✱ | Inside |
|---|---|---|---|
| 0 · I'm Sorry | 1 | | Gab alone: "I'm sorry." |
| 1 · What I Said | 2–4 | "It only took a few words." | what I said; how it hurt you; my negative side |
| 2 · Regret | 5–7 | "I keep replaying that moment." | awake at 3 a.m.; wishing it back; growing, and "I believe in you" |
| 3 · Silence | 8–9 | "The quiet is the hardest part." | "I can't promise tomorrow"; I deserve that; **new panel: "I miss talking to you."** ✱ (her old messages drifting up, fading) |
| 4 · Still Trying | 10–12 | "So I picked up my pencil." | crumpled pages → the finished book; what you gave me in 3 weeks |
| 5 · Hope | 13–16 | "And I still hope for us." | the date, a chance, no rush; our story; the road with you; a never-ending chapter |
| Ending | | | **"I'm sorry, Hannah." / "To be continued… together?"** ✱ |

✱ = Claude's words, added for feeling and hope: drop any that don't sound like you.
The ending now closes on hope with a question, so it stays her choice (it echoes *Happily Ever After?*).
The whole letter opens from "Read it as a letter" under the last page, headed "From Gab, to Hannah".

## Seventh round: the surprise (from the user)

> Make a surprise on top of "I'm sorry, Hannah. / To be continued… together?". Add a note "This is for you", and an animation of lily flowers saying "I'm sorry, please accept this".

On the ending page, above the last words: a wiggling gift button, **"🎁 A surprise for you"**. Clicking it opens:
- a yellow sticky note: **"This is for you"**
- a bouquet of white lilies in pink paper with a red ribbon: the stems grow, leaves unfold, then the four lilies bloom one by one and sway, with sparkles
- **"I'm sorry. Please accept this."**

Built as `story.ending.surprise` (any book can have one): `LiliesScene` in `scenes/apology/pages.js`, the gift styles in `css/comic.css`, and a new `stem` animation (a line drawing itself) in `css/animations.css`.

## Eighth round (from the user)

> Under "I'm sorry. Please accept this." add a note: I really want to give you a real one personally, hoping that chapter becomes reality.

Added as a handwritten wish, the last thing to appear after the gift opens:
*"I really want to give you a real one, in person."* / *"I hope our chapter becomes reality."*
("that chapter" became "our chapter", meaning the never-ending chapter from page 16; change it back if you meant something else.)
