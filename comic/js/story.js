/* The comic's content. Pure data: the cast, then each part's captions,
   which Scene class draws each panel, and the full prose from story.md.
   mood: 1 = grey (lonely), 2 = warming (Hannah arrives), 3 = full colour. */

const CAST = [
  new Character({ id: 'gab', name: 'Gab', looks: {
    openPeeps: { head: 'short4', hairVar: '--hair', clothesVar: '--shirt' },
    avataaars: { top: 'shortFlat', hairVar: '--hair', clothing: 'hoodie', clothesVar: '--shirt' }
  } }),
  new Character({ id: 'hannah', name: 'Hannah', looks: {
    openPeeps: { head: 'long', hairVar: '--hairH', clothesVar: '--her' },
    avataaars: { top: 'straight01', hairVar: '--hairH', clothing: 'shirtScoopNeck', clothesVar: '--her' }
  } })
];

const STORY = {
  title: 'Is This Love?',
  subtitle: 'A short comic about Gab and Hannah',
  ending: { kicker: 'To be continued…', line: 'Is this love?' },

  parts: [
    {
      number: 1, title: 'Alone', mood: 1,
      panels: [
        { scene: AloneAtNightScene, caption: 'Gab lived alone. Games were how he made himself feel better.',
          alt: 'Gab alone at night, playing a game' },
        { scene: RoutineLoopScene, caption: 'Work. Play. Work out. Sleep. Repeat. Year after year.',
          alt: 'A loop: work, play, work out, sleep' },
        { scene: SomethingMissingScene, caption: 'He did everything he knew to be happy. Still, something was missing.',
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
        { scene: CommunityListScene, caption: 'So he tried something new, joining one online community after another, until he found the Pinoy gamers.',
          alt: 'A list of online communities with Pinoy Gamers highlighted' },
        { scene: WaitingRoomScene, caption: 'He made his own rooms, and waited for someone to join.',
          alt: "Gab's game room with three empty slots" },
        { scene: FleetingChatsScene, caption: 'Sometimes someone did. A name, a few minutes, then they were gone.',
          alt: 'Gab chatting with strangers who keep leaving' },
        { scene: AnotherRoutineScene, caption: 'Even here, his life had become another routine.',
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
        { scene: HannahJoinsScene, caption: 'Then one day, a girl joined his room. Her name was Hannah.',
          alt: 'Notification: Hannah joined the room' },
        { scene: LaughingTogetherScene, caption: 'They barely knew each other, yet they laughed like old friends.',
          alt: 'Gab and Hannah laughing together over headsets' },
        { scene: EndStreamScene, caption: 'But something came up, and he had to end the stream.',
          alt: 'Gab, sad, about to press End Stream' },
        { scene: FriendRequestScene, caption: "Before he did, he added her, hoping they'd talk again someday.",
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
        { scene: RequestAcceptedScene, caption: 'As luck would have it, she added him back.',
          alt: 'Gab overjoyed: Hannah accepted his friend request' },
        { scene: AskInstagramScene, caption: 'Curious, he asked for her Instagram. She gave it without a second thought.',
          alt: "Chat: Gab asks for Hannah's Instagram and she shares it" },
        { scene: SongCoversScene, caption: 'That night, he looked through her page and found her song covers.',
          alt: "Phone showing Hannah's song covers at night" },
        { scene: ListeningScene, caption: 'He played them again and again. Her voice calmed him like nothing else.',
          alt: 'Gab with headphones, eyes closed, music notes around him' },
        { scene: SingingDreamScene, caption: "It reminded him of a wish he'd kept to himself: to sing like that, too.",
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
        { scene: IncomingCallScene, caption: 'Soon they were chatting every day. Then they started calling.',
          alt: 'Incoming call from Hannah; Gab surprised and blushing' },
        { scene: SheTalksScene, caption: 'She loved to talk, and he loved to listen.',
          alt: 'Hannah talking a lot on the phone while Gab listens happily' }
      ],
      fullText: [
        'Soon they were chatting every day, and before long, they started calling each other.',
        "It never felt strange to him. If anything, it made him even happier, because she loved to talk. She told him stories and little bits of gossip about her past, including her past relationships. He listened to all of it, glad just to hear someone's voice on the other end."
      ]
    }
  ]
};
