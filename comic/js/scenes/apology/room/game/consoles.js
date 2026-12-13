/* Gab's game room, the left wall: his consoles on display. A big TV on a low media cabinet (a racing game on it),
   three consoles in the cabinet (made-up shapes: a tall white one, a black box, a little retro one with cartridges),
   a handheld on a stand, controllers in a row on a wall rack, and a shelf of game cases. */
class GameConsolesWall extends GameWallScene {
  static label = 'Consoles';
  static focus = [120, 980];   // phones: the TV, the consoles and the controllers
  static alt = 'His consoles on display: a big TV on a media cabinet, three consoles and a handheld, controllers on a wall rack and a shelf of game cases.';

  #tv(x, y, w, h, c) {
    const clip = this.uid('tv');
    const race = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7cc0ff"/><rect x="${x}" y="${y + h * 0.55}" width="${w}" height="${h * 0.45}" fill="#4fbf6a"/>`
      + `<path d="M${x + w * 0.42} ${y + h * 0.55} L${x + w * 0.2} ${y + h} H${x + w * 0.8} L${x + w * 0.58} ${y + h * 0.55}z" fill="#555a66"/>`
      + `<path d="M${x + w / 2} ${y + h * 0.6} V${y + h}" stroke="#fff" stroke-width="3" stroke-dasharray="10 10"/>`
      + this.anim('buzz', `<rect x="${x + w / 2 - 20}" y="${y + h * 0.74}" width="40" height="22" rx="6" fill="#ff6f61" stroke="#111" stroke-width="1.4"/>`, { dur: 0.3 });
    return `<rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="6" fill="#15161c" stroke="#111" stroke-width="2"/>`
      + `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${clip})">${race}</g>`;
  }

  /** The low media cabinet, x to x + 420, with three consoles in its open shelves. */
  #cabinet(x, c) {
    const F = HannahWallScene.FLOOR, top = F - 110, w = 420;
    const white = `<rect x="${x + 30}" y="${top + 18}" width="46" height="80" rx="6" fill="#f4f4f6" stroke="#111" stroke-width="1.6"/><path d="M${x + 53} ${top + 22} v72" stroke="#c9cdd6" stroke-width="2"/>`
      + this.anim('glow', `<circle cx="${x + 53}" cy="${top + 90}" r="2.4" fill="${c.neon2}"/>`, { dur: 2 });
    const black = `<rect x="${x + 150}" y="${top + 56}" width="120" height="40" rx="4" fill="#1d1e26" stroke="#111" stroke-width="1.6"/><path d="M${x + 160} ${top + 70} h100" stroke="#333" stroke-width="2"/>`
      + `<circle cx="${x + 256}" cy="${top + 86}" r="2.4" fill="#4fd36a"/>`;
    const retro = `<rect x="${x + 310}" y="${top + 64}" width="80" height="32" rx="4" fill="#9a9aa4" stroke="#111" stroke-width="1.6"/><rect x="${x + 328}" y="${top + 50}" width="44" height="18" rx="2" fill="${c.accent}" stroke="#111" stroke-width="1.4"/>`
      + [0, 1, 2].map(i => `<rect x="${x + 300 + i * 30}" y="${top + 20}" width="26" height="22" rx="2" fill="${['#ff6f61', '#4767a0', '#ffd34e'][i]}" stroke="#111" stroke-width="1.2"/>`).join('');
    return `<rect x="${x}" y="${top}" width="${w}" height="110" rx="6" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 10}" y="${top + 10}" width="${w - 20}" height="90" rx="3" fill="${MapScene.mix(c.wood, '#111111', 0.4)}"/>`
      + `<path d="M${x + 110} ${top + 10} V${top + 100} M${x + 290} ${top + 10} V${top + 100}" stroke="${c.wood}" stroke-width="6"/>`
      + white + black + retro;
  }

  /** A handheld console on a little stand at x on the surface y. */
  #handheld(x, y, c) {
    return `<path d="M${x - 14} ${y} l8 -10 h12 l8 10" fill="#222"/>`
      + `<rect x="${x - 40}" y="${y - 52}" width="80" height="40" rx="12" fill="${c.trim}" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="${x - 20}" y="${y - 46}" width="40" height="28" rx="2" fill="#7cc0ff"/>`
      + `<circle cx="${x - 30}" cy="${y - 32}" r="4" fill="#111"/><circle cx="${x + 30}" cy="${y - 34}" r="3" fill="#ff6f61"/>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    const rack = `<rect x="770" y="196" width="230" height="10" rx="3" fill="${c.wood}" stroke="#111" stroke-width="1.4"/>`
      + ['#f4f4f6', '#1d1e26', c.accent].map((f, i) => this.controller(810 + i * 76, 186, f, -6 + i * 6)).join('');
    const cases = `<rect x="780" y="300" width="210" height="10" rx="3" fill="${c.wood}" stroke="#111" stroke-width="1.4"/>`
      + Array.from({ length: 11 }, (_, i) => `<rect x="${788 + i * 18}" y="${248 + (i % 3) * 3}" width="14" height="${52 - (i % 3) * 3}" fill="${[c.neon, '#4767a0', '#ffd34e', '#4fa36a', '#ff6f61', c.neon2][i % 6]}" stroke="#111" stroke-width="1"/>`).join('');
    return [
      this.herShell(c),
      this.ledStrip(c),
      this.#tv(220, 90, 400, 230, c),
      this.#cabinet(210, c),
      `<rect x="650" y="${F - 110}" width="110" height="110" rx="4" fill="${c.wood}" stroke="#111" stroke-width="2"/>`,
      this.#handheld(705, F - 110, c),
      rack, cases,
      this.plant(1040, c),
      this.nightVeil()
    ].join('');
  }
}
