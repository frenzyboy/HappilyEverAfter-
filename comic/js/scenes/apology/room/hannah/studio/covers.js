/* Hannah's studio, the back wall: the door back to her bedroom (a button, data-act="exit"), a wall of her covers
   in frames, each with its song's title (StudioCoversWall.SONGS), the couch under them with her guitar leaning on it,
   a gold record for "24M plays", and a whiteboard with her plan for the next cover. */
class StudioCoversWall extends StudioWallScene {
  static label = 'Covers';
  static focus = [150, 1050];   // phones: the door, her covers and the whiteboard
  static alt = 'A wall of her song covers in frames, a couch with her guitar under them, a gold record, a whiteboard with her plan for the next cover, and the door back to her room.';
  /** The songs on her framed covers (from Gab's music folder, comic/voice record/). */
  static SONGS = ['Bugambilya', 'Heather', 'Co-Pilot', 'Syempre', 'The Gift', 'Thinking of You'];

  /** The door back to her room: a button. */
  #door(x, c) {
    const F = HannahWallScene.FLOOR, w = 170, top = F - 320;
    const art = `<rect x="${x - 12}" y="${top - 12}" width="${w + 24}" height="332" fill="${c.foam2}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x}" y="${top}" width="${w}" height="320" fill="${c.cover}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 18}" y="${top + 120}" width="${w - 36}" height="170" rx="4" fill="none" stroke="${c.accent}" stroke-width="3"/>`
      + `<circle cx="${x + w - 20}" cy="${top + 210}" r="7" fill="#e0b440" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${x + 16}" y="${top + 34}" width="${w - 32}" height="54" rx="10" fill="#fff6e8" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + w / 2, top + 58, '‹ Back to', { size: 17, display: true, fill: c.trim, anchor: 'middle', spacing: 1 })
      + this.text(x + w / 2, top + 80, 'her room ♥', { size: 17, display: true, fill: c.trim, anchor: 'middle', spacing: 1 })
      + this.anim('twinkle', this.text(x + w + 26, top + 196, '✦', { size: 22, fill: '#fff27a', anchor: 'middle' }), { dur: 1.6 });
    return this.button('exit', 'Go back to her room', art, { cls: 'svg-hdoor' });
  }

  /** One framed cover: simple cover art (a moon, a heart, notes…) and its song's title. */
  #cover(x, y, i, c) {
    const fills = [c.accent, '#4767a0', '#ffd36e', c.rug, '#4fa36a', '#ff9a6b'], s = 96, cx = x + s / 2, cy = y + s / 2 - 6;
    const art = [
      `<circle cx="${cx + 10}" cy="${cy - 6}" r="22" fill="#fff6c4"/><circle cx="${cx + 20}" cy="${cy - 12}" r="20" fill="${fills[i]}"/>`,
      this.text(cx, cy + 14, '♥', { size: 46, display: true, fill: '#fff6e8', anchor: 'middle' }),
      this.text(cx, cy + 12, '♪♫', { size: 34, display: true, fill: '#3a2a10', anchor: 'middle' }),
      `<path d="M${x + 12} ${cy + 16} q${s / 4 - 6} -30 ${s / 2 - 12} 0 t${s / 2 - 12} 0" stroke="#fff6e8" stroke-width="4" fill="none"/>`,
      `<path d="M${cx} ${cy - 24} l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#fff6c4"/>`,
      `<circle cx="${cx}" cy="${cy}" r="24" fill="#1d1a22"/><circle cx="${cx}" cy="${cy}" r="8" fill="#fff6e8"/>`
    ][i];
    return `<rect x="${x - 6}" y="${y - 6}" width="${s + 12}" height="${s + 12}" fill="#fff6e8" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${fills[i]}" stroke="#111" stroke-width="1.2"/>` + art
      + `<rect x="${x}" y="${y + s - 18}" width="${s}" height="18" fill="#00000066"/>`
      + this.text(cx, y + s - 5, StudioCoversWall.SONGS[i], { size: 11, weight: 700, fill: '#fff', anchor: 'middle' });
  }

  #goldRecord(x, y) {
    return `<rect x="${x - 70}" y="${y - 80}" width="140" height="168" fill="#1d1a22" stroke="#c9a040" stroke-width="7"/>`
      + `<circle cx="${x}" cy="${y - 14}" r="50" fill="#e0b440" stroke="#111" stroke-width="1.6"/>`
      + [40, 32, 24].map(r => `<circle cx="${x}" cy="${y - 14}" r="${r}" fill="none" stroke="#b9922e" stroke-width="1.4"/>`).join('')
      + `<circle cx="${x}" cy="${y - 14}" r="12" fill="#fff6e8"/>`
      + this.anim('twinkle', `<path d="M${x - 26} ${y - 40} l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4z" fill="#fff"/>`, { dur: 2 })
      + this.text(x, y + 60, '24M plays ♪', { size: 15, display: true, fill: '#ffd36e', anchor: 'middle', spacing: 1 });
  }

  #whiteboard(x, y, c) {
    const items = [['✓', 'warm up'], ['✓', 'record'], ['☐', 'mix it'], ['☐', 'post it!']];
    return `<rect x="${x}" y="${y}" width="190" height="150" rx="4" fill="#fbfbf8" stroke="#9a9aa4" stroke-width="6"/>`
      + `<rect x="${x}" y="${y}" width="190" height="150" rx="4" fill="none" stroke="#111" stroke-width="1.4"/>`
      + this.text(x + 95, y + 28, 'Next cover:', { size: 18, display: true, fill: c.trim, anchor: 'middle', spacing: 1 })
      + items.map(([m, t], i) => this.text(x + 26, y + 58 + i * 24, `${m} ${t}`, { size: 16, fill: i < 2 ? '#4fa36a' : '#444', weight: 700 })).join('')
      + `<rect x="${x + 60}" y="${y + 150}" width="70" height="8" rx="3" fill="#9a9aa4"/>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    return [
      this.herShell(c),
      `<ellipse cx="560" cy="${F + 40}" rx="230" ry="30" fill="${c.rug}" stroke="#111" stroke-width="2"/>`,
      this.#door(170, c),
      [0, 1, 2, 3, 4, 5].map(i => this.#cover(410 + (i % 3) * 122, 50 + Math.floor(i / 3) * 118, i, c)).join(''),
      this.couch(460, c),
      this.#goldRecord(890, 150),
      this.#whiteboard(800, 270, c),
      this.plant(1040, c),
      this.nightVeil()
    ].join('');
  }
}
