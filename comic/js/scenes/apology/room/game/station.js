/* Gab's game room, the front wall: his gaming PC. A wide curved monitor (a made-up game: hills, a castle, a health
   bar), a glass tower with RGB fans spinning, an RGB keyboard and a mouse on a big pad, his headset on a stand, the
   gaming chair, hex light panels and an LED strip. (His work computer is in his room.) */
class GameStationWall extends GameWallScene {
  static label = 'Gaming PC';
  static focus = [150, 960];   // phones: the desk, the tower and the chair
  static alt = 'His gaming PC: a wide curved monitor with a game on it, a glass tower with glowing fans, an RGB keyboard, a headset on a stand and a gaming chair.';

  #monitor(x, y, w, h, c) {
    const clip = this.uid('game');
    const game = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5aa8f0"/>`
      + `<path d="M${x} ${y + h * 0.7} q${w * 0.2} -50 ${w * 0.4} 0 t${w * 0.6} -10 V${y + h} H${x}z" fill="#4fbf6a"/>`
      + `<rect x="${x + w * 0.62}" y="${y + h * 0.28}" width="60" height="56" fill="#b9b2c8" stroke="#111"/><path d="M${x + w * 0.62} ${y + h * 0.28} l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14" fill="#b9b2c8" stroke="#111"/>`
      + this.anim('bob', `<circle cx="${x + w * 0.3}" cy="${y + h * 0.62}" r="12" fill="#ffd34e" stroke="#111" stroke-width="1.4"/><circle cx="${x + w * 0.3 + 4}" cy="${y + h * 0.6}" r="2" fill="#111"/>`, { dur: 0.8 })
      + `<rect x="${x + 12}" y="${y + 12}" width="120" height="12" rx="3" fill="#111" opacity=".6"/><rect x="${x + 14}" y="${y + 14}" width="84" height="8" rx="2" fill="#4fd36a"/>`
      + this.text(x + w - 14, y + 24, 'LV 42', { size: 14, display: true, fill: '#fff', anchor: 'end', spacing: 1 });
    return `<path d="M${x - 10} ${y - 8} Q${x + w / 2} ${y - 22} ${x + w + 10} ${y - 8} V${y + h + 8} Q${x + w / 2} ${y + h - 6} ${x - 10} ${y + h + 8}z" fill="#15161c" stroke="#111" stroke-width="2"/>`
      + `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath></defs><g clip-path="url(#${clip})">${game}</g>`
      + `<rect x="${x + w / 2 - 10}" y="${y + h + 6}" width="20" height="28" fill="#15161c"/><rect x="${x + w / 2 - 60}" y="${y + h + 30}" width="120" height="8" rx="4" fill="#15161c"/>`;
  }

  /** A glass PC tower with three RGB fans spinning. */
  #tower(x, c) {
    const F = HannahWallScene.FLOOR, top = F - 200, on = this.lit;
    const fan = (fy, col) => `<circle cx="${x + 50}" cy="${fy}" r="24" fill="#111" stroke="${on ? col : '#555'}" stroke-width="4"/>`
      + this.anim('spin', `<path d="M${x + 50} ${fy} l0 -18 q10 6 0 18 l16 8 q-12 4 -16 -8 l-14 10 q0 -12 14 -10z" fill="${on ? col : '#666'}" opacity=".8"/>`, { dur: 1.2, origin: [x + 50, fy] });
    return `<rect x="${x}" y="${top}" width="100" height="200" rx="6" fill="#1d1e26" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 8}" y="${top + 8}" width="84" height="184" rx="4" fill="${c.glass}" opacity=".12"/>`
      + fan(top + 40, c.neon) + fan(top + 100, c.neon2) + fan(top + 160, c.trim);
  }

  #headset(x, y, c) {
    return `<path d="M${x} ${y} V${y - 70} M${x - 20} ${y} h40" stroke="#222" stroke-width="5"/>`
      + `<path d="M${x - 26} ${y - 40} v-20 a26 26 0 0 1 52 0 v20" fill="none" stroke="#111" stroke-width="8"/>`
      + [-1, 1].map(k => `<rect x="${x + k * 26 - 9}" y="${y - 52}" width="18" height="26" rx="8" fill="#26212e" stroke="${c.neon}" stroke-width="2"/>`).join('');
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR, top = F - 130;
    const keys = Array.from({ length: 30 }, (_, i) => `<rect x="${404 + (i % 15) * 12}" y="${top - 14 + Math.floor(i / 15) * 7}" width="10" height="5" rx="1" fill="${this.lit ? [c.neon, c.neon2, c.trim][i % 3] : '#555'}"/>`).join('');
    return [
      this.herShell(c),
      this.ledStrip(c),
      this.hexes(180, 90, [[0, 0], [1, 0], [0, 1], [2, 1]], c),
      this.hexes(900, 80, [[0, 0], [1, 0], [1, 1]], c),
      this.#monitor(330, 120, 400, 180, c),
      // the desk, the keyboard and mouse on a big pad
      `<rect x="240" y="${top}" width="620" height="16" rx="4" fill="#1d1e26" stroke="#111" stroke-width="2"/>`,
      `<path d="M258 ${top + 16} V${F} M842 ${top + 16} V${F}" stroke="#15161c" stroke-width="12"/>`,
      `<rect x="380" y="${top - 18}" width="340" height="20" rx="4" fill="#2a2c3d" stroke="#111" stroke-width="1.4"/>`,
      `<rect x="398" y="${top - 18}" width="186" height="18" rx="3" fill="#15161c"/>`, keys,
      `<ellipse cx="650" cy="${top - 8}" rx="12" ry="8" fill="#15161c" stroke="${c.neon2}" stroke-width="1.6"/>`,
      this.#headset(790, top, c),
      this.#tower(890, c),
      this.gamingChair(560, c),
      this.nightVeil()
    ].join('');
  }
}
