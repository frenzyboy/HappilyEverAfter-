/* Part 2 · Searching — script.md pages 6–10. Scenes: js/scenes/part2/. */
STORY.parts.push({
  number: 2, title: 'Searching', mood: 1,
  pages: [
    { layout: 'title', panels: [
      { scene: JoinCommunityTitleScene, args: { kicker: 'PART 2', title: 'SEARCHING' },
        captions: [{ text: 'One day, he decided to try something new.', at: 'bottom', delay: 1.2 }],
        alt: 'Gab at his desk, the cursor on JOIN COMMUNITY. His grey routine is pinned on the wall behind him.' }
    ] },
    { rows: [
      [{ scene: WindowsBurstScene, captions: ['He joined one community after another.'],
         alt: 'Server lists, group invites and forum pages pile up. CLICK. CLICK. CLICK.' }],
      [
        { scene: TooLoudScene, alt: 'A crowded chat scrolls too fast to read. Gab thinks: "Too loud."' },
        { scene: TooDeadScene, alt: 'A silent server; the last message was three weeks ago. Gab thinks: "Too dead."' }
      ],
      [
        { scene: FilipinoChatScene, captions: [{ text: "That's how he found a group of Filipino gamers.", at: 'bottom', delay: 2.8 }],
          alt: 'A chat full of warm, friendly Filipino gamers joking and laughing.' },
        { scene: LeansInScene, alt: 'Gab leans in with a small smile: "...This one feels different."' }
      ]
    ] },
    { rows: [
      [
        { scene: CreateRoomScene, alt: "Gab types Gab's Room and clicks CREATE ROOM. 1/8 players." },
        { scene: WatchCounterScene, args: { h: 10, m: 48 }, captions: ['He made his own rooms and waited.'],
          alt: 'Gab, arms crossed, watching the counter: 1/8.' }
      ],
      [
        { scene: WatchCounterScene, args: { h: 11, m: 48 }, alt: 'An hour later. Still 1/8.' },
        { scene: ChinOnHandScene, alt: 'Chin on his hand: "Anyone. Just someone to play with. Or even just talk to."' }
      ]
    ] },
    { rows: [
      [
        { scene: CounterJumpScene, alt: 'DING! 2/8. Gab sits up: "Oh! Hey! What\'s your name?"' },
        { scene: StrangerTalkScene, alt: 'A username on the headset: "Mark. I\'m a nurse." Gab: "Nice! Want to play a round?"' }
      ],
      [
        { scene: StrangerLeftScene, alt: 'Mark has left the room. 1/8.' },
        { scene: StrangerStripScene, args: { name: 'kai_03', q: "What's your name?" }, alt: 'kai_03 joins and leaves.' },
        { scene: StrangerStripScene, args: { name: 'jessa', q: 'What do you do?' }, alt: 'jessa joins and leaves.' },
        { scene: StrangerStripScene, args: { name: 'tito_boy', q: 'Where are you from?' }, alt: 'tito_boy joins and leaves.' }
      ]
    ] },
    { rows: [
      [
        { scene: TiredReflectionScene, captions: [{ text: 'Sometimes someone joined. They talked for a few minutes.', at: 'bottom' }, { text: 'Then they were gone.', at: 'bottom', delay: 2.4 }],
          alt: 'The counter reads 1/8. His reflection in the dark monitor looks tired.' },
        { scene: CreateRoomScene, captions: [{ text: 'So he did it again.', at: 'bottom', delay: 2.4 }], alt: 'CREATE ROOM again, the same as before.' }
      ],
      [
        { scene: CreateRoomScene, args: { grey: 0.45 }, captions: [{ text: 'And again.', at: 'bottom', delay: 2.4 }], alt: 'And again, a little greyer.' },
        { scene: RoutineWallScene, captions: [{ text: 'Even here, his life had become another routine.', at: 'bottom', delay: 3 }],
          alt: 'Pulled back: his routine grid on the wall now has a fifth column, CREATE ROOM.' }
      ]
    ] }
  ],
  fullText: [
    'One day he decided to try something new. He joined one online community after another, hoping to find a place where he belonged. That was how he found a group of Filipino gamers.',
    'He started making his own rooms and waited, hoping someone would join to play with him, or at least talk to him for a while.',
    'Sometimes someone did. He would chat with strangers for a few minutes. He asked their names and what they did, and then they were gone. So he did it again, and again.',
    'Even here, his life had become another routine.'
  ]
});
