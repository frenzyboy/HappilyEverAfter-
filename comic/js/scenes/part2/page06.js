/* Part 2 · Searching — Page 6 (title page)
   His hand over the mouse, the cursor on JOIN COMMUNITY. His grey routine pinned on the wall. */

class JoinCommunityTitleScene extends Scene {
  static sound = 'ding';
  static size = [480, 320];

  /** The routine from Part 1, pinned to the wall like a calendar. */
  pinnedRoutine(x, y) {
    let out = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const px = x + c * 34, py = y + r * 30;
        out += `<rect x="${px}" y="${py}" width="28" height="24" fill="#5b616d" stroke="#2a2d35" stroke-width="1.5"/>`
          + `<circle cx="${px + 9}" cy="${py + 11}" r="4" fill="#8e99a8"/><rect x="${px + 15}" y="${py + 14}" width="9" height="6" fill="#8e99a8"/>`
          + `<circle cx="${px + 14}" cy="${py + 2}" r="2" fill="#2a2d35"/>`;
      }
    }
    return out;
  }

  draw() {
    const { kicker = '', title = '' } = this.args;
    return [
      this.bg(),
      this.pinnedRoutine(24, 116),
      this.clock(210, 132, 18),
      this.anim('fade', this.text(240, 36, kicker, { size: 15, weight: 700, fill: '#c9ced8', anchor: 'middle', spacing: 3 }), { delay: 0.2, once: true }),
      this.anim('drop', `<text x="240" y="82" font-size="50" class="display sfx" fill="#fff" text-anchor="middle" style="stroke:#111;letter-spacing:3px">${Svg.esc(title)}</text>`, { delay: 0.4, once: true }),
      // the monitor: a list of communities, the JOIN COMMUNITY button
      this.monitor({ x: 270, y: 112, w: 196, h: 136, pad: 9, rx: 8, screen: 'ui', neck: [18, 18], base: 0 }),
      '<path d="M292 136 h90 M292 152 h120 M292 168 h70" stroke="#9aa3b0" stroke-width="5"/>',
      this.anim('pulse', '<rect x="300" y="192" width="136" height="30" rx="15" fill="#5d6675"/>'
        + this.text(368, 212, 'JOIN COMMUNITY', { size: 12, weight: 700, fill: '#fff', anchor: 'middle', spacing: 1 }), { dur: 1.8 }),
      this.anim('bob', this.use('cursor', { x: 392, y: 206 })),
      // Gab, hand on the mouse, hesitating
      '<rect y="266" width="480" height="54" class="floor"/><rect x="120" y="262" width="360" height="12" fill="#2a2d35"/>',
      this.person('gab', { x: 128, y: 150, scale: 1.1, face: 'neutral', anim: 'breathe' }),
      this.arm(208, 250, 246, 262, { width: 14 }),
      '<path d="M240 262 q10 -14 22 0 z" fill="#3e434e"/>'
    ].join('');
  }
}
