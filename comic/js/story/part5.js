/* Part 5 · Caught — script.md pages 21–23. Scenes: js/scenes/part5/. */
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
    ] }
  ],
  fullText: [
    'The next morning, he realized his mistake. Somewhere between her covers, he had accidentally liked a photo she had posted two years ago.',
    'Before he could decide whether to unlike it, a message arrived: "Did you just like my post from 2022? Hahaha."',
    'He wanted to disappear. But there was no point pretending, so he told her the truth: he had found her song covers and listened to every one of them.',
    'For a while, she didn\'t reply. Then: "Wait, really? Nobody actually listens to those."',
    '"I do," he wrote. "Your voice is really calming."',
    'She sent back a row of shy emojis. And somehow, after that, talking to her felt even easier.'
  ]
});
