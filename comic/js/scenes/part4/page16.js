/* Part 4 · Her Voice — Page 16 (title page)
   The night after the stream: the room is grey again, but a little of her gold lingers on the dark monitor. */

class HopeTitleScene extends Scene {
  static sound = 'hum';
  static size = [480, 320];

  draw() {
    const { kicker = '', title = '' } = this.args;
    return [
      this.bg(),
      '<rect y="286" width="480" height="34" class="floor"/>',
      this.clock(440, 46, 18),
      // the desk and the dark monitor, still holding a little of her gold
      '<rect x="262" y="222" width="218" height="12" fill="#2a2d35"/>',
      this.monitor({ x: 296, y: 118, w: 150, h: 92, pad: 8, rx: 6, screen: '#0c0d11', neck: [14, 12], base: 0 }),
      this.anim('glow', '<rect x="304" y="126" width="134" height="76" rx="4" style="fill:var(--gold)" opacity=".3"/>', { dur: 3 }),
      this.anim('glow', '<ellipse cx="371" cy="164" rx="120" ry="80" style="fill:var(--gold)" opacity=".1"/>', { dur: 3 }),
      // Gab on his feet, phone in hand, looking back at the screen
      this.person('gab', { x: 70, y: 168, scale: 1.2, rotate: 6, face: 'sad', anim: 'sigh' }),
      this.arm(118, 320, 168, 262, { width: 16 }),
      '<rect x="160" y="226" width="28" height="44" rx="5" fill="#16181d"/><rect x="163" y="230" width="22" height="34" rx="3" fill="#a9bccd"/>',
      this.think(14, 102, 190, "She probably won't even see it.", { from: [120, 176], size: 14, delay: 0.8 }),
      this.anim('fade', this.text(240, 34, kicker, { size: 15, weight: 700, fill: '#c9ced8', anchor: 'middle', spacing: 3 }), { delay: 0.2, once: true }),
      this.anim('drop', `<text x="240" y="82" font-size="50" class="display sfx" fill="#fff" text-anchor="middle" style="stroke:#111;letter-spacing:3px">${Svg.esc(title)}</text>`, { delay: 0.4, once: true })
    ].join('');
  }
}
