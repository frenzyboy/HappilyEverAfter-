/* Part 6 · Celestia — script.md pages 26–30. Scenes: js/scenes/part6/ (VoiceRoomScene in page26.js).
   The next day, on Discord: he can't pronounce her name (Celestia, her Discord name), asks everything at once,
   she calls his Dota "ML", then rambles on while he listens. */
STORY.parts.push({
  number: 6, title: 'Celestia', mood: 3,
  pages: [
    { layout: 'title', panels: [
      { scene: CelestiaTitleScene, args: { kicker: 'PART 6', title: 'CELESTIA' },
        captions: [{ text: 'The next day, she was there.', at: 'bottom', delay: 0.8 }],
        alt: 'His monitor: the Discord voice room. Gab, and under him a glowing gold name: Celestia.' }
    ] },
    { rows: [
      [{ scene: NameSquintScene, alt: 'Gab squints at her name: "Hello, Cel… w-wait, what was your name again? I can\'t pronounce it, hahaha. Sorry, but hello to you!"' }],
      [
        { scene: MicOnScene, alt: 'CLICK: her mic turns on. "It\'s Celestia! HAHAHAHA."' },
        { scene: CantPronounceScene, alt: 'Gab laughing: "Ayy, hahahaha, I can\'t pronounce it."' }
      ]
    ] },
    { rows: [
      [{ scene: RapidFireScene, alt: 'Gab fires off questions: "Btw, where are you from?" "How old are you?" "Still studying or already working?" "Do you play Dota too?"' }],
      [
        { scene: CalmDownScene, alt: 'Hannah, hands up: "Yaaah!! Calm down first! One question at a time, please!" "I\'m not applying for a job here, HAHAHAHA."' },
        { scene: SheepishScene, alt: 'Gab, sheepish: "Ayy, you\'re right. Sorry, hehe." Then: "…But how old are you?"' },
        { scene: TwentyScene, alt: 'Hannah: "I\'m already 20, why?"' }
      ]
    ] },
    { rows: [
      [
        { scene: WhatDoYouDoScene, alt: 'Gab: "Nothing! So what do you usually do here? How\'s Discord so far?"' },
        { scene: RaidRoomsScene, alt: 'Hannah grins: "Nothing much. I just raid random rooms." Then: "JK! I\'m just exploring. I left my friends for a while, haha."' }
      ],
      [{ scene: LaughOutLoudScene, alt: 'Gab laughs out loud, HAHAHA: "Ayy, hahaha! So we\'re having a random chat now."' }]
    ] },
    { rows: [
      [
        { scene: IsThatMLScene, alt: 'Hannah points at his game on her screen: "Hey!! What game is that? Is that ML?"' },
        { scene: ItsDotaScene, alt: 'Gab laughing: "It\'s Dota."' }
      ],
      [{ scene: SoCuteScene, alt: 'Hannah, at his small round hero on her screen: "Ayy, sorry! I thought it was ML, they look alike HAHAHA." "Btw, your character is so cute!"' }],
      [{ scene: RamblingSplitScene,
         captions: [{ text: 'And then she was off, rambling about everything.', at: 'top', delay: 0.4 }, { text: 'He just listened, grinning.', at: 'bottom', delay: 2.4 }],
         alt: 'Split: Hannah talking on and on, little balloons popping round her; Gab, chin in his hand, grinning at his screen.' }]
    ] }
  ],
  fullText: [
    "The next day, Gab joined the room on Discord, and she was there. Her name glowed at the top of the list.",
    "\"Hello, Cel...\" He stopped. \"W-wait, what was your name again? I can't pronounce it. Hahaha. Sorry, but hello to you!\"",
    "She turned on her mic. \"It's Celestia! Hahahaha.\"",
    "\"Ayy, hahahaha. I can't pronounce it.\"",
    "Then, as always, his questions came all at once. \"By the way, where are you from? How old are you? Are you still studying, or are you already working? Do you play Dota too?\"",
    "\"Yaaah! Calm down first!\" she laughed. \"One question at a time, please. You're asking so many questions. I'm not applying for a job here. Hahahaha.\"",
    "\"Ayy, you're right. Sorry, hehe.\" He couldn't help it. \"But how old are you?\"",
    "\"I'm already 20. Why?\"",
    "\"Nothing! So what do you usually do here? How's Discord been for you so far?\"",
    "\"Nothing much. I just raid random rooms.\" She waited a beat. \"Just kidding. I'm just exploring, so I left my friends for a while. Haha.\"",
    "Gab laughed out loud. \"Ayy, hahaha! So now we're having a random chat.\"",
    "\"Hey! What game is that? Is that ML?\"",
    "He laughed again. \"It's Dota.\"",
    "\"Ayy, sorry! I thought it was ML because they look alike. Hahahaha. By the way, your character is so cute! I think there's a hero like that in ML.\"",
    "And then she was off, rambling about one random thing after another. Gab just listened, grinning at his screen."
  ]
});
