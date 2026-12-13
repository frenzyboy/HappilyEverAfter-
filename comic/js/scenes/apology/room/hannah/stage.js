/* Hannah's room, the front wall: her music corner. From the left: a comfy couch (Hannah on it with her guitar,
   singing, when she's well (status 'healthy'); else the guitar stands against it), a framed record over it; a karaoke
   speaker (lyrics scrolling on it) and her little stage: a round rug, the microphone on its stand and a ring light,
   fairy lights and a "Sing your heart out ♪" sign over it; then an upright piano with sheet music, a metronome, song
   books and a little plant on top, its bench in front; pink headphones on a hook and an ON AIR light that glows when
   the lights are on. Kept compact (couch to piano, 20–920) so a phone shows all of it. */
class HannahStageWall extends HannahWallScene {
  static label = 'Stage';
  static focus = [20, 920];    // phones: couch, stage and piano
  static alt = "Hannah's music corner: a couch with her guitar, a microphone on a stand and a ring light on a round rug "
    + 'between karaoke speakers, an upright piano, a framed record and a sign that says "Sing your heart out".';
  /** She's here when she's well (on the couch with her guitar); when sick she's in bed (the Window wall). */
  static hasHer(status) { return status !== 'sick'; }
  static note(status) { return status === 'sick' ? '' : 'Hannah is home, singing with her guitar ♪'; }

  get here() { return HannahStageWall.hasHer(this.args.status); }

