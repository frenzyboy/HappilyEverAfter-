/* Part 5 · Caught — script.md pages 21–25. Scenes: js/scenes/part5/. */
STORY.parts.push({
  number: 5, title: 'Caught', mood: 3,
  pages: [
    { layout: 'title', panels: [
      { scene: CaughtTitleScene, args: { kicker: 'PART 5', title: 'CAUGHT' },
        captions: [{ text: 'The next morning, he realized his mistake.', at: 'top', y: 100, delay: 0.8 }],
        alt: 'Morning. Gab sits frozen in bed. On his phone: a photo from two years ago, with a red heart. "You liked this post."' }
    ] },
    { rows: [
      [
        { scene: ThumbHoverScene, alt: 'His thumb hovers over the red heart: "Unlike it? No— she\'ll see it either way!"' },
        { scene: MessageDropScene, alt: 'DING! A message from Hannah: "Did you just like my post from 2022? Hahaha"' }
      ],
      [
        { scene: BlanketScene, alt: 'Gab hides under the blanket, only his feet sticking out: "I want to disappear."' },
        { scene: PeekTypeScene, captions: ['There was no point pretending.'],
          alt: 'Peeking out, he types: "Sorry 😅 I found your song covers. I listened to all of them."' }
      ]
    ] },
    { rows: [
      [
        { scene: TypingDotsScene, alt: 'Her typing dots appear and disappear. Gab holds his breath.' },
        { scene: NobodyListensScene, alt: 'Hannah: "Wait, really? Nobody actually listens to those."' },
        { scene: IDoScene, alt: 'Gab: "I do. Your voice is really calming."' }
      ],
      [{ scene: ShySplitScene, captions: [{ text: 'And somehow, after that, talking to her felt even easier.', at: 'bottom', delay: 1.4 }],
         alt: 'Gab grins at his phone; in her room, Hannah hides her blushing face behind hers. "🙈🙈🙈"' }]
    ] },
    { rows: [
      [
        { scene: CallAgainScene, captions: ['The next day, they started a call again.'],
          alt: 'The next afternoon, Gab sits on his bed, his phone on speaker in front of him: a call with Hannah. "TUT… TUT…"' },
        { scene: TwoYearsBackScene, captions: [{ text: 'He was nervous for about five seconds.', at: 'bottom', delay: 1.2 }],
          alt: 'Hannah\'s voice from the phone: "Soooo… two years back, huh? Hahaha!" Gab clutches his blushing face.' }
      ],
      [
        { scene: HighlightsScene, alt: 'Gab laughs, a hand behind his head: "Okay, okay! I\'ll be honest. Last night I played your covers from your Instagram highlights. One after another."' },
        { scene: ReallyGoodScene, alt: 'Gab, sincere: "You\'re really good at that. I mean it."' }
      ]
    ] },
    { rows: [
      [{ scene: JustSayingScene, alt: 'Hannah hugs a pillow, phone at her ear: "…You\'re just saying that." Gab: "I\'m not. I played one of them three times."' }],
      [
        { scene: PillowPeekScene, alt: 'Hannah peeks over her pillow: "Ugh, I hate hearing my own voice. …Which one did you like best?"' },
        { scene: FavouriteScene, alt: 'Hannah, softer, a music note floating by: "That one\'s my favourite too. I almost deleted it."' },
        { scene: DontDeleteScene, alt: 'Gab, quick and serious: "Don\'t. Don\'t delete any of them."' }
      ],
      [{ scene: CallEndedScene, captions: [{ text: 'When the call ended, his room was quiet again.', at: 'top' }, { text: 'This time, it didn\'t feel empty.', at: 'bottom', delay: 1.4 }],
         alt: 'Evening. Gab lies on his bed smiling at the ceiling, the phone on his chest: "Call ended · 2:14:07".' }]
    ] }
  ],
  fullText: [
    'The next morning, he realized his mistake. Somewhere between her covers, he had accidentally liked a photo she had posted two years ago.',
    'Before he could decide whether to unlike it, a message arrived: "Did you just like my post from 2022? Hahaha."',
    'He wanted to disappear. But there was no point pretending, so he told her the truth: he had found her song covers and listened to every one of them.',
    'For a while, she didn\'t reply. Then: "Wait, really? Nobody actually listens to those."',
    '"I do," he wrote. "Your voice is really calming."',
    'She sent back a row of shy emojis. And somehow, after that, talking to her felt even easier.',
    'The next day, they started a call again. It was the first time he had heard her voice since the stream. He was nervous for about five seconds, until she started laughing.',
    '"So," she teased, "two years back, huh?"',
    'He laughed too. There was nothing left to hide. He told her that last night he had played some of her covers from her Instagram highlights, one after another. "You\'re really good at that," he said. "I mean it."',
    'The line went quiet. "You\'re just saying that."',
    '"I\'m not. I played one of them three times."',
    'She groaned that she hated hearing her own voice. Then, more quietly, she asked which one he liked best. When he told her, she said that one was her favourite too, and that she had almost deleted it.',
    '"Don\'t," he said. "Don\'t delete any of them."',
    'She laughed, but he could hear that she was smiling. When the call ended, his room was quiet again. This time, it didn\'t feel empty.'
  ]
});
