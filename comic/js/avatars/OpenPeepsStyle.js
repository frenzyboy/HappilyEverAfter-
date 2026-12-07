/* DiceBear "Open Peeps": hand-inked comic characters by Pablo Stanley, CC0 (free, no credit required). */
class OpenPeepsStyle extends AvatarStyle {
  static FACES = {
    neutral: 'blank',
    smile:   'smile',
    laugh:   'smileLOL',
    sad:     'solemn',
    calm:    'calm',
    wow:     'awe',
    love:    'lovingGrin1',
    sick:    'tired'
  };

  constructor() {
    super({
      id: 'openPeeps',
      pkg: 'open-peeps',
      credit: 'Characters: Open Peeps by Pablo Stanley (CC0), via DiceBear',
      placement: { x: -12, y: -4, size: 124 },
      extras: 'translate(6,4)'
    });
  }

  expression(face) {
    return OpenPeepsStyle.FACES[face] || OpenPeepsStyle.FACES.neutral;
  }

  options(character, face, color) {
    const look = character.looks.openPeeps;
    return {
      head: [look.head],
      face: [this.expression(face)],
      skinColor: [color('--skin')],
      clothingColor: [color(look.clothesVar)],
      headContrastColor: [color(look.hairVar)],
      facialHairProbability: 0,
      accessoriesProbability: 0,
      maskProbability: 0
    };
  }
}
