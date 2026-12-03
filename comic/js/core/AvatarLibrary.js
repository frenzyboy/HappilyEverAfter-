/* Swaps the hand-drawn characters for DiceBear "Avataaars" avatars
   (style by Pablo Stanley, free for personal and commercial use).
   If the library can't load (offline, blocked), the hand-drawn versions stay. */
class AvatarLibrary {
  static VERSION = '9.4.3';
  static CDN = 'https://cdn.jsdelivr.net/npm/@dicebear';

  /** Scene face names → Avataaars options. Add a face here and in SharedDefs (f-<name>). */
  static EXPRESSIONS = {
    neutral: { eyes: 'default',   eyebrows: 'defaultNatural',       mouth: 'serious' },
    smile:   { eyes: 'default',   eyebrows: 'defaultNatural',       mouth: 'twinkle' },
    laugh:   { eyes: 'happy',     eyebrows: 'raisedExcitedNatural', mouth: 'smile' },
    sad:     { eyes: 'default',   eyebrows: 'sadConcernedNatural',  mouth: 'sad' },
    calm:    { eyes: 'closed',    eyebrows: 'defaultNatural',       mouth: 'twinkle' },
    wow:     { eyes: 'surprised', eyebrows: 'raisedExcitedNatural', mouth: 'disbelief' }
  };

  /** Where the 280×280 avatar sits inside a person's 100×120 bust box. */
  static PLACEMENT = { x: -14, y: -8, size: 128 };

  async upgrade(root = document) {
    let createAvatar, style;
    try {
      const v = AvatarLibrary.VERSION;
      [{ createAvatar }, style] = await Promise.all([
        import(`${AvatarLibrary.CDN}/core@${v}/+esm`),
        import(`${AvatarLibrary.CDN}/avataaars@${v}/+esm`)
      ]);
    } catch (e) {
      console.warn('Avatar library unavailable, keeping hand-drawn characters.', e);
      return false;
    }
    root.querySelectorAll('g.person').forEach(g => this.#replace(g, createAvatar, style));
    document.documentElement.classList.add('lib-avatars');
    return true;
  }

  #replace(person, createAvatar, style) {
    const body = person.querySelector(':scope > .person-body');
    if (!body) return;
    const { look } = Character.get(person.dataset.who);
    const face = AvatarLibrary.EXPRESSIONS[person.dataset.face] || AvatarLibrary.EXPRESSIONS.neutral;
    const color = v => getComputedStyle(person).getPropertyValue(v).trim().replace('#', '');

    const markup = createAvatar(style, {
      seed: person.dataset.who,
      randomizeIds: true,
      top: [look.top],
      hairColor: [color(look.hairVar)],
      skinColor: [color('--skin')],
      clothing: [look.clothing],
      clothesColor: [color(look.clothesVar)],
      eyes: [face.eyes],
      eyebrows: [face.eyebrows],
      mouth: [face.mouth],
      accessoriesProbability: 0,
      facialHairProbability: 0
    }).toString();

    const art = document.importNode(new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement, true);
    const { x, y, size } = AvatarLibrary.PLACEMENT;
    art.setAttribute('x', x);
    art.setAttribute('y', y);
    art.setAttribute('width', size);
    art.setAttribute('height', size);
    body.replaceChildren(art);
  }
}