  #onAir(x, y) {
    const on = this.lit;
    return (on ? this.softGlow(x, y, 70, 'onair', { opacity: 0.45 }) : '')
      + `<rect x="${x - 54}" y="${y - 20}" width="108" height="40" rx="8" fill="${on ? '#ff3b4f' : '#6a3a40'}" stroke="#111" stroke-width="2"/>`
      + this.text(x, y + 9, 'ON AIR', { size: 24, display: true, fill: on ? '#fff' : '#b9a0a4', anchor: 'middle', spacing: 2 });
  }

  /** The couch, x to x + 270: back and seat cushions, round arms, a heart pillow. Hannah on it with her guitar, or the guitar alone. */
  #couch(x, c) {
    const F = HannahWallScene.FLOOR, w = 270, seat = F - 74, fill = MapScene.mix(c.trim, '#ffffff', 0.35), dark = MapScene.mix(c.trim, '#111111', 0.15);
    const back = `<rect x="${x + 14}" y="${F - 170}" width="${w - 28}" height="110" rx="26" fill="${fill}" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x + w / 2} ${F - 160} V${F - 76}" stroke="${dark}" stroke-width="2"/>`;
    const front = `<rect x="${x + 10}" y="${seat}" width="${w - 20}" height="40" rx="12" fill="${fill}" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x + w / 2} ${seat + 4} V${seat + 36}" stroke="${dark}" stroke-width="2"/>`
      + `<rect x="${x + 6}" y="${seat + 36}" width="${w - 12}" height="22" rx="6" fill="${dark}" stroke="#111" stroke-width="2"/>`
      + [x + 24, x + w - 32].map(lx => `<rect x="${lx}" y="${F - 16}" width="8" height="16" fill="#3a2a20"/>`).join('')
      + [x, x + w - 40].map(ax => `<rect x="${ax}" y="${F - 120}" width="40" height="84" rx="18" fill="${fill}" stroke="#111" stroke-width="2"/>`).join('');
    const pillow = `<path d="M${x + 222} ${seat - 2} c-18 -14 -30 -30 -16 -40 c8 -6 16 -2 16 6 c0 -8 8 -12 16 -6 c14 10 2 26 -16 40z" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`;
    if (!this.here)   // the guitar stands against the couch, waiting for her
      return back + front + pillow + this.guitar(x + 150, F - 36, c, { rotate: -12, scale: 0.95 });
    // Hannah on the couch, the guitar across her lap, singing: notes drift up
    const px = x + 70, py = F - 214, s = 1.2;
    const her = this.anim('sway', this.person('hannah', { x: px, y: py, scale: s, face: 'laugh', blush: true })
      + this.guitar(x + 120, seat - 6, c, { rotate: 62, scale: 0.92 })
      + `<circle cx="${x + 118}" cy="${seat - 14}" r="9" style="fill:var(--skin, #f2c9a8)" stroke="#00000030"/>`, { dur: 3 });
    const notes = ['♪', '♫', '♪', '♫'].map((n, i) => this.anim('float',
      this.text(px + 30 + i * 30, py - 4, n, { size: 26, display: true, fill: c.accent, anchor: 'middle' }), { dur: 3.2, delay: i * 0.8 })).join('');
    return back + her + front + pillow + notes;
  }

  /** An upright piano, x to x + 220, with its bench; sheet music, a metronome, song books and a plant on top. */
  #piano(x, c) {
    const F = HannahWallScene.FLOOR, w = 220, top = F - 190, keysY = F - 104;
    const wood = MapScene.mix(c.wood, '#1a1016', 0.55), shine = MapScene.mix(wood, '#ffffff', 0.18);
    const whites = Array.from({ length: 14 }, (_, i) => `<rect x="${x + 12 + i * 14}" y="${keysY}" width="14" height="26" fill="#fffdf6" stroke="#111" stroke-width=".8"/>`).join('');
    const blacks = Array.from({ length: 13 }, (_, i) => [2, 6].includes(i % 7) ? '' : `<rect x="${x + 22 + i * 14}" y="${keysY}" width="8" height="15" fill="#111"/>`).join('');
    const sheet = `<rect x="${x + 70}" y="${keysY - 58}" width="80" height="50" fill="#fffdf6" stroke="#111" stroke-width="1.2"/>`
      + [0, 1, 2].map(l => `<path d="M${x + 76} ${keysY - 48 + l * 14} h68" stroke="#888" stroke-width="1"/>`).join('')
      + [[86, -46], [100, -38], [116, -30], [130, -42]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${keysY + dy}" r="2.6" fill="#222"/>`).join('');
    const mx = x + 186, metronome = `<path d="M${mx - 14} ${top} L${mx - 6} ${top - 44} h12 L${mx + 14} ${top}z" fill="${shine}" stroke="#111" stroke-width="1.4"/>`
      + this.anim('sway', `<path d="M${mx} ${top - 6} L${mx} ${top - 40}" stroke="#e0b440" stroke-width="2.4" stroke-linecap="round"/>`, { dur: 1.2, origin: [mx, top - 6] });
    return `<rect x="${x}" y="${top}" width="${w}" height="${F - 12 - top}" rx="6" fill="${wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x - 6}" y="${top - 8}" width="${w + 12}" height="12" rx="3" fill="${shine}" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="${x + 16}" y="${top + 16}" width="${w - 32}" height="50" rx="4" fill="${shine}" stroke="#111" stroke-width="1"/>`
      + `<rect x="${x + 4}" y="${keysY - 8}" width="${w - 8}" height="10" fill="${shine}" stroke="#111" stroke-width="1.2"/>`
      + whites + blacks + sheet
      + `<rect x="${x + 8}" y="${keysY + 26}" width="${w - 16}" height="56" rx="3" fill="${wood}" stroke="#111" stroke-width="1.2"/>`
      + [x + 14, x + w - 22].map(lx => `<rect x="${lx}" y="${F - 12}" width="8" height="12" fill="#111"/>`).join('')
      + `<path d="M${x + 96} ${F - 6} h10 M${x + 114} ${F - 6} h10" stroke="#e0b440" stroke-width="3" stroke-linecap="round"/>`
      + this.songBooks(x + 44, c, top - 8) + metronome
      + this.plant(x + 130, c, { y: top - 8, scale: 0.55 })
      // the bench
      + `<rect x="${x + 50}" y="${F - 48}" width="120" height="14" rx="4" fill="${shine}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 60} ${F - 34} V${F + 18} M${x + 160} ${F - 34} V${F + 18}" stroke="${wood}" stroke-width="7"/>`;
  }

  draw() {
    const c = this.colors;
    // couch (20–290) | speaker and the stage (300–680) | piano (690–910); ON AIR, headphones and a plant past it
    return [
      this.herShell(c, [[90, 110, 8], [430, 250, -10], [660, 260, 12], [1060, 300, -6]]),
      this.fairy(300, 900, 46),
      this.vinyl(155, 140, c),
      this.sign(545, 190, 'Sing your heart out ♪', c),
      this.#onAir(800, 118),
      this.headphones(990, 200, c),
      this.#couch(20, c),
      this.speaker(300, c),
      this.stage(490, c),
      this.#piano(690, c),
      this.plant(1010, c),
      this.nightVeil()
    ].join('');
  }
}
