/* DiceBear "Avataaars": flat cartoon busts by Pablo Stanley, free for personal and commercial use.
   The comic's previous look; kept so it can be switched back in main.js. */
class AvataaarsStyle extends AvatarStyle {
  static FACES = {
    neutral: { eyes: 'default',   eyebrows: 'defaultNatural',       mouth: 'serious' },
    smile:   { eyes: 'default',   eyebrows: 'defaultNatural',       mouth: 'twinkle' },
    laugh:   { eyes: 'happy',     eyebrows: 'raisedExcitedNatural', mouth: 'smile' },
    sad:     { eyes: 'default',   eyebrows: 'sadConcernedNatural',  mouth: 'sad' },
    calm:    { eyes: 'closed',    eyebrows: 'defaultNatural',       mouth: 'twinkle' },
    wow:     { eyes: 'surprised', eyebrows: 'raisedExcitedNatural', mouth: 'disbelief' },
    love:    { eyes: 'hearts',    eyebrows: 'raisedExcitedNatural', mouth: 'smile' },
    sick:    { eyes: 'closed',    eyebrows: 'sadConcernedNatural',  mouth: 'concerned' }
  };

  constructor() {
    super({
      id: 'avataaars',
      pkg: 'avataaars',
      credit: 'Characters: Avataaars by Pablo Stanley, via DiceBear',
      placement: { x: -14, y: -8, size: 128 }
    });
  }

  expression(face) {
    return AvataaarsStyle.FACES[face] || AvataaarsStyle.FACES.neutral;
  }

  options(character, face, color) {
    const look = character.looks.avataaars;
    const f = this.expression(face);
    return {
      top: [look.top],
      hairColor: [color(look.hairVar)],
      skinColor: [color('--skin')],
      clothing: [look.clothing],
      clothesColor: [color(look.clothesVar)],
      eyes: [f.eyes],
      eyebrows: [f.eyebrows],
      mouth: [f.mouth],
      accessoriesProbability: 0,
      facialHairProbability: 0
    };
  }
}
