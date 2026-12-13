/* Gab's gym, the back wall: the boxing corner. A heavy bag swinging on its chain, a speed bag, boxing gloves and a
   jump rope on hooks, a blue mat, a pull-up bar, and a "ONE MORE ROUND" poster. */
class GymBoxingWall extends GymWallScene {
  static label = 'Boxing';
  static focus = [100, 1000];   // phones: the bag, the gloves and the pull-up bar
  static alt = 'The boxing corner: a heavy bag on a chain, a speed bag, boxing gloves and a jump rope on hooks, a mat and a pull-up bar.';

  #heavyBag(x, c) {
    const F = HannahWallScene.FLOOR;
    const bag = `<path d="M${x} 70 V110" stroke="#888" stroke-width="4" stroke-dasharray="6 4"/>`
      + `<path d="M${x} 110 l-30 30 M${x} 110 l30 30" stroke="#888" stroke-width="3"/>`
      + `<rect x="${x - 46}" y="140" width="92" height="230" rx="30" fill="#c22a40" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x - 46} 180 h92 M${x - 46} 330 h92" stroke="#00000040" stroke-width="6"/>`
      + `<path d="M${x - 30} 160 v190" stroke="#ffffff30" stroke-width="10" stroke-linecap="round"/>`;
    return `<rect x="${x - 60}" y="60" width="120" height="12" fill="${c.iron}"/>`
      + this.anim('sway', bag, { dur: 2.2, origin: [x, 70] })
      + `<ellipse cx="${x}" cy="${F + 30}" rx="60" ry="10" fill="#00000040"/>`;
  }

  #speedBag(x, c) {
    return `<rect x="${x - 70}" y="130" width="140" height="18" rx="4" fill="${c.wood}" stroke="#111" stroke-width="1.6"/><path d="M${x - 60} 148 V200 M${x + 60} 148 V200" stroke="${c.iron}" stroke-width="6"/>`
      + this.anim('bob', `<path d="M${x} 148 v10"/><ellipse cx="${x}" cy="182" rx="20" ry="26" fill="#e0a400" stroke="#111" stroke-width="1.6"/>`, { dur: 0.4 });
  }

  /** A boxing glove hanging from a hook at (x, y), facing k (1 or -1). */
  #glove(x, y, fill, k) {
    return `<path d="M${x} ${y} v14" stroke="#ddd" stroke-width="2"/>`
      + `<g transform="translate(${x} ${y + 14}) scale(${k} 1)"><path d="M-18 0 q-6 30 4 54 h30 q12 -24 4 -48 q-4 -14 -20 -10 q-10 -8 -18 4z" fill="${fill}" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="-14" y="54" width="30" height="14" rx="3" fill="#fff" stroke="#111" stroke-width="1.2"/><path d="M16 14 q8 8 2 20" stroke="#111" stroke-width="1.4" fill="none"/></g>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    return [
      this.gymShell(c),
      `<ellipse cx="420" cy="${F + 60}" rx="300" ry="34" fill="${c.pad}" stroke="#111" stroke-width="2"/>`,
      // the pull-up bar
      `<path d="M100 100 h200" stroke="#b9bec6" stroke-width="8" stroke-linecap="round"/><path d="M110 70 v34 M290 70 v34" stroke="${c.iron}" stroke-width="10"/>`,
      // the poster
      `<rect x="120" y="170" width="160" height="110" fill="${c.iron}" stroke="#111" stroke-width="2"/>`,
      this.text(200, 214, 'ONE MORE', { size: 26, display: true, fill: '#fff', anchor: 'middle', spacing: 2 }),
      this.text(200, 248, 'ROUND', { size: 32, display: true, fill: c.stripe, anchor: 'middle', spacing: 3 }),
      this.#heavyBag(460, c),
      this.#speedBag(700, c),
      // gloves and a jump rope on hooks
      `<path d="M820 200 h150" stroke="${c.wood}" stroke-width="10" stroke-linecap="round"/>`,
      this.#glove(850, 204, '#c22a40', 1), this.#glove(900, 204, '#c22a40', -1),
      `<path d="M950 204 q-26 80 0 150 q26 -70 0 -150" fill="none" stroke="${c.accent}" stroke-width="4"/><rect x="944" y="350" width="12" height="30" rx="4" fill="#222"/>`,
      this.kettlebell(860, c, 0.7), this.bottle(1000, F, c),
      this.nightVeil()
    ].join('');
  }
}
