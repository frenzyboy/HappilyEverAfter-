/* The apology book: a separate little book that says sorry (plan: apology-plan.md).
   While SHOW_APOLOGY is true, main.js shows this instead of STORY: the story's pages
   stay in their files, untouched, and come back when this is set to false.
   Six chapters, grey (mood 1) through regret and silence, warming (mood 2) into hope.
   Each chapter opens on a ChapterTitleScene; the whole letter opens under the last one. */

const SHOW_APOLOGY = true;

/** A chapter's title page: kicker, title, a picture (icon) and one line of feeling. */
const chapterTitle = (n, title, icon, line, alt) => ({
  layout: 'title', panels: [{
    scene: ChapterTitleScene, args: { kicker: `CHAPTER ${n}`, title: title.toUpperCase(), icon },
    captions: line ? [{ text: line, at: 'bottom', delay: 1.2 }] : [], alt
  }]
});

const APOLOGY = {
  title: "Chapter Zero: I'm Sorry",
  subtitle: 'A book that only says sorry',
  cover: {
    byline: 'From Gab, to Hannah',
    note: "You don't have to forgive me. I just wanted you to know I'm sorry.",   // draft wording: replace with Gab's own
    art: ApologyCoverScene,
    theme: 'apology',
    insideKicker: 'Page 1',
    firstPart: "I'm sorry."
  },
  // the front page: Gab's room; picking the glowing book opens this one (plan: room-plan.md)
  // four walls you turn between (plan: room-renovation-plan.md); ✱ placeholder wording is marked
  room: {
    label: 'Love story: in progress', hint: 'Pick a book ✨', mood: 1,
    walls: [DeskWallScene, ShelfWallScene, DoorWallScene, WindowWallScene],   // front, left, back, right
    start: 0,
    pets: [{ name: 'Molly', coat: 'grey' }, { name: 'Max', coat: 'orange' }],
    // her photos in the room (click: they zoom up): the frame on the shelf, the one pinned on the corkboard by the door;
    // the rest are in the computer's Hannah folder
    photos: {
      frame: { src: 'images/for display photo.png', caption: { 1: 'I miss this smile', 2: 'That smile ♥', 3: 'My favourite photo ♥' } },
      wall: { src: 'images/image in the wall.png' }
    },
    // Hannah's house (the map → "Visit her room ♪"): the camera on her CD shelf shows these photos on its screen
    hannah: {
      camera: [
        { src: 'images/image for hannah rooms/Screenshot_20261208-001033_1.png' },
        { src: 'images/image for hannah rooms/Screenshot_20261208-001051_1.png' },
        { src: 'images/image for hannah rooms/Screenshot_20261208-001200_1.png' },
        { src: 'images/image for hannah rooms/Screenshot_20261208-001214_2.png' }
      ]
    },
    feeling: '3',   // Gab's own mood to start with: happy (changed in the computer's Settings → My mood)
    // Text in { 1, 2, 3 } changes with the room's mood (1 grey, 2 after the rain, 3 happy); items with moods: [..] show
    // only then. ✱ all wording below is a draft by Claude, to be replaced with Gab's own.
    thoughts: { 1: "I'm sorry, Hannah…", 2: 'Maybe she can forgive me…', 3: 'She read it all! ♥ Thank you, Hannah' },
    calendar: { dates: [{ month: 12, day: 24, note: {
      1: 'Date with Hannah ♥ (if she still wants to)', 2: 'Date with Hannah ♥ I hope…', 3: "Date with Hannah ♥ Can't wait!" } },
      { month: 4, day: 9, note: {
      1: "Hannah's birthday 🎂 (I hope I can still wish her a happy one)", 2: "Hannah's birthday 🎂 Plan something special!", 3: "Hannah's birthday 🎂♥ Her day!" } }] },
    computer: {
      owner: "Gab's PC",
      folders: [
        { id: 'story', icon: '📖', name: 'Our Story', kind: 'books' },
        { id: 'photos', icon: '🖼️', name: 'Photos', kind: 'photos', items: [
          { scene: FacepalmLaughScene, mood: 2, caption: { 1: 'The night she made me laugh (I miss it)', 2: 'The night she made me laugh', 3: 'The night she made me laugh ♥' } },
          { scene: WarmGrinScene, mood: 3, caption: { 1: 'When time used to fly', 2: 'When time started flying', 3: 'Time flies again ♥' } },
          { scene: ClickAddScene, mood: 3, caption: { 1: 'Add friend (best click ever)', 2: 'Add friend', 3: 'Add friend: best click ever ♥' } },
          { scene: ShySplitScene, mood: 3, caption: { 1: 'When talking was easy', 2: 'Talking got easier', 3: 'Talking is easy again ♥' } }
        ] },
        { id: 'hannah', icon: '📷', name: 'Hannah', kind: 'photos', items: [
          { src: 'images/Screenshot_20261206-231740_1.png' },
          { src: 'images/Screenshot_20261206-231740_2.png' },
          { src: 'images/Screenshot_20261206-231800_1.png' },
          { src: 'images/Screenshot_20261206-231936_1.png' },
          { src: 'images/Screenshot_20261206-232028_1.png' },
          { src: 'images/Screenshot_20261206-232028_2.png' }
        ] },
        { id: 'drafts', icon: '📝', name: 'Drafts', kind: 'files', items: [
          { name: 'sorry_v1.txt', crossed: true, text: ['Hannah, about what I said…', "I didn't mean it. Okay, I did, but I was wrong."] },
          { name: 'sorry_v2.txt', crossed: true, text: ['Dear Hannah,', "I'm sorry. Please don't hate me.", 'You probably hate me.'] },
          { name: 'sorry_v2_final.txt', crossed: true, text: ["I'm sorry.", "That's it. That's the whole letter."] },
          { name: 'sorry_v2_final_REAL.txt', text: { 1: ["I'm sorry.", "You don't have to forgive me.", 'I just wanted you to know.', '', '(This is the one I sent.)'],
            2: ["I'm sorry.", "You don't have to forgive me.", 'I just wanted you to know.', '', '(Sent. She read it.)'],
            3: ["I'm sorry.", "You don't have to forgive me.", 'I just wanted you to know.', '', '(Sent. She read it, and she smiled ♥)'] } },
          { name: 'thank_you.txt', moods: [3], text: ['Hannah,', 'Thank you for reading every page.', "That's all I wanted. ♥"] }
        ] },
        { id: 'music', icon: '🎵', name: 'Music', kind: 'music', items: [
          // Gab's songs (comic/voice record/), played for real by Desktop
          { title: "Ako Naman Muna", src: "voice record/ako naman muna.mp3" },
          { title: "Ako'y Sa'yo, Ika'y Akin", src: "voice record/akoy sayo ikay akin.mp3" },
          { title: "Bugambilya", src: "voice record/bugambilya.mp3" },
          { title: "Co-Pilot", src: "voice record/co-pilot.mp3" },
          { title: "Heather", src: "voice record/heather.mp3" },
          { title: "Kalapastangan", src: "voice record/kalapastangan.mp3" },
          { title: "Naparabang", src: "voice record/naparabang.mp3" },
          { title: "Nothing's Gonna Change My Love for You", src: "voice record/nothing gonna change my love for you.mp3" },
          { title: "Sometimes Love Just Ain't Enough", src: "voice record/sometimes love just ai'nt enough.mp3" },
          { title: "Sopia", src: "voice record/sopia.mp3" },
          { title: "Syempre", src: "voice record/syempre.mp3" },
          { title: "The Gift", src: "voice record/the gift.mp3" },
          { title: "Thinking of You", src: "voice record/thinking of you.mp3" },
          { title: "Wala Na Bang Pag-ibig", src: "voice record/wala nabang pag ibig.mp3" }
        ] },
        { id: 'games', icon: '🎮', name: 'Games', kind: 'games',
          message: { 1: 'Not now. I have something more important to finish.', 2: 'Not now. I have something more important to finish.', 3: 'Maybe later… I want to talk to her first ♥' },
          items: [{ name: 'Dota 2', icon: '🛡️' }, { name: 'Monster Hunter', icon: '🐉' }] },
        { id: 'bin', icon: '🗑️', name: 'Recycle Bin', kind: 'bin', items: [
          { name: 'crumpled_1.txt', crossed: true, text: 'Hey.' },
          { name: 'crumpled_2.txt', crossed: true, text: "So… I've been thinking." },
          { name: 'crumpled_3.txt', crossed: true, text: "I know I messed up, but" }
        ] },
        { id: 'settings', icon: '⚙️', name: 'Settings', kind: 'settings' }
      ]
    },
    books: [
      { color: '#a3304b', h: 78, w: 24 },
      { title: 'Happily Ever After?', subtitle: 'A short comic', color: '#b83a55', h: 96, w: 38, art: CoverScene,
        open: true, book: 'story' },   // opens the story comic (STORY), swapped in by ComicBook.openBook
      { color: '#e0a400', h: 70, w: 22 },
      { title: "Chapter Zero: I'm Sorry", subtitle: 'A book that only says sorry', color: '#56649f', h: 100, w: 46,
        art: ApologyCoverScene, open: true },
      { color: '#5f9a52', h: 84, w: 26 },
      { color: '#8e99a8', h: 74, w: 20 },
      // the photo album: room.photos (the frame's, the wall's) and the computer's Hannah folder, page by page
      { title: "Hannah's Photos", album: true, folder: 'hannah', color: '#6b3a2e', h: 92, w: 44 }
    ]
  },
  ending: {
    kicker: "I'm sorry, Hannah.", line: 'To be continued… together?', actions: true,
    surprise: {
      button: 'A surprise for you', note: 'This is for you', message: "I'm sorry. Please accept this.",
      wish: ['I really want to give you a real one, in person.', 'I hope our chapter becomes reality.'],
      art: LiliesScene, alt: 'A bouquet of white lilies, wrapped in pink paper with a red ribbon, blooming one by one.'
    }
  },
  parts: [
    { number: 0, label: 'Chapter 0', title: "I'm Sorry", mood: 1, pages: [
      { layout: 'title', panels: [
        { scene: SorryTitleScene, args: { kicker: 'CHAPTER 0', title: "I'M SORRY" },
          alt: `Gab stands alone in a grey room, head down. "I'm sorry."` }
      ] }
    ] },

    { number: 1, label: 'Chapter 1', title: 'What I Said', mood: 1, pages: [
      chapterTitle(1, 'What I Said', 'words', 'It only took a few words.',
        'Chapter 1: What I Said. A jagged balloon of scribbled-out words. CRACK.'),
      { rows: [
        [
          { scene: HurtfulWordsScene, alt: 'Gab speaks: a jagged balloon, its words scribbled out in red. CRACK.' },
          { scene: HerFaceFallsScene, alt: "Hannah's face falls. A cracked heart hangs beside her." }
        ],
        [{ scene: WordsOnTheFloorScene,
           captions: ['I said something that really hurt you.', { text: "My words made you sad, and that's on me.", at: 'bottom' }],
           alt: 'Gab stands alone. The broken balloon lies in pieces on the floor.' }]
      ] },
      { rows: [[
        { scene: HerRainyRoomScene, captions: ['You were hurt, and it was because of me.'],
          alt: 'Hannah sits alone in her room, sad. Rain runs down the window.' },
        { scene: DarkCloudScene,
          captions: ["I'm sorry I let my negative side out on you.", { text: "You didn't deserve that.", at: 'bottom' }],
          alt: 'A dark storm cloud hangs over Gab, raining.' }
      ]] }
    ] },

    { number: 2, label: 'Chapter 2', title: 'Regret', mood: 1, pages: [
      chapterTitle(2, 'Regret', 'clock', 'I keep replaying that moment.',
        'Chapter 2: Regret. A clock at three in the morning, the moon outside.'),
      { rows: [[
        { scene: AwakeAtNightScene, captions: ['I regret what I did.'],
          alt: 'Three in the morning. Gab lies awake: "Why did I say that?"' },
        { scene: TakeItBackScene, captions: [{ text: 'I wish I could take those words back.', at: 'bottom', x: 6 }],
          alt: 'Gab looks up at the jagged balloon of his words as it floats out of reach.' }
      ]] },
      { rows: [[
        { scene: GrowScene, captions: ['I want to grow and improve myself, so I can do better.'],
          alt: 'Gab sits sadly beside a wilting plant. Slowly, one tiny new leaf comes up.' },
        { scene: BelieveInYouScene,
          captions: [{ text: 'I should have told you this, instead of what I said.', at: 'bottom' }],
          alt: 'Alone, Gab holds a photo of Hannah smiling, the only colour in the room, and whispers: "I believe in you. All the time."' }
      ]] }
    ] },

    { number: 3, label: 'Chapter 3', title: 'Silence', mood: 1, pages: [
      chapterTitle(3, 'Silence', 'phone', 'The quiet is the hardest part.',
        'Chapter 3: Silence. A phone open on her chat. Nothing new, just three dots that come and go.'),
      { rows: [
        [
          { scene: NoReplyScene, alt: `Their chat. Gab: "I'm sorry." Hannah: "I can't promise I'll talk to you tomorrow."` },
          { scene: WaitingForAReplyScene,
            captions: ["You said you can't promise you'll talk to me tomorrow.", { text: 'And I know I deserve that.', at: 'bottom' },
                       { text: "Though I'd be sad if you really meant it.", at: 'bottom' }],
            alt: 'Sunday. Gab holds his quiet phone.' }
        ],
        [{ scene: MissTalkingScene, captions: ['I miss talking to you.'],
           alt: 'At night Gab scrolls their old chat. Her old messages drift up, fading: "Hahaha", a song note, a heart.' }]
      ] }
    ] },

    { number: 4, label: 'Chapter 4', title: 'Still Trying', mood: 1, pages: [
      chapterTitle(4, 'Still Trying', 'pencil', 'So I picked up my pencil.',
        'Chapter 4: Still Trying. A page being written, a pencil beside it.'),
      { rows: [[
        { scene: CrumpledPagesScene, captions: ['But I still try, and try…'],
          alt: 'Gab at his desk, drawing. Crumpled pages pile up around him. Again…' },
        { scene: BookFinishedScene, mood: 2, captions: [{ text: '…just to make us better.', at: 'bottom' }],
          alt: 'Gab holds up the finished book: Chapter Zero: I’m Sorry, with the mended heart on its cover.' }
      ]] },
      { mood: 2, rows: [
        [
          { scene: HeartOnTheStepScene, captions: ['I hope you feel better.'],
            alt: "The heart with a plaster on it, left gently by Hannah's door." },
          { scene: CloudFadesScene,
            captions: ['These past 3 weeks, you made me better.',
                       { text: 'You made me feel that you believe in me, and slowly I forgot the negative thoughts I used to have.', at: 'bottom' }],
            alt: 'The dark cloud over Gab slowly fades away. Gold sparks take its place.' }
        ],
        [{ scene: EveryEffortScene, captions: ['I appreciate every effort you have given me.'],
           alt: 'Gab, smiling softly, holds the mended heart. Little gold balloons from Hannah pop up around him, one by one.' }]
      ] }
    ] },

    { number: 5, label: 'Chapter 5', title: 'Hope', mood: 2,
      readLabel: 'Read it as a letter', proseLabel: 'From Gab, to Hannah', proseTitle: "Chapter Zero: I'm Sorry",
      pages: [
        chapterTitle(5, 'Hope', 'sunrise', 'And I still hope for us.',
          'Chapter 5: Hope. The mended heart floats above a rising sun.'),
        { rows: [
          [
            { scene: CircledDateScene, captions: ['I still hope the date we planned can still happen.'],
              alt: 'A wall calendar with one date circled, a small heart on it. Gab looks at it.' },
            { scene: CuriousAboutYouScene, captions: [{ text: "Every day I'm curious about you, and every day you surprise me.", at: 'bottom', x: 6 }],
              alt: 'Gab, wide-eyed and blushing, thinks of Hannah. ?!' }
          ],
          [{ scene: AChanceScene,
             captions: ["So I'm asking you for a chance to show you how I really feel.",
                        { text: "I don't want to rush. I want to know you more.", at: 'bottom' }],
             alt: 'Gab holds out the mended heart. Small hearts lead away, one step at a time.' }]
        ] },
        { rows: [
          [
            { scene: MotivatedScene, captions: ["You're the reason I'm so motivated right now."],
              alt: 'Gab, smiling, writes page after page at his desk.' },
            { scene: OurStoryBookScene,
              captions: [{ text: "I'm writing our story so I can remember how beautiful our moments are.", at: 'bottom' },
                         { text: "I don't want to forget them.", at: 'bottom' }],
              alt: 'An open book, Happily Ever After?, filled with their little moments: her name, a song, a heart, a phone, a game.' }
          ],
          [{ scene: FutureRoadScene,
             captions: ['I really want to see a good ending to our story, and how exciting our future could be.',
                        'Even when life gives us challenges, I want to face them with you.'],
             alt: 'Gab and Hannah side by side. A road with a few rocks on it leads to a sunrise.' }]
        ] },
        { layout: 'title', panels: [
          { scene: NeverEndingChapterScene, captions: ['I want us to have a never-ending chapter.'],
            alt: 'An open book glowing gold, its pages still turning: "Gab & Hannah" on one side, "Chapter ∞ … to be continued" on the other. Gab and Hannah smile on either side of it.' }
        ] }
      ],
      fullText: [
        "I'm sorry.",
        "I said something that really hurt you. It only took a few words. My words made you sad, and that's on me.",
        "You were hurt, and it was because of me. I'm sorry I let my negative side out on you. You didn't deserve that.",
        'I regret what I did. I keep replaying that moment, and I wish I could take those words back.',
        'I want to grow and improve myself, so I can do better. And I believe in you, all the time. I should have told you that, instead of what I said.',
        "You said you can't promise you'll talk to me tomorrow, and I know I deserve that. Though I'd be sad if you really meant it. The quiet is the hardest part. I miss talking to you.",
        'But I still try, and try, just to make us better. So I picked up my pencil.',
        'I hope you feel better. These past 3 weeks, you made me better. You made me feel that you believe in me, and slowly I forgot the negative thoughts I used to have. I appreciate every effort you have given me.',
        "And I still hope for us. I still hope the date we planned can still happen. Every day I'm curious about you, and every day you surprise me. So I'm asking you for a chance to show you how I really feel. I don't want to rush. I want to know you more.",
        "You're the reason I'm so motivated right now. I'm writing our story so I can remember how beautiful our moments are. I don't want to forget them.",
        'I really want to see a good ending to our story, and how exciting our future could be. Even when life gives us challenges, I want to face them with you.',
        'I want us to have a never-ending chapter.',
        "I'm sorry, Hannah. To be continued… together?"
      ] }
  ]
};
