/* Hannah's studio, the right wall: her instruments. A neon "Hannah's Studio ♪" sign (lit at night or in full
   colour), a cajón (box drum), a ukulele on wall hooks, her pink electric guitar on a stand, a keyboard on an X stand,
   an amp (its cable runs to the guitar) and a record player on a low cabinet of records. (Her acoustic guitar leans
   on the couch, Covers wall.) */
class StudioInstrumentsWall extends StudioWallScene {
  static label = 'Instruments';
  static focus = [120, 1000];   // phones: all the instruments
  static alt = "Her instruments: a pink guitar on a stand, a ukulele on the wall, a keyboard, an amp, a box drum, a record player and a neon sign that says Hannah's Studio.";

  #neon(x, y, c) {
    const on = this.lit, col = on ? '#ff8fb1' : '#8a7a84';
    return (on ? this.softGlow(x, y - 8, 170, 'neon', { opacity: 0.35, color: '#ff6f8f' }) : '')
      + this.text(x, y, "Hannah's Studio ♪", { size: 46, display: true, fill: 'none', anchor: 'middle', spacing: 2 }).replace('fill="none"', `fill="none" stroke="${col}" stroke-width="2.4"`)
      + (on ? this.anim('flicker', this.text(x, y, "Hannah's Studio ♪", { size: 46, display: true, fill: '#ffe3ee', anchor: 'middle', spacing: 2 }), { dur: 4 }) : '');
  }

  /** A guitar stand (an A frame) on the floor at x. */
  #stand(x) {
    const F = HannahWallScene.FLOOR;
    return `<path d="M${x - 26} ${F} L${x} ${F - 60} L${x + 26} ${F} M${x - 22} ${F - 40} h44" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }

  #keyboard(x, c) {
    const F = HannahWallScene.FLOOR, y = F - 110, w = 240;
    const whites = Array.from({ length: 16 }, (_, i) => `<rect x="${x + 10 + i * 14}" y="${y + 16}" width="14" height="22" fill="#fffdf6" stroke="#111" stroke-width=".8"/>`).join('');
    const blacks = Array.from({ length: 15 }, (_, i) => [2, 6].includes(i % 7) ? '' : `<rect x="${x + 20 + i * 14}" y="${y + 16}" width="8" height="13" fill="#111"/>`).join('');
    return `<path d="M${x + 50} ${y + 44} L${x + w - 50} ${F} M${x + w - 50} ${y + 44} L${x + 50} ${F}" stroke="#222" stroke-width="6"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="44" rx="6" fill="#26212e" stroke="#111" stroke-width="2"/>`
      + whites + blacks
      + [0, 1, 2, 3].map(i => `<circle cx="${x + 20 + i * 18}" cy="${y + 8}" r="3.5" fill="${c.accent}"/>`).join('')
      + `<rect x="${x + w - 60}" y="${y + 3}" width="44" height="10" rx="2" fill="#9cff9a" opacity=".8"/>`;
  }

  #amp(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<rect x="${x}" y="${F - 120}" width="130" height="120" rx="8" fill="#26212e" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 10}" y="${F - 110}" width="110" height="22" rx="3" fill="#d9c9a0" stroke="#111" stroke-width="1.2"/>`
      + [0, 1, 2, 3, 4].map(i => `<circle cx="${x + 22 + i * 22}" cy="${F - 99}" r="5" fill="#222"/>`).join('')
      + `<rect x="${x + 12}" y="${F - 80}" width="106" height="70" rx="4" fill="#3a3346" stroke="#111" stroke-width="1.2"/>`
      + Array.from({ length: 6 }, (_, i) => `<path d="M${x + 16} ${F - 72 + i * 11} h98" stroke="#26212e" stroke-width="3"/>`).join('')
      + this.text(x + 65, F - 40, 'AMP', { size: 18, display: true, fill: c.accent, anchor: 'middle', spacing: 2 });
  }

  #cajon(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<rect x="${x}" y="${F - 90}" width="70" height="90" rx="4" fill="${MapScene.mix(c.wood, '#ffcc88', 0.3)}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 6}" y="${F - 84}" width="58" height="78" rx="3" fill="none" stroke="${MapScene.mix(c.wood, '#111111', 0.3)}" stroke-width="2"/>`
      + `<circle cx="${x + 35}" cy="${F - 34}" r="10" fill="#2a1d14"/>`;
  }

  /** A record player on a low cabinet of records, x to x + 140. */
  #records(x, c) {
    const F = HannahWallScene.FLOOR, top = F - 90;
    const spines = [c.accent, '#4767a0', '#ffd36e', c.trim, '#4fa36a', '#ff9a6b', c.rug, '#222'];
    return `<rect x="${x}" y="${top}" width="140" height="90" rx="4" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 8}" y="${top + 10}" width="124" height="72" fill="${MapScene.mix(c.wood, '#111111', 0.35)}"/>`
      + spines.map((f, i) => `<rect x="${x + 12 + i * 15}" y="${top + 16 + (i % 3) * 2}" width="12" height="${64 - (i % 3) * 2}" fill="${f}" stroke="#111" stroke-width=".8"/>`).join('')
      + `<rect x="${x + 6}" y="${top - 26}" width="128" height="26" rx="4" fill="#26212e" stroke="#111" stroke-width="1.6"/>`
      + `<ellipse cx="${x + 56}" cy="${top - 26}" rx="44" ry="9" fill="#1d1a22" stroke="#111" stroke-width="1.4"/>`
      + `<ellipse cx="${x + 56}" cy="${top - 26}" rx="12" ry="3" fill="${c.accent}"/>`
      + `<path d="M${x + 118} ${top - 30} L${x + 108} ${top - 40} L${x + 80} ${top - 28}" stroke="#d9d6de" stroke-width="3" fill="none" stroke-linecap="round"/>`
      + this.anim('float', this.text(x + 56, top - 50, '♪', { size: 22, display: true, fill: c.accent, anchor: 'middle' }), { dur: 3 });
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR, pink = { ...c, wood: c.accent };
    return [
      this.herShell(c),
      this.foam(40, 150, 3, 4, c),
      this.#neon(560, 110, c),
      // the ukulele on wall hooks
      `<rect x="330" y="196" width="16" height="8" rx="2" fill="#222"/>`,
      this.guitar(338, 300, c, { scale: 0.55 }),
      this.#cajon(185, c),
      this.#stand(430), this.guitar(430, F - 54, pink, { rotate: 6 }),
      this.#keyboard(500, c),
      this.#amp(780, c),
      `<path d="M450 ${F - 30} q120 60 330 10" stroke="#222" stroke-width="3" fill="none"/>`,
      this.#records(930, c),
      ['♪', '♫', '♪'].map((n, i) => this.anim('float', this.text(600 + i * 50, 300, n, { size: 26, display: true, fill: c.accent, anchor: 'middle' }), { dur: 3.4, delay: i * 1.1 })).join(''),
      this.nightVeil()
    ].join('');
  }
}
