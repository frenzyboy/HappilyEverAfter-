/* The comic's content: pure data. The cast and the book's frame live here;
   each part is added by its own file (story/partN.js), so this stays short as the story grows.
   Lettering follows script.md: captions here in the data, dialogue and sound effects in the scenes. */

const CAST = [
  new Character({ id: 'gab', name: 'Gab', looks: {
    adventurer: { hair: 'short06', hairVar: '--hair', glasses: 'variant04' },   // comma ("sperm") fringe, glasses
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
  contents: true,   // the reader's "Parts" button: jump straight to any part
  parts: []   // filled by story/part1.js, part2.js, …
};
