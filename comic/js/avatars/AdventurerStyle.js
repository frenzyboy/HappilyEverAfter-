/* DiceBear "Adventurer": expressive cartoon heads by Lisa Wischofsky, CC BY 4.0 (credit required — shown in the footer).
   Heads only, so the hand-drawn torso goes underneath. Expressions are numbered variants, picked by eye. */
class AdventurerStyle extends AvatarStyle {
  static FACES = {
    neutral: { eyes: 'variant06', eyebrows: 'variant12', mouth: 'variant02' },
    smile:   { eyes: 'variant26', eyebrows: 'variant12', mouth: 'variant01' },
    laugh:   { eyes: 'variant20', eyebrows: 'variant12', mouth: 'variant26' },
    sad:     { eyes: 'variant16', eyebrows: 'variant14', mouth: 'variant04' },
    calm:    { eyes: 'variant20', eyebrows: 'variant12', mouth: 'variant02' },
    wow:     { eyes: 'variant23', eyebrows: 'variant12', mouth: 'variant07' },
    love:    { eyes: 'variant23', eyebrows: 'variant12', mouth: 'variant27', blush: true },
    sick:    { eyes: 'variant20', eyebrows: 'variant14', mouth: 'variant04', blush: true }   // eyes shut, worried brows, fevered cheeks
  };

  constructor() {
    super({
      id: 'adventurer',
      pkg: 'adventurer',
      credit: 'Characters: "Adventurer" by Lisa Wischofsky, licensed CC BY 4.0, via DiceBear',
      placement: { x: 2, y: -12, size: 96 },
      extras: '',
      torso: true,
      nativeBlush: true
    });
  }

  expression(face) {
    return AdventurerStyle.FACES[face] || AdventurerStyle.FACES.neutral;
  }

  options(character, face, color, { blush = false } = {}) {
    const look = character.looks.adventurer;
    const f = this.expression(face);
    const withBlush = blush || f.blush;
    return {
      hair: [look.hair],
      hairColor: [color(look.hairVar)],
      skinColor: [color('--skin')],
      eyes: [f.eyes],
      eyebrows: [f.eyebrows],
      mouth: [f.mouth],
      features: ['blush'],
      featuresProbability: withBlush ? 100 : 0,
      ...(look.glasses ? { glasses: [look.glasses], glassesProbability: 100 } : { glassesProbability: 0 }),
      earringsProbability: 0
    };
  }
}
