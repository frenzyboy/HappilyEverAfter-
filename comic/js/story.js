/* The comic's content. Pure data: the cast, then each part's short narration lines
   (scene-setting only: the scenes act the story out),
   which Scene class draws each panel, and the full prose from story.md.
   mood: 1 = grey (lonely), 2 = warming (Hannah arrives), 3 = full colour. */

const CAST = [
  new Character({ id: 'gab', name: 'Gab', looks: {
    adventurer: { hair: 'short06', hairVar: '--hair' },   // comma ("sperm") fringe
    openPeeps: { head: 'short4', hairVar: '--hair', clothesVar: '--shirt' },
    avataaars: { top: 'shortFlat', hairVar: '--hair', clothing: 'hoodie', clothesVar: '--shirt' }
  } }),
  new Character({ id: 'hannah', name: 'Hannah', looks: {
    adventurer: { hair: 'long09', hairVar: '--hairH' },    // long wavy hair
    openPeeps: { head: 'long', hairVar: '--hairH', clothesVar: '--her' },
    avataaars: { top: 'straight01', hairVar: '--hairH', clothing: 'shirtScoopNeck', clothesVar: '--her' }
  } })
];

const STORY = {
  title: 'Happily Ever After?',
  subtitle: 'A short comic',
  cover: {
    byline: 'Gab & Hannah',
    note: "You don't need to read this book if you don't want to.",
    art: CoverScene
  },
  ending: { kicker: 'To be continued…', line: 'Happily ever after?' },

  parts: [
    {
      number: 1, title: 'Alone', mood: 1,
      panels: [
        { scene: AloneAtNightScene, narration: '11:48 PM. Alone, as usual.',
          alt: 'Gab alone at night, playing a game' },
        { scene: RoutineLoopScene, narration: 'Every. Single. Day.',
          alt: 'A loop: work, play, work out, sleep' },
        { scene: SomethingMissingScene, narration: 'And every night…',
          alt: 'Gab lying awake in bed, thinking something is missing' }
      ],
      fullText: [
        'There was once a boy who lived alone. He filled his days with whatever made him happy. Most of all he played games, because they always seemed to make him feel a little better.',
        'His life followed a simple routine: work, play, work out, sleep, and repeat. That was how his days went, one after another.',
        'He did everything he knew to keep himself happy. Even so, a quiet thought kept coming back to him: something was missing.',
        "He couldn't say what it was. He just kept repeating the same routine, day after day, for years. Slowly the routine that was meant to fill his life left him feeling empty inside."
      ]
    },
    {
      number: 2, title: 'Searching', mood: 1,
      panels: [
        { scene: CommunityListScene, narration: 'So he went looking.',
          alt: 'A list of online communities with Pinoy Gamers highlighted' },
        { scene: WaitingRoomScene, narration: 'His own room. Waiting.',
          alt: "Gab's game room with three empty slots" },
        { scene: FleetingChatsScene, narration: 'Sometimes, someone came…',
          alt: 'Gab chatting with strangers who keep leaving' },
        { scene: AnotherRoutineScene, narration: '…and the loop began again.',
          alt: 'Gab looking sad inside a loop: join, hi, bye, again' }
      ],
      fullText: [
        'One day he decided to try something new. He joined one online community after another, hoping to find a place where he belonged. That was how he found a group of Filipino gamers.',
        'He started making his own rooms and waited, hoping someone would join to play with him, or at least talk to him for a while.',
        'Sometimes someone did. He would chat with strangers for a few minutes. He asked their names and what they did, and then they were gone. So he did it again, and again.',
        'Even here, his life had become another routine.'
      ]
    },
    {
      number: 3, title: 'Hannah', mood: 2,
      panels: [
        { scene: HannahJoinsScene, narration: 'Then, one night—',
          alt: 'Notification: Hannah joined the room' },
        { scene: LaughingTogetherScene, narration: 'Like they had known each other for years.',
          alt: 'Gab and Hannah laughing together over headsets' },
        { scene: EndStreamScene, narration: 'But then…',
          alt: 'Gab, sad, about to press End Stream' },
        { scene: FriendRequestScene, narration: 'Before logging off…',
          alt: 'Gab smiling after sending Hannah a friend request' }
      ],
      fullText: [
        'Then one day, a girl joined his room.',
        "Somehow, she felt different from everyone who had joined before. They barely knew each other, yet they laughed together as if they had been friends for years. For the first time in a long while, the conversation didn't feel like part of a routine.",
        'But something came up, and he had to end the stream.',
        'Before he did, he added her as a friend, quietly hoping they would talk again someday.'
      ]
    },
    {
      number: 4, title: 'Her Voice', mood: 3,
      panels: [
        { scene: RequestAcceptedScene, narration: 'The next day.',
          alt: 'Gab overjoyed: Hannah accepted his friend request' },
        { scene: AskInstagramScene, narration: 'Later, in chat.',
          alt: "Chat: Gab asks for Hannah's Instagram and she shares it" },
        { scene: SongCoversScene, narration: 'That night, on her page…',
          alt: "Phone showing Hannah's song covers at night" },
        { scene: ListeningScene, narration: 'On repeat.',
          alt: 'Gab with headphones, eyes closed, music notes around him' },
        { scene: SingingDreamScene, narration: 'A wish he never told anyone.',
          alt: 'Gab daydreaming of himself singing on a stage' }
      ],
      fullText: [
        'As luck would have it, she added him back.',
        "They started with small talk, just simple questions about each other's lives. Even so, he felt more excited than he had in a long time.",
        "The more they talked, the more he wanted to know about her. Out of curiosity, he asked if she had Instagram. She didn't seem to mind at all, and gave it to him without a second thought.",
        'That night, he looked through her page a little. That was when he found out she made song covers.',
        'He played them again and again. Somehow, her voice calmed him in a way nothing else had. He admired both her voice and her talent.',
        'Listening to her, he remembered something he had kept to himself for a long time: he had always wished he could sing like that, too.'
      ]
    },
    {
      number: 5, title: 'Calls', mood: 3,
      panels: [
        { scene: IncomingCallScene, narration: 'Soon, every single day.',
          alt: 'Incoming call from Hannah; Gab surprised and blushing' },
        { scene: SheTalksScene, narration: '3 hours later…',
          alt: 'Hannah talking a lot on the phone while Gab listens happily' }
      ],
      fullText: [
        'Soon they were chatting every day, and before long, they started calling each other.',
        "It never felt strange to him. If anything, it made him even happier, because she loved to talk. She told him stories and little bits of gossip about her past, including her past relationships. He listened to all of it, glad just to hear someone's voice on the other end."
      ]
    }
  ]
};
