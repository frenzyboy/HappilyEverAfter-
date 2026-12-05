/* Part 3 · The Girl Who Joined — script.md pages 11–15. Scenes: js/scenes/part3/.
   Hannah only watches the stream: a gold username and a warm voice (her face first appears in Part 4).
   She laughs at newcomers leaving before Gab can finish asking, then takes over the welcoming — and it works.
   Colour leaks in with her: page 13 warms panel by panel and the grid tilts loose.
   Part 3 ends on the end of the stream; the night after opens Part 4. */
STORY.parts.push({
  number: 3, title: 'The Girl Who Joined', mood: 2,
  pages: [
    { layout: 'title', mood: 1, panels: [
      { scene: GoldNameTitleScene, args: { kicker: 'PART 3', title: 'THE GIRL WHO JOINED' },
        captions: [{ text: 'Then one day...', at: 'top', y: 104, delay: 0.8 }],
        alt: "The grey CREATE ROOM screen. A new username, Hannah, slides in glowing gold. DING." }
    ] },
    { mood: 1, rows: [
      [
        { scene: AutopilotScene, alt: 'Gab, eyes half shut, on autopilot: "Hey. Welcome. What\'s your name?"' },
        { scene: HerVoiceScene, alt: 'A round, warm balloon from the headset: "Hannah! I\'m just here to watch. Hi, stream!"' }
      ],
      [
        { scene: EyesOpenScene, alt: 'Gab opens his eyes: "Uh... yeah. Hi." Hannah: "Okay, why does your room have the saddest name ever? Hahaha!"' },
        { scene: RealLaughScene, burst: true, alt: 'Gab laughs for real: "HEY! It\'s not sad, it\'s... minimalist!" HAHAHA bursts out of the panel.' }
      ]
    ] },
    { mood: 2, rows: [
      [
        { scene: NewcomerLeavesScene, mood: 1, tilt: -1, alt: 'A newcomer joins. Gab: "Hey, welcome! What\'s your—" The newcomer has already left the room. POOF.' },
        { scene: FacepalmLaughScene, tilt: 1.5, alt: 'Gab covers his face. Hannah, laughing: "HAHAHA! They didn\'t even let you finish!" Gab: "It happens every time!"' }
      ],
      [
        { scene: LetMeTryScene, tilt: -2, alt: 'Hannah: "Okay, let me try. I\'ll do the welcoming." Gab: "...Be my guest."' },
        { scene: HostingWorksScene, tilt: 1, alt: 'In the chat, Hannah welcomes newcomers and asks the questions. They stay; the counter climbs to 5/8.' }
      ],
      [
        { scene: WarmGrinScene, mood: 3, tilt: 1,
          captions: ['They barely knew each other.', { text: "Yet they laughed like they'd been friends for years.", delay: 1.2 }],
          alt: "Gab in full warm colour for the first time, grinning and leaning toward the screen." },
        { scene: RacingClockScene, mood: 3, tilt: -3,
          captions: [{ text: "For the first time in a long while, it didn't feel like part of a routine.", at: 'top', delay: 0.6 }],
          alt: 'The wall clock, its hands racing.' }
      ]
    ] },
    { mood: 2, rows: [
      [
        { scene: PhoneBuzzScene, alt: 'His phone buzzes hard on the desk. BZZT. BZZT. BZZT.' },
        { scene: SmileDropsScene, alt: 'Gab glances at it; his smile drops. "No. Not now."' },
        { scene: SorryScene, alt: 'Gab, into the mic: "Ah, sorry, something came up. I have to end the stream." Hannah: "Aww! Already? We were just getting started!"' }
      ]
    ] },
    { mood: 2, rows: [
      [
        { scene: TwoButtonsScene, captions: [{ text: 'Before he went...', at: 'bottom', delay: 0.4 }],
          alt: 'His cursor hovers between END STREAM and ADD FRIEND next to her name.' },
        { scene: ClickAddScene, mood: 3, alt: 'His finger clicks ADD FRIEND. "Friend request sent."' }
      ],
      [{ scene: StreamEndedScene, mood: 1, alt: 'He ends the stream. The screen goes black and shows his reflection: Stream ended.' }]
    ] }
  ],
  fullText: [
    "Then one day, a girl joined his room. She didn't come to play. She only wanted to watch his stream.",
    'Somehow, she felt different from everyone who had joined before. As always, Gab welcomed every newcomer and started asking his questions, and as always, most of them left before he could even finish. This time, though, someone was there to see it. She thought it was hilarious, and soon he was laughing too.',
    'Then she wanted to try. She took over his job, welcoming each newcomer and asking the questions herself, and somehow, it worked. People stayed.',
    "They barely knew each other, yet they laughed together as if they had been friends for years. For the first time in a long while, the conversation didn't feel like part of a routine.",
    'But something came up, and he had to end the stream. Before he did, he added her as a friend. Then the screen went dark.'
  ]
});
