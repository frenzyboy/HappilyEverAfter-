/* The kitchen door, opened by the round door button under the room's › (CatFeeder, js/core/CatFeeder.js).
   One 800×480 drawing: the kitchen door, the cats' two bowls with their names, a bag of food.
   CatFeeder moves it on by classes on its overlay: .feeding (the bag tips, kibble falls, the door swings open
   and the cats run in from it), .eating (they nod into their bowls: "nom nom", hearts). The cats are buttons
   (data-act="cat"), petted like the ones in the room.
   args: { mood, night, pets } from Room. */
class FeedingScene extends RoomWallScene {
  static size = [800, 480];
  static alt = 'The kitchen door, two cat bowls with their names on them and a bag of cat food.';
  static FLOOR = 372;
  static BOWLS = [430, 610];   // x of each bowl (pet 0, pet 1)
  static DOOR = 170;           // x of the door's middle: the cats run in from there

  #door() {
    const x = 90, y = 70, w = 160, h = FeedingScene.FLOOR - 70, clip = this.uid('kdoor');
    // behind the door: the hall, a strip of warm light, their scratching post
    const hall = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3b3346"/>`
      + `<rect x="${x}" y="${y + h - 60}" width="${w}" height="60" fill="#2a2433"/>`
      + `<path d="M${x + 40} ${y} L${x + 120} ${y} L${x + w} ${y + h} L${x} ${y + h}Z" fill="#ffd36e" opacity=".22"/>`
      + `<rect x="${x + 100}" y="${y + h - 120}" width="18" height="110" fill="#c9a06a" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${x + 100} ${y + h - 100} h18 M${x + 100} ${y + h - 80} h18 M${x + 100} ${y + h - 60} h18" stroke="#8a6a44" stroke-width="2"/>`
      + `<rect x="${x + 84}" y="${y + h - 12}" width="50" height="10" rx="3" fill="#a3304b" stroke="#111" stroke-width="1.4"/>`;
    const leaf = `<g class="feed-door"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8a6a55" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 16}" y="${y + 18}" width="${w - 32}" height="110" rx="3" fill="none" stroke="#6b4f3e" stroke-width="3"/>`
      + `<rect x="${x + 16}" y="${y + 148}" width="${w - 32}" height="${h - 170}" rx="3" fill="none" stroke="#6b4f3e" stroke-width="3"/>`
      + `<circle cx="${x + w - 18}" cy="${y + 150}" r="7" fill="#e0a400" stroke="#111" stroke-width="1.4"/>`
      // a cat flap, and a paw-print sign
      + `<rect x="${x + 50}" y="${y + h - 56}" width="60" height="48" rx="8" fill="#6b4f3e" stroke="#111" stroke-width="1.6"/>`
      + `<g transform="translate(${x + w / 2} ${y + 72})" fill="#f4e4c1"><ellipse cx="0" cy="8" rx="14" ry="11"/><circle cx="-14" cy="-8" r="5"/><circle cx="-5" cy="-15" r="5"/><circle cx="5" cy="-15" r="5"/><circle cx="14" cy="-8" r="5"/></g></g>`;
    return `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`
      + `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 12}" fill="#e9e4dc" stroke="#111" stroke-width="2"/>`
      + `<g clip-path="url(#${clip})">${hall}</g>${leaf}`;
  }

  /** A bowl at x, its kibble (hidden until .feeding) and its cat's name. */
  #bowl(x, i, name) {
    const y = FeedingScene.FLOOR + 30, color = ['#4767a0', '#e0a400'][i % 2];
    const kibble = [-24, -14, -4, 6, 16, 26, -18, -6, 8, 20, -10, 2, 14].map((dx, k) =>
      `<circle cx="${x + dx}" cy="${y - 30 - (k > 9 ? 12 : k > 5 ? 6 : 0)}" r="5" fill="${k % 3 ? '#8a5a3a' : '#a8703f'}" stroke="#4a2e1a" stroke-width=".8"/>`).join('');
    return `<g class="feed-full">${kibble}</g>`
      + `<path d="M${x - 50} ${y - 34} h100 l-10 34 h-80z" fill="${color}" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x - 40} ${y - 22} h80" stroke="#ffffff55" stroke-width="4" stroke-linecap="round"/>`
      + this.text(x, y - 8, name.toUpperCase(), { size: 15, display: true, fill: '#fff', anchor: 'middle', spacing: 2 });
  }

  /** Kibble falling from the bag's mouth into a bowl (each piece one-shot, from the top). */
  #rain(x, i) {
    return Array.from({ length: 7 }, (_, k) =>
      `<g class="feed-drop" style="--d:${(0.15 + k * 0.12 + i * 0.06).toFixed(2)}s"><circle cx="${x + (k % 3 - 1) * 9}" cy="210" r="5" fill="#8a5a3a" stroke="#4a2e1a" stroke-width=".8"/></g>`).join('');
  }

  draw() {
    const pets = this.args.pets || [], { FLOOR, BOWLS, DOOR } = FeedingScene;
    const cats = pets.slice(0, 2).map((p, i) => {
      const x = BOWLS[i];
      return `<g transform="translate(${x} ${FLOOR + 6})"><g class="feed-cat" style="--from:${DOOR - x}px;--d:${0.9 + i * 0.35}s">`
        + `<g class="feed-nom" style="--d:${i * 0.2}s">${this.pet(i, 0, 0, { scale: 1.15 })}</g>`
        + `<g class="feed-say">${this.text(i ? 46 : -46, -132, 'nom nom', { size: 18, display: true, fill: '#fff27a', anchor: 'middle', spacing: 1 })}</g>`
        + '</g></g>';
    }).join('');
    const bagX = (BOWLS[0] + BOWLS[1]) / 2;
    return [
      this.shell({ floorY: FLOOR }),
      `<ellipse cx="420" cy="${FLOOR + 70}" rx="330" ry="34" fill="#00000022"/>`,
      this.#door(),
      // a shelf with a plant and the treats jar
      '<rect x="380" y="120" width="300" height="12" rx="3" fill="#7a5a44" stroke="#111" stroke-width="1.6"/>',
      '<path d="M420 120 l-6 -36 h40 l-6 36z" fill="#c96a4a" stroke="#111" stroke-width="1.4"/><path d="M434 84 q-14 -30 -20 -40 M434 84 q6 -34 18 -44 M434 84 q20 -20 30 -22" stroke="#4fa36a" stroke-width="5" fill="none" stroke-linecap="round"/>',
      '<rect x="560" y="72" width="54" height="48" rx="8" fill="#e9f4ff" stroke="#111" stroke-width="1.6" opacity=".9"/><rect x="556" y="64" width="62" height="12" rx="4" fill="#e0566f" stroke="#111" stroke-width="1.4"/>',
      this.text(587, 104, 'TREATS', { size: 11, display: true, fill: '#a3304b', anchor: 'middle' }),
      cats,
      BOWLS.map((x, i) => this.#bowl(x, i, (pets[i] || {}).name || 'cat')).join(''),
      BOWLS.map((x, i) => this.#rain(x, i)).join(''),
      // the bag of food: it comes in and tips over the bowls while .feeding
      `<g transform="translate(${bagX} 170)"><g class="feed-bag">`
        + '<path d="M-46 -70 h92 l8 120 h-108z" fill="#ff6f61" stroke="#111" stroke-width="2"/>'
        + '<path d="M-46 -70 l10 -12 h72 l10 12" fill="#e0566f" stroke="#111" stroke-width="2"/>'
        + '<ellipse cx="0" cy="-2" rx="30" ry="22" fill="#fff6e8" stroke="#111" stroke-width="1.4"/>'
        + '<path d="M-12 -6 q12 -12 24 0 q-12 12 -24 0z M12 -6 l10 -8 v16z" fill="#4767a0"/>'
        + this.text(0, 40, 'YUM!', { size: 18, display: true, fill: '#fff27a', anchor: 'middle', spacing: 2 })
        + '</g></g>',
      // hearts once they eat
      `<g class="feed-hearts">${[[BOWLS[0] - 40, 200, 0], [BOWLS[0] + 30, 180, 0.6], [BOWLS[1] - 20, 190, 0.3], [BOWLS[1] + 40, 205, 0.9]]
        .map(([x, y, d]) => this.anim('float', this.text(x, y, '♥', { size: 26, display: true, fill: '#ff6f8f', anchor: 'middle' }), { dur: 2.4, delay: d })).join('')}</g>`
    ].join('');
  }
}
