/* Gab's game room, the right wall: the arcade corner. An arcade cabinet ("PRESS START" blinking, a joystick and
   buttons), a beanbag, a "PLAYER 1" neon sign, two game posters (made up: "LEVEL UP", "GG"), and the door back to
   his room (a button, data-act="exit"). */
class GameArcadeWall extends GameWallScene {
  static label = 'Arcade';
  static focus = [100, 1000];   // phones: the door, the arcade and the beanbag
  static alt = 'The arcade corner: an arcade cabinet saying PRESS START, a beanbag, game posters, a PLAYER 1 neon sign and the door back to his room.';

  /** The door back to his room: a button. */
  #door(x, c) {
    const F = HannahWallScene.FLOOR, w = 170, top = F - 320;
    const art = `<rect x="${x - 12}" y="${top - 12}" width="${w + 24}" height="332" fill="#15161c" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x}" y="${top}" width="${w}" height="320" fill="#7a5a44" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 18}" y="${top + 120}" width="${w - 36}" height="170" rx="3" fill="none" stroke="#5e4433" stroke-width="3"/>`
      + `<circle cx="${x + w - 20}" cy="${top + 200}" r="7" fill="#e0a400" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${x + 16}" y="${top + 34}" width="${w - 32}" height="54" rx="10" fill="#f4e4c1" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + w / 2, top + 58, '‹ Back to', { size: 17, display: true, fill: '#3a2a24', anchor: 'middle', spacing: 1 })
      + this.text(x + w / 2, top + 80, 'my room', { size: 17, display: true, fill: '#3a2a24', anchor: 'middle', spacing: 1 })
      + this.anim('twinkle', this.text(x + w + 26, top + 196, '✦', { size: 22, fill: '#fff27a', anchor: 'middle' }), { dur: 1.6 });
    return this.button('exit', 'Go back to my room', art, { cls: 'svg-hdoor' });
  }

  #arcade(x, c) {
    const F = HannahWallScene.FLOOR, on = this.lit;
    return `<path d="M${x} ${F} V${F - 330} h150 V${F - 200} l-20 40 V${F}z" fill="${c.trim}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 8}" y="${F - 322}" width="134" height="34" rx="4" fill="#15161c"/>`
      + this.text(x + 75, F - 298, 'ARCADE', { size: 22, display: true, fill: on ? '#ffd34e' : '#8a8a8a', anchor: 'middle', spacing: 3 })
      + `<rect x="${x + 14}" y="${F - 278}" width="122" height="92" rx="6" fill="#111"/>`
      + `<rect x="${x + 20}" y="${F - 272}" width="110" height="80" rx="3" fill="#1d2a5a"/>`
      + this.text(x + 75, F - 250, '★ HI 9999 ★', { size: 11, weight: 700, fill: '#ff6fd8', anchor: 'middle' })
      + `<path d="M${x + 50} ${F - 214} l10 -18 l10 18 l-10 -5z" fill="#ffd34e" stroke="#111" stroke-width="1"/>`
      + [0, 1, 2].map(i => `<rect x="${x + 82 + i * 14}" y="${F - 236 + (i % 2) * 6}" width="10" height="7" rx="2" fill="#4fd36a"/>`).join('')
      + this.anim('blink', this.text(x + 75, F - 202, 'PRESS START', { size: 12, display: true, fill: '#fff', anchor: 'middle', spacing: 1 }), { dur: 1 })
      + `<path d="M${x} ${F - 176} h150 l-10 30 h-140z" fill="${MapScene.mix(c.trim, '#111111', 0.3)}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 40} ${F - 160} v-16" stroke="#222" stroke-width="4"/><circle cx="${x + 40}" cy="${F - 178}" r="7" fill="#ff6f61" stroke="#111"/>`
      + [0, 1, 2].map(i => `<circle cx="${x + 80 + i * 18}" cy="${F - 162}" r="6" fill="${[c.neon2, '#ffd34e', c.neon][i]}" stroke="#111"/>`).join('');
  }

  /** A made-up game poster at (x, y): words and a simple picture. */
  #poster(x, y, words, c, kind) {
    const pic = kind === 'up'
      ? `<path d="M${x + 20} ${y + 120} l30 -40 l20 20 l30 -50" stroke="#ffd34e" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${x + 96} ${y + 50} l12 -4 l-2 14z" fill="#ffd34e"/>`
      : this.controller(x + 60, y + 90, c.neon2);
    return `<rect x="${x}" y="${y}" width="120" height="160" fill="#15161c" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 6}" y="${y + 6}" width="108" height="148" fill="${kind === 'up' ? '#3a2f7b' : '#5a1d40'}"/>` + pic
      + this.text(x + 60, y + 36, words, { size: 24, display: true, fill: '#fff', anchor: 'middle', spacing: 2 });
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    return [
      this.herShell(c),
      this.ledStrip(c),
      this.#door(150, c),
      this.#poster(400, 120, 'LEVEL UP', c, 'up'),
      this.lit ? this.anim('glow', this.text(650, 110, 'PLAYER 1', { size: 34, display: true, fill: c.neon2, anchor: 'middle', spacing: 3 }), { dur: 2.4 })
        : this.text(650, 110, 'PLAYER 1', { size: 34, display: true, fill: c.cover, anchor: 'middle', spacing: 3 }),
      this.#arcade(780, c),
      this.#poster(560, 150, 'GG', c, 'gg'),
      `<ellipse cx="560" cy="${F + 36}" rx="200" ry="26" fill="${c.rug}" stroke="#111" stroke-width="2"/>`,
      `<path d="M470 ${F + 26} q-10 -70 40 -96 q44 -20 88 6 q40 30 30 90 q-80 22 -158 0z" fill="${c.neon}" stroke="#111" stroke-width="2"/>`,
      this.controller(560, F - 20, '#1d1e26', 10),
      this.nightVeil()
    ].join('');
  }
}
