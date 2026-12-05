/* Part 6 · The Calls — older one-page version; script.md pages 24–28 replace it. */

class IncomingCallScene extends Scene {
  static sound = 'ring';
  /** Little rotated handset on a call button. */
  callButton(cx, color, rotate) {
    return `<circle cx="${cx}" cy="212" r="15" fill="${color}"/>`
      + `<rect x="-7" y="-3" width="14" height="6" rx="3" fill="#fff" transform="translate(${cx},212) rotate(${rotate})"/>`;
  }

  draw() {
    const waves = (d, delay) => this.anim('blink', `<path d="${d}"/>`, { delay, dur: 1 });
    return [
      this.bg(),
      '<g fill="none" style="stroke:var(--accent)" stroke-width="4" stroke-linecap="round">'
        + waves('M284 90 Q296 110 284 130', 0) + waves('M298 78 Q316 110 298 142', 0.25)
        + waves('M126 90 Q114 110 126 130', 0) + waves('M112 78 Q94 110 112 142', 0.25) + '</g>',
      // the whole phone shakes as it rings
      this.anim('ring', this.phone({ x: 140, y: 10, w: 130, h: 240, inset: 8, top: 14, bottom: 12, rx: 20, screen: 'her' })
        + '<circle cx="205" cy="86" r="38" fill="#ffffff55"/>'
        + this.person('hannah', { x: 175, y: 50, scale: 0.6, face: 'smile' })
        + this.text(205, 150, 'Hannah', { size: 16, weight: 700, fill: '#fff', anchor: 'middle' })
        + this.text(205, 170, 'calling…', { size: 12, fill: '#fff', anchor: 'middle', opacity: 0.85 })
        + this.callButton(180, '#e0393e', 30)
        + this.anim('pulse', this.callButton(230, '#2bb673', -30), { dur: 1 })),
      this.sfx(338, 40, 'RING!', { size: 26, rotate: 12, delay: 0.3, loop: 'pulse' }),
      this.sfx(66, 52, 'RING!', { size: 22, rotate: -12, delay: 0.6, loop: 'pulse' }),
      this.person('gab', { x: 8, y: 138, scale: 0.95, face: 'wow', blush: true, anim: 'jump', animDelay: 0.5 })
    ].join('');
  }
}

class SheTalksScene extends Scene {
  static sound = 'sparkle';
  draw() {
    return [
      this.splitBg('wall2', 'wall'),
      this.person('hannah', { x: 14, y: 104, scale: 1.25, face: 'laugh', blush: true, anim: 'talk' }),
      `<rect x="34" y="146" width="12" height="26" rx="3" fill="${Svg.BEZEL}"/>`,
      this.person('gab', { x: 260, y: 104, scale: 1.25, face: 'love', blush: true, anim: 'sway' }),
      `<rect x="270" y="146" width="12" height="26" rx="3" fill="${Svg.BEZEL}"/>`,
      this.bubble(50, 14, 240, 34, '…and then the jeepney driver—', { tail: [84, 48, 98, 48, 80, 62], pop: 0.3 }),
      this.bubble(118, 56, 170, 32, "wait, there's more!", { pop: 1.2 }),
      this.bubble(150, 96, 72, 26, 'so—', { pop: 2.0 }),
      this.animated('heart', 'float', [{ x: 372, y: 96, scale: 1.6 }, { x: 346, y: 80 }, { x: 386, y: 130, scale: 0.8 }], { step: 0.9 })
    ].join('');
  }
}
