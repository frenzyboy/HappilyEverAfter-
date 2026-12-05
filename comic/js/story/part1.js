/* Part 1 · The Loop — script.md pages 1–5. Scenes: js/scenes/part1/. */
STORY.parts.push({
  number: 1, title: 'The Loop', mood: 1,
  pages: [
    { layout: 'title', panels: [
      { scene: CityNightTitleScene, args: { title: 'HAPPILY EVER AFTER?', subtitle: 'Part 1: The Loop' },
        captions: [{ text: 'There was once a boy who lived alone.', at: 'bottom', delay: 1.8 }],
        alt: 'Night. One lit window among dozens of dark ones: a silhouette in a gaming chair, lit by a monitor.' }
    ] },
    { rows: [
      [
        { scene: GameFaceScene, alt: 'Close-up of Gab in his headset, an explosion flashing in his glasses. "Come on, come on..."' },
        { scene: VictoryScene, alt: 'Over his shoulder, the monitor shows VICTORY. Gab: "YES!"' }
      ],
      [
        { scene: FistInEmptyRoomScene, captions: ['He filled his days with whatever made him happy.'],
          alt: 'Gab raises his fist in an empty room; only the speakers cheer.' },
        { scene: FistLowersScene, captions: ['Mostly games. They always made him feel a little better.', { text: 'For a while.', at: 'bottom', delay: 3.4 }],
          alt: 'His fist slowly lowers and the smile fades.' }
      ]
    ] },
    { step: 280, rows: [ // the routine montage flicks by fast
      { band: ['Work.', 'Play.', 'Work out.', 'Sleep.'] },
      ...['MON', 'TUE', 'WED'].map((day, i) => [
        { scene: RoutineWorkScene, args: { day }, alt: `${day}: Gab typing at his office desk` },
        { scene: RoutinePlayScene, args: { day, face: ['smile', 'smile', 'neutral'][i] }, alt: `${day}: Gab gaming at home` },
        { scene: RoutineWorkoutScene, args: { day }, alt: `${day}: Gab doing pull-ups, sweating` },
        { scene: RoutineSleepScene, args: { day }, alt: `${day}: Gab asleep; the alarm rings at 6:00 AM` }
      ]),
      [{ scene: RoutineTunnelScene, alt: 'Thursday, Friday, Monday again: the same panels shrink and blur together like a tunnel.' }],
      { band: ['Repeat.'] }
    ] },
    { rows: [
      [
        { scene: FeedInBedScene, captions: ['He did everything he knew to keep himself happy.'],
          alt: "Gab in bed in the dark, scrolling other people's photos: couples, dinners, the beach." },
        { scene: PhoneDownScene, alt: 'He turns the phone face down. The room goes dark.' }
      ],
      [
        { scene: DarkThoughtScene, alt: 'In the dark, a thought over the bed: "Something\'s missing."' },
        { scene: SitsUpScene, alt: 'Gab sits up, looking at an empty chair and one toothbrush in a cup. "...What, though?"' }
      ]
    ] },
    { rows: [
      [{ scene: TimeLapseScene, captions: ["He couldn't say what it was.", 'So he kept going. Day after day. Year after year.'],
         alt: 'Rain, sun, holiday lights, rain again: the seasons pass, Gab in the same chair every time.' }],
      [
        { scene: VictoryAgainScene, alt: 'VICTORY again. Gab does not react at all.' },
        { scene: HandOnMouseScene, captions: [{ text: 'Slowly, the routine that was meant to fill his life...', at: 'bottom', delay: 0.6 }],
          alt: 'Close on his hand resting on the mouse, not moving.' }
      ],
      [{ scene: TopDownRoomScene, captions: [{ text: '...left him empty inside.', at: 'bottom', delay: 1.2 }],
         alt: 'From far above: Gab, tiny, in a dark, empty room. The monitor light barely reaches him.' }]
    ] }
  ],
  fullText: [
    'There was once a boy who lived alone. He filled his days with whatever made him happy. Most of all he played games, because they always seemed to make him feel a little better.',
    'His life followed a simple routine: work, play, work out, sleep, and repeat. That was how his days went, one after another.',
    'He did everything he knew to keep himself happy. Even so, a quiet thought kept coming back to him: something was missing.',
    "He couldn't say what it was. He just kept repeating the same routine, day after day, for years. Slowly the routine that was meant to fill his life left him feeling empty inside."
  ]
});
