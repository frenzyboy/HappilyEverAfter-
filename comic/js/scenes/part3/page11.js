/* Part 3 · The Girl Who Joined — Page 11 (title page)
   The same grey CREATE ROOM shot… but a new name slides in, glowing gold. */

class GoldNameTitleScene extends GameRoomScene {
  static sound = 'sparkle';
  static size = [480, 320];

  draw() {
    const { kicker = '', title = '' } = this.args;
    return [
      this.bg('#22252c'),
      this.monitor({ x: 20, y: 104, w: 440, h: 206, pad: 12, rx: 10, screen: 'ui', neck: [0, 0], base: 0 }),
      this.text(190, 148, "GAB'S ROOM", { size: 22, display: true, fill: '#4b5262', spacing: 1 }),
      this.counter(370, 141, 1),
      [0, 1, 2, 3].map(i => `<rect x="${58 + i * 84}" y="${176}" width="64" height="84" rx="7" fill="none" stroke="#9aa3b0" stroke-width="2" stroke-dasharray="6 5"/>`).join(''),
      // her name slides in from the edge of the screen, warm against the grey
      this.anim('slidein', this.herTag(352, 278, { size: 15 }), { delay: 1.0, once: true, vars: { fx: '110px' } }),
      this.anim('glow', '<rect x="32" y="116" width="416" height="182" style="fill:var(--gold)" opacity=".08"/>', { delay: 1.4 }),
      this.sfx(400, 236, 'DING.', { size: 24, color: '#ffc94d', rotate: -8, delay: 1.5 }),
      this.anim('fade', this.text(240, 34, kicker, { size: 15, weight: 700, fill: '#c9ced8', anchor: 'middle', spacing: 3 }), { delay: 0.2, once: true }),
      this.anim('drop', `<text x="240" y="80" font-size="44" class="display sfx" fill="#fff" text-anchor="middle" style="stroke:#111;letter-spacing:2px">${Svg.esc(title)}</text>`, { delay: 0.4, once: true })
    ].join('');
  }
}
