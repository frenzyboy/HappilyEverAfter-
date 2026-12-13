/* Gab's game room, the back wall: his action figures. Two glass cabinets with lit shelves of little figures (all
   made up: a knight, a robot, a ninja, a wizard, a cat warrior, a mecha, a dragon, an archer…), a big one on a
   plinth between them with a spotlight, a "COLLECTION" sign, and figure boxes stacked on the floor. */
class GameFiguresWall extends GameWallScene {
  static label = 'Figures';
  static focus = [80, 1020];   // phones: both cabinets and the big figure
  static alt = 'His action figure collection: two lit glass cabinets of little figures, a big figure on a plinth under a spotlight, and boxed figures on the floor.';

  /** One little figure standing on y at x: a body, a big head, and what makes it itself. */
  #figure(x, y, kind, c) {
    const skin = '#f2c9a6';
    const body = (fill) => `<rect x="${x - 9}" y="${y - 26}" width="18" height="26" rx="4" fill="${fill}" stroke="#111" stroke-width="1.2"/>`;
    const head = (fill = skin) => `<circle cx="${x}" cy="${y - 36}" r="11" fill="${fill}" stroke="#111" stroke-width="1.2"/>`;
    const eyes = `<circle cx="${x - 4}" cy="${y - 36}" r="1.6" fill="#111"/><circle cx="${x + 4}" cy="${y - 36}" r="1.6" fill="#111"/>`;
    const k = {
      knight: body('#9aa0aa') + head('#c9cdd6') + `<rect x="${x - 7}" y="${y - 39}" width="14" height="4" fill="#111"/><path d="M${x + 12} ${y - 4} V${y - 44}" stroke="#ddd" stroke-width="3"/><path d="M${x + 7} ${y - 14} h10" stroke="#8a5a3a" stroke-width="3"/>`,
      robot: body('#4767a0') + `<rect x="${x - 11}" y="${y - 48}" width="22" height="22" rx="3" fill="#9aa0aa" stroke="#111" stroke-width="1.2"/><rect x="${x - 7}" y="${y - 42}" width="14" height="6" fill="${c.neon2}"/><path d="M${x} ${y - 48} v-6" stroke="#111" stroke-width="2"/><circle cx="${x}" cy="${y - 56}" r="2.4" fill="#ff6f61"/>`,
      ninja: body('#1d1e26') + head('#1d1e26') + `<rect x="${x - 9}" y="${y - 39}" width="18" height="6" fill="${skin}"/>` + eyes + `<path d="M${x + 10} ${y - 40} l10 -4 M${x + 10} ${y - 38} l10 2" stroke="#ff6f61" stroke-width="2"/>`,
      wizard: body('#7c5cff') + head() + eyes + `<path d="M${x - 13} ${y - 42} L${x} ${y - 70} L${x + 13} ${y - 42}z" fill="#7c5cff" stroke="#111" stroke-width="1.2"/><circle cx="${x + 16}" cy="${y - 30}" r="4" fill="#ffd34e"/><path d="M${x + 16} ${y - 26} V${y}" stroke="#8a5a3a" stroke-width="2"/>`,
      cat: body('#ff9a3c') + head('#ff9a3c') + `<path d="M${x - 10} ${y - 42} l2 -10 l6 6 M${x + 10} ${y - 42} l-2 -10 l-6 6" fill="#ff9a3c" stroke="#111" stroke-width="1.2"/>` + eyes + `<path d="M${x - 14} ${y - 4} l-6 -20" stroke="#ddd" stroke-width="3"/>`,
      mecha: `<rect x="${x - 12}" y="${y - 30}" width="24" height="30" rx="2" fill="#8fa4c8" stroke="#111" stroke-width="1.2"/><path d="M${x - 12} ${y - 22} h24" stroke="#ffd34e" stroke-width="3"/>`
        + `<path d="M${x - 10} ${y - 48} h20 l-4 18 h-12z" fill="#8fa4c8" stroke="#111" stroke-width="1.2"/><path d="M${x} ${y - 48} l-3 -10 l6 0z" fill="#ffd34e" stroke="#111" stroke-width="1"/><rect x="${x - 6}" y="${y - 42}" width="12" height="4" fill="${c.neon2}"/>`,
      dragon: `<ellipse cx="${x}" cy="${y - 14}" rx="14" ry="14" fill="#4fa36a" stroke="#111" stroke-width="1.2"/><circle cx="${x + 8}" cy="${y - 32}" r="9" fill="#4fa36a" stroke="#111" stroke-width="1.2"/>`
        + `<path d="M${x - 10} ${y - 22} l-14 -14 l4 14z" fill="#7fd38a" stroke="#111" stroke-width="1.2"/><circle cx="${x + 11}" cy="${y - 34}" r="1.6" fill="#111"/>`,
      archer: body('#4fa36a') + head() + eyes + `<path d="M${x - 14} ${y - 44} q-10 22 0 40" stroke="#8a5a3a" stroke-width="2.4" fill="none"/><path d="M${x - 14} ${y - 44} V${y - 4}" stroke="#ddd" stroke-width="1"/><path d="M${x - 8} ${y - 46} q8 -8 16 0" fill="#4fa36a"/>`
    }[kind];
    return `<ellipse cx="${x}" cy="${y + 1}" rx="12" ry="3" fill="#111" opacity=".5"/>` + k;
  }

  /** A glass cabinet, x to x + 220, four lit shelves of figures. */
  #cabinet(x, kinds, c) {
    const F = HannahWallScene.FLOOR, top = F - 330, w = 220, on = this.lit;
    let out = `<rect x="${x}" y="${top}" width="${w}" height="330" rx="4" fill="#1d1e26" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 8}" y="${top + 8}" width="${w - 16}" height="314" fill="${MapScene.mix(c.wall, '#000000', 0.35)}"/>`;
    for (let r = 0; r < 4; r++) {
      const sy = top + 86 + r * 76;
      out += (on ? `<rect x="${x + 10}" y="${sy - 74}" width="${w - 20}" height="6" fill="${c.neon2}" opacity=".6"/>` : '')
        + `<rect x="${x + 8}" y="${sy}" width="${w - 16}" height="6" fill="${c.glass}" opacity=".6"/>`
        + kinds.slice(r * 4, r * 4 + 4).map((k, i) => this.#figure(x + 36 + i * 50, sy, k, c)).join('');
    }
    return out + `<rect x="${x + 8}" y="${top + 8}" width="${w - 16}" height="314" fill="${c.glass}" opacity=".1"/>`
      + `<path d="M${x + 30} ${top + 30} l40 -16 M${x + 30} ${top + 60} l70 -30" stroke="#ffffff40" stroke-width="5" stroke-linecap="round"/>`;
  }

  /** The big figure on a plinth: a hero with a cape, sword raised, under a spotlight. */
  #bigFigure(x, c) {
    const F = HannahWallScene.FLOOR, y = F - 110;
    return (this.lit ? this.softGlow(x, y - 90, 120, 'spot', { opacity: 0.45, color: '#fff6c4' }) : '')
      + `<rect x="${x - 60}" y="${y}" width="120" height="110" rx="4" fill="${c.cover}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x - 70}" y="${y - 10}" width="140" height="14" rx="3" fill="${c.trim}" stroke="#111" stroke-width="1.6"/>`
      + this.text(x, y + 60, '★ LV 99 ★', { size: 16, display: true, fill: '#ffd34e', anchor: 'middle', spacing: 1 })
      + `<path d="M${x - 30} ${y - 10} q-10 -80 10 -110 h40 q20 30 10 110z" fill="#c22a40" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="${x - 20}" y="${y - 120}" width="40" height="60" rx="8" fill="#4767a0" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x - 14} ${y - 60} v50 M${x + 14} ${y - 60} v50" stroke="#2f323d" stroke-width="12"/>`
      + `<circle cx="${x}" cy="${y - 144}" r="24" fill="#f2c9a6" stroke="#111" stroke-width="1.6"/><path d="M${x - 24} ${y - 150} q24 -30 48 0 q-6 -14 -24 -16 q-18 2 -24 16z" fill="#2a1d17"/>`
      + `<circle cx="${x - 8}" cy="${y - 144}" r="2.6" fill="#111"/><circle cx="${x + 8}" cy="${y - 144}" r="2.6" fill="#111"/><path d="M${x - 6} ${y - 134} q6 5 12 0" stroke="#111" stroke-width="1.6" fill="none"/>`
      + `<path d="M${x + 20} ${y - 110} l24 -10" stroke="#f2c9a6" stroke-width="10" stroke-linecap="round"/>`
      + this.anim('twinkle', `<path d="M${x + 44} ${y - 116} L${x + 70} ${y - 200}" stroke="#e9f4ff" stroke-width="6" stroke-linecap="round"/>`, { dur: 2 })
      + `<path d="M${x + 36} ${y - 124} l16 8" stroke="#e0a400" stroke-width="5"/>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    const boxes = [[624, 70, '#c22a40'], [692, 56, '#4767a0'], [634, 50, '#ffd34e']].map(([bx, h, f], i) =>
      `<rect x="${bx}" y="${F - h - (i === 2 ? 70 : 0)}" width="64" height="${h}" rx="2" fill="${f}" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="${bx + 10}" y="${F - h - (i === 2 ? 70 : 0) + 8}" width="44" height="${h - 20}" fill="#e9f4ff" opacity=".5"/>`).join('');
    return [
      this.herShell(c),
      this.ledStrip(c),
      `<rect x="420" y="40" width="260" height="46" rx="10" fill="#15161c" stroke="#111" stroke-width="2"/>`,
      this.lit ? this.anim('glow', this.text(550, 74, 'COLLECTION', { size: 28, display: true, fill: c.neon, anchor: 'middle', spacing: 3 }), { dur: 2.6 })
        : this.text(550, 74, 'COLLECTION', { size: 28, display: true, fill: c.cover, anchor: 'middle', spacing: 3 }),
      this.#cabinet(110, ['knight', 'robot', 'ninja', 'wizard', 'cat', 'mecha', 'dragon', 'archer', 'robot', 'knight', 'cat', 'ninja', 'wizard', 'dragon', 'archer', 'mecha'], c),
      this.#bigFigure(550, c),
      this.#cabinet(770, ['mecha', 'cat', 'archer', 'knight', 'dragon', 'wizard', 'robot', 'ninja', 'cat', 'mecha', 'knight', 'archer', 'ninja', 'robot', 'wizard', 'dragon'], c),
      boxes,
      this.nightVeil()
    ].join('');
  }
}
