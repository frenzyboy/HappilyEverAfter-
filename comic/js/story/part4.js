/* Part 4 · Her Voice — script.md pages 16–20. Scenes: js/scenes/part4/.
   The night after the stream he waits; by morning she has accepted. Chat through the day, her Instagram,
   and her face for the first time (page 19). Her voice pours out as gold ribbons; the night ends on a wish. */
STORY.parts.push({
  number: 4, title: 'Her Voice', mood: 3,
  pages: [
    { layout: 'title', mood: 1, panels: [
      { scene: HopeTitleScene, args: { kicker: 'PART 4', title: 'HER VOICE' },
        captions: [{ text: "He didn't know if she'd accept.", at: 'bottom', delay: 1.8 }, { text: "He just quietly hoped they'd talk again someday.", at: 'bottom', delay: 3 }],
        alt: 'The night after the stream. The room is grey again, but a little gold lingers on the dark monitor. Gab, phone in hand, looks back at it: "She probably won\'t even see it."' }
    ] },
    { mood: 3, rows: [
      [
        { scene: AcceptedScene, mood: 2, captions: ['As luck would have it...'],
          alt: 'Morning. Gab in bed squints at his phone; a notification lights his face gold: "Hannah accepted your friend request." "!!!"' },
        { scene: BoltUprightScene, alt: 'FWUMP! Gab sits bolt upright, nearly dropping the phone: "She added me back. She actually added me back!"' }
      ],
      [
        { scene: CrossedOutScene, alt: 'His thumbs over the keyboard. Crossed-out openers float around the phone: "Hey." "Hello there!" "Hi stream girl". He sends: "Hi! It\'s Gab, from the room yesterday."' },
        { scene: HoldBreathScene, alt: 'Her typing dots appear. Gab holds his breath, cheeks puffed.' },
        { scene: HerReplyScene, alt: 'Her reply pops in: "The minimalist! Hahaha. Hi Gab!"' }
      ],
      [{ scene: FlopBackScene, captions: ["Just small talk. Simple questions about each other's lives.", { text: "But he hadn't felt this excited in a long time.", delay: 1.4 }],
         alt: 'Gab flops back on the pillow, grinning at the ceiling, the phone on his chest.' }]
    ] },
    { mood: 3, rows: [
      [{ scene: SplitDayScene, tilt: -1,
         alt: 'At his work desk he sneaks looks at his phone; between pull-up sets the phone sits on a shelf. Hannah: "So what do you do for work?" Gab: "Office stuff. Boring. You?" Hannah: "Guess!"' }],
      [
        { scene: HesitateScene, tilt: 1.5, alt: 'Gab hesitates, his thumb over Send: "Is it weird to ask? It\'s probably weird to ask."' },
        { scene: SendItScene, alt: 'He sends it anyway: "Do you have Instagram?"' },
        { scene: InstantReplyScene, tilt: -1.5, alt: 'An instant reply: "Sure! Here :)" with her handle, @hannah.sings. Gab thinks: "That was... easy."' }
      ]
    ] },
    { mood: 2, rows: [
      [
        { scene: InstaGridScene, captions: ['That night, he looked through her page.'],
          alt: 'Night. In bed, Gab scrolls her Instagram, and we see Hannah for the first time: with friends, at a microphone, with a guitar.' },
        { scene: VideoThumbScene, alt: 'One post: a video of Hannah singing, a play button in the centre. "Wait. She sings?"' },
        { scene: TapPlayScene, alt: 'His thumb taps play. TAP.' }
      ],
      [{ scene: RibbonsScene, mood: 3, captions: ['Her voice...', { text: '...calmed him in a way nothing else ever had.', at: 'bottom', delay: 1.6 }],
         alt: 'The first note: golden ribbons pour out of the phone and wrap around Gab, eyes wide, as the grey room fades behind him.' }]
    ] },
    { mood: 2, rows: [
      [
        { scene: ReplayScene, args: { h: 12, m: 5, cover: 'mic', tap: true }, alt: 'The video ends. His thumb taps REPLAY. TAP. 12:05 AM.' },
        { scene: ReplayScene, args: { h: 1, m: 12, cover: 'mic' }, alt: 'REPLAY again. 1:12 AM.' },
        { scene: ReplayScene, args: { h: 2, m: 47, cover: 'guitar' }, captions: [{ text: 'He played them again and again.', at: 'bottom', delay: 0.8 }],
          alt: 'REPLAY again, another cover now. 2:47 AM.' }
      ],
      [
        { scene: StillListeningScene, alt: 'Gab lies still, phone on his chest, eyes closed, listening: "How is she this good?"' },
        { scene: HairbrushFlashbackScene, mood: 1, captions: ['Listening to her, he remembered something he had kept to himself for a long time.'],
          alt: 'A faded memory: a younger Gab alone in his room, singing into a hairbrush, stops short as a door creaks open.' }
      ],
      [{ scene: WhisperScene, alt: 'Back in the dark, Gab whispers to the ceiling: "I always wished I could sing like that, too."' }]
    ] }
  ],
  fullText: [
    "He didn't know if she would accept. He just quietly hoped they would talk again someday.",
    'As luck would have it, she added him back.',
    "They started with small talk, just simple questions about each other's lives. Even so, he felt more excited than he had in a long time.",
    "The more they talked, the more he wanted to know about her. Out of curiosity, he asked if she had Instagram. She didn't seem to mind at all, and gave it to him without a second thought.",
    'That night, he looked through her page a little. That was when he found out she made song covers.',
    'He played them again and again. Somehow, her voice calmed him in a way nothing else had. He admired both her voice and her talent.',
    'Listening to her, he remembered something he had kept to himself for a long time: he had always wished he could sing like that, too.'
  ]
});
