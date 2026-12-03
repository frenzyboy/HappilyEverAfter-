/* Part 5 · Calls */

class IncomingCallScene extends Scene {
  /** Little rotated handset on a call button. */
  callButton(cx, color, rotate) {
    return `<circle cx="${cx}" cy="212" r="15" fill="${color}"/>`
      + `<rect x="-7" y="-3" width="14" height="6" rx="3" fill="#fff" transform="translate(${cx},212) rotate(${rotate})"/>`;
  }

  draw() {
    return [
      this.bg(),
      '<g fill="none" style="stroke:var(--accent)" stroke-width="4" stroke-linecap="round">'
        + '<path d="M284 90 Q296 110 284 130"/><path d="M298 78 Q316 110 298 142"/>'
        + '<path d="M126 90 Q114 110 126 130"/><path d="M112 78 Q94 110 112 142"/></g>',
      this.phone({ x: 140, y: 10, w: 130, h: 240, inset: 8, top: 14, bottom: 12, rx: 20, screen: 'her' }),
      '<circle cx="205" cy="86" r="38" fill="#ffffff55"/>',
      this.person('hannah', { x: 175, y: 50, scale: 0.6, face: 'smile' }),
      this.text(205, 150, 'Hannah', { size: 16, weight: 700, fill: '#fff', anchor: 'middle' }),
      this.text(205, 170, 'calling…', { size: 12, fill: '#fff', anchor: 'middle', opacity: 0.85 }),
      this.callButton(180, '#e0393e', 30),
      this.callButton(230, '#2bb673', -30),
      this.person('gab', { x: 8, y: 138, scale: 0.95, face: 'wow', blush: true })
    ].join('');
  }
}

class SheTalksScene extends Scene {
  draw() {
    return [
      this.splitBg('wall2', 'wall'),
      this.person('hannah', { x: 14, y: 104, scale: 1.25, face: 'laugh', blush: true }),
      `<rect x="34" y="146" width="12" height="26" rx="3" fill="${Svg.BEZEL}"/>`,
      this.person('gab', { x: 260, y: 104, scale: 1.25, face: 'calm', blush: true }),
      `<rect x="354" y="146" width="12" height="26" rx="3" fill="${Svg.BEZEL}"/>`,
      this.bubble(60, 14, 210, 34, '…and then my ex said—', { tail: [84, 48, 98, 48, 80, 62] }),
      this.bubble(118, 56, 170, 32, "wait, there's more!"),
      this.bubble(150, 96, 72, 26, 'so—'),
      this.uses('heart', [{ x: 372, y: 82, scale: 1.6 }, { x: 346, y: 62 }])
    ].join('');
  }
}
