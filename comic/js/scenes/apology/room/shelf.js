/* The shelf wall (left of the desk): the tall bookshelf, "Love story: in progress". Its titled books are
   buttons (data-act="book") that open the book viewer (BookViewer); the readable one glows and wiggles.
   Beside it a Dota 2 poster and a beanbag with a controller. */
class ShelfWallScene extends RoomWallScene {
  static label = 'Shelf';
  static shelf = true;          // the wall with the books: Room points the way here
  static focus = [330, 790];
  static alt = 'A tall bookshelf full of books, labelled "Love story: in progress". One blue book glows. A game poster and a beanbag beside it.';

  /** A book standing on a board at y. Titled books are buttons; k: its place among the titled ones. */
  #book(b, x, y, k) {
    const esc = Svg.esc, h = (b.h || 85) * 1.36, w = (b.w || 28) * 1.3, top = y - h;
    const body = `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="3" fill="${b.color || '#7a6a8a'}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + w - 7}" y="${top + 2}" width="5" height="${h - 4}" fill="#000" opacity=".18"/>`
      + `<line x1="${x + 3}" y1="${top + 12}" x2="${x + w - 3}" y2="${top + 12}" stroke="#fff6e8" stroke-width="1.5" opacity=".6"/>`;
    if (!b.title) return body;
    if (b.album) return this.#album(b, x, top, w, h);
    const cx = x + w / 2, cy = top + h / 2;
    const title = `<text x="${cx}" y="${cy}" transform="rotate(-90 ${cx} ${cy})" text-anchor="middle" dominant-baseline="central"`
      + ` class="display" font-size="${Math.min(16, w * 0.42)}" textLength="${h - 18}" lengthAdjust="spacingAndGlyphs" fill="#fff6e8">${esc(b.title)}</text>`;
    return `<g class="room-btn svg-book${b.open ? ' pick' : ''}" data-act="book" data-book="${k}" role="button" tabindex="0" aria-label="Look at the book ${esc(b.title)}">${body}${title}</g>`;
  }

  /** The photo album: a thick leather book with gold corners, a heart and its title (click: the album opens). */
  #album(b, x, top, w, h) {
    const esc = Svg.esc, cx = x + w / 2, cy = top + h / 2;
    const art = `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="4" fill="${b.color}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 4}" y="${top + 4}" width="${w - 8}" height="${h - 8}" rx="2" fill="none" stroke="#e0b25a" stroke-width="1.4" stroke-dasharray="3 2"/>`
      + [[x, top], [x + w, top], [x, top + h], [x + w, top + h]].map(([px, py]) =>
        `<path d="M${px} ${py + (py === top ? 10 : -10)} L${px} ${py} L${px + (px === x ? 10 : -10)} ${py}" fill="none" stroke="#e0b25a" stroke-width="3.4" stroke-linejoin="round"/>`).join('')
      + this.use('heart', { x: cx, y: top + 18, scale: 0.85 })
      + `<text x="${cx}" y="${cy + 10}" transform="rotate(-90 ${cx} ${cy + 10})" text-anchor="middle" dominant-baseline="central" class="display"`
      + ` font-size="${Math.min(16, w * 0.4)}" textLength="${h - 52}" lengthAdjust="spacingAndGlyphs" fill="#f4d58a">${esc(b.title)}</text>`;
    return this.button('album', `Open the photo album ${b.title}`, art, { cls: 'svg-book svg-album' });
  }

  #shelf() {
    const { books = [], label = '' } = this.args;
    const titled = books.filter(b => b.title && !b.album);
    let x = 382;
    const row1 = books.map(b => { const s = this.#book(b, x, 250, titled.indexOf(b)); x += (b.w || 28) * 1.3 + 4; return s; }).join('');
    // more spines to fill the lower shelves
    const spines = (x0, y, list) => { let bx = x0; return list.map(([c, h, w, r = 0]) => {
      const s = `<rect x="${bx}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${c}" stroke="#111" stroke-width="1.8"${r ? ` transform="rotate(${r} ${bx + w} ${y})"` : ''}/>`; bx += w + 3; return s; }).join(''); };
    return [
      '<rect x="364" y="62" width="392" height="496" rx="6" fill="#6b4a36" stroke="#111" stroke-width="2.4"/>',
      '<rect x="380" y="104" width="360" height="442" fill="#3e2a1f"/>',
      '<rect x="380" y="250" width="360" height="12" fill="#8a6a55"/><rect x="380" y="392" width="360" height="12" fill="#8a6a55"/><rect x="380" y="534" width="360" height="12" fill="#8a6a55"/>',
      // its label plate
      '<rect x="420" y="70" width="280" height="30" rx="4" fill="#f4e4c1" stroke="#3a2a24" stroke-width="2" transform="rotate(-1.5 560 85)"/>',
      this.text(560, 92, `♥ ${label}`, { size: 17, weight: 700, fill: '#3a2a24', anchor: 'middle' }),
      row1,
      // the middle shelf: the framed photo (click: it zooms up), a plant, games
      this.#frame(),
      '<path d="M470 392 h34 l-4 -28 h-26z" fill="#c98a6b" stroke="#111" stroke-width="1.6"/><ellipse cx="487" cy="344" rx="20" ry="24" fill="#7d8a76" stroke="#111" stroke-width="1.6"/>',
      spines(524, 392, [['#8e99a8', 74, 22], ['#c98a6b', 88, 26], ['#5f9a52', 62, 20], ['#2f323d', 80, 30], ['#c22a20', 80, 30], ['#e0a400', 70, 22, 12]]),
      // the bottom shelf: a pile of books and the box of old drafts
      '<rect x="398" y="512" width="86" height="22" fill="#a3304b" stroke="#111" stroke-width="2"/><rect x="404" y="492" width="76" height="20" fill="#e0a400" stroke="#111" stroke-width="2"/><rect x="400" y="474" width="80" height="18" fill="#4767a0" stroke="#111" stroke-width="2"/>',
      spines(500, 534, [['#7a6a8a', 90, 24], ['#4d6b45', 104, 28], ['#b99a74', 84, 22]]),
      '<rect x="604" y="472" width="120" height="62" fill="#b99a74" stroke="#111" stroke-width="2"/><path d="M604 472 l12 -12 h96 l12 12" fill="#cdb08a" stroke="#111" stroke-width="2"/>',
      this.text(664, 508, 'drafts', { size: 14, italic: true, fill: '#3a2a24', anchor: 'middle' })
    ].join('');
  }

  /** The photo frame on the middle shelf: room.photos.frame (a heart shows if the file isn't here). */
  #frame() {
    return this.photoButton('frame', `<g transform="rotate(-4 426 357)">`
      + '<rect x="388" y="326" width="76" height="62" rx="2" fill="#f4e4c1" stroke="#111" stroke-width="1.6"/>'
      + '<rect x="395" y="333" width="62" height="48" fill="#ffc4d0"/>'
      + this.use('heart', { x: 426, y: 350, scale: 1.3 })
      + this.realPhoto('frame', 395, 333, 62, 48)
      + '<rect x="395" y="333" width="62" height="48" fill="none" stroke="#c9b48e" stroke-width="1.2"/></g>');
  }

  draw() {
    return [
      this.shell(),
      '<ellipse cx="560" cy="574" rx="300" ry="36" fill="#7a5d4e" opacity=".4"/>',
      this.poster(130, 90, 'dota', { w: 160, h: 224, rotate: -3 }),
      // a string of photos pinned by the poster
      '<path d="M120 352 Q210 372 300 352" stroke="#3a2a24" stroke-width="1.5" fill="none"/>',
      [[150, 360, -6, '#ffd9e2'], [210, 366, 4, '#c8e6ff'], [268, 360, -3, '#fff27a']].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-18" y="0" width="36" height="42" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="-14" y="4" width="28" height="26" fill="${c}"/></g>`).join(''),
      this.#shelf(),
      // a beanbag with a controller on it
      '<path d="M830 556 Q800 480 870 446 Q940 420 990 470 Q1024 512 1004 556Z" fill="#4767a0" stroke="#111" stroke-width="2"/>',
      '<path d="M860 470 q40 -20 90 6" stroke="#00000030" stroke-width="4" fill="none"/>',
      '<path d="M890 470 q-10 -2 -12 10 q0 10 10 8 l8 -4 h20 l8 4 q10 2 10 -8 q-2 -12 -12 -10z" fill="#2f323d" stroke="#111" stroke-width="1.4"/>',
      '<circle cx="922" cy="472" r="2.5" fill="#e0566f"/><circle cx="928" cy="476" r="2.5" fill="#5f9a52"/>',
      // Max curled on the beanbag at dawn
      this.mood === 2 ? this.pet(1, 960, 462, { pose: 'loaf', scale: 0.9 }) : ''
    ].join('');
  }
}
