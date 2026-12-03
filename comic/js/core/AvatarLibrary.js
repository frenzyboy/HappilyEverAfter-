/* Swaps the hand-drawn characters for DiceBear avatars in the given AvatarStyle.
   If the library can't load (offline, blocked), the hand-drawn versions stay. */
class AvatarLibrary {
  static VERSION = '9.4.3';
  static CDN = 'https://cdn.jsdelivr.net/npm/@dicebear';
  static NS = 'http://www.w3.org/2000/svg';

  /** @param {AvatarStyle} style */
  constructor(style) {
    this.style = style;
  }

  async upgrade(root = document) {
    let createAvatar, styleModule;
    try {
      const v = AvatarLibrary.VERSION;
      // A DiceBear style package exports create/meta/schema directly: the module itself is the style.
      [{ createAvatar }, styleModule] = await Promise.all([
        import(`${AvatarLibrary.CDN}/core@${v}/+esm`),
        import(`${AvatarLibrary.CDN}/${this.style.pkg}@${v}/+esm`)
      ]);
    } catch (e) {
      console.warn('Avatar library unavailable, keeping hand-drawn characters.', e);
      return false;
    }
    root.querySelectorAll('g.person').forEach(g => this.#replace(g, createAvatar, styleModule));
    document.documentElement.dataset.avatars = this.style.id;
    return true;
  }

  #replace(person, createAvatar, styleModule) {
    const body = person.querySelector(':scope > .person-body');
    if (!body) return;
    const style = this.style;
    const character = Character.get(person.dataset.who);
    const color = v => getComputedStyle(person).getPropertyValue(v).trim().replace('#', '');
    const flags = { blush: person.dataset.blush === '1' };

    const markup = createAvatar(styleModule, {
      seed: character.id,
      randomizeIds: true,
      ...style.options(character, person.dataset.face, color, flags)
    }).toString();

    const art = document.importNode(new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement, true);
    const { x, y, size } = style.placement;
    art.setAttribute('x', x);
    art.setAttribute('y', y);
    art.setAttribute('width', size);
    art.setAttribute('height', size);

    const parts = [];
    if (style.torso) {
      const torso = document.createElementNS(AvatarLibrary.NS, 'use');
      torso.setAttribute('href', `#torso-${character.id}`);
      parts.push(torso);
    }
    parts.push(art);
    body.replaceChildren(...parts);

    const extras = person.querySelector(':scope > .person-extras');
    if (extras) {
      if (style.nativeBlush) extras.querySelectorAll('use[href="#blush"]').forEach(u => u.remove());
      if (style.extras) extras.setAttribute('transform', style.extras);
    }
  }
}
