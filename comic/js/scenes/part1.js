/* Part 1 · Alone */

class AloneAtNightScene extends Scene {
  draw() {
    return [
      this.bg(),
      '<rect x="26" y="24" width="80" height="64" rx="4" fill="#161a24"/>',
      '<circle cx="84" cy="44" r="11" fill="#ece8d6"/>',
      this.stars([[44, 40], [58, 68, 1.2], [94, 74, 1]]),
      this.anim('glow', '<ellipse cx="150" cy="140" rx="120" ry="95" class="screen" opacity=".18"/>'),
      this.person('gab', { x: 70, y: 62, scale: 1.6, face: 'neutral', anim: 'bob' }),
      '<rect y="206" width="400" height="54" class="floor"/>',
      this.monitor({ x: 236, y: 92, w: 140, h: 96, pad: 8, rx: 8, screen: 'screen', neck: [16, 18], base: 0 }),
      // the game on screen: hero hops, enemy rolls in
      '<rect x="244" y="160" width="124" height="20" fill="#00000030"/>',
      this.anim('hop', '<rect x="272" y="144" width="12" height="16" fill="#2b2b2b"/>'),
      this.anim('scroll', '<circle cx="332" cy="152" r="8" fill="#555"/>'),
      this.text(252, 117, 'LVL 99', { size: 11, weight: 700, fill: '#222' }),
      // controller, buttons mashed
      this.anim('buzz', '<rect x="128" y="214" width="64" height="26" rx="13" fill="#222"/>'
        + '<circle cx="144" cy="227" r="4" fill="#555"/><circle cx="176" cy="227" r="4" fill="#555"/>'),
      this.sfx(222, 236, 'tap tap!', { size: 16, color: '#cfd6e0', rotate: -10, delay: 0.6, loop: 'pulse' }),
      this.bubble(118, 8, 150, 30, 'One more game…', { tail: [160, 38, 174, 38, 166, 50], pop: 1.0 })
    ].join('');
  }
}

class RoutineLoopScene extends Scene {
  static INK = '#f2f2f2';

  /** One stop on the routine loop; it lights up in turn as the day goes round. */
  stop(i, cx, cy, label, icon) {
    const g = `<circle cx="${cx}" cy="${cy}" r="32" class="chip"/>${icon}`
      + this.text(cx, cy + 22, label, { size: 10, weight: 700, fill: RoutineLoopScene.INK, anchor: 'middle' });
    return this.anim('pulse', g, { delay: i * 0.6, dur: 2.4 });
  }

  draw() {
    const ink = RoutineLoopScene.INK;
    return [
      this.bg(),
      this.loopRing(200, 130, 88),
      this.stop(0, 200, 42, 'WORK',
        `<rect x="186" y="28" width="28" height="20" rx="3" fill="${ink}"/>`
        + `<path d="M194 28 V23 H206 V28" fill="none" stroke="${ink}" stroke-width="3"/>`),
      this.stop(1, 288, 130, 'PLAY',
        `<rect x="271" y="114" width="34" height="18" rx="9" fill="${ink}"/>`
        + '<path d="M278 123 h8 M282 119 v8" stroke="#4b5262" stroke-width="2.5"/>'
        + '<circle cx="297" cy="121" r="2" fill="#4b5262"/><circle cx="297" cy="126" r="2" fill="#4b5262"/>'),
      this.stop(2, 200, 218, 'WORK OUT',
        `<path d="M186 206 H214" stroke="${ink}" stroke-width="3"/>`
        + `<rect x="182" y="198" width="6" height="16" rx="2" fill="${ink}"/><rect x="212" y="198" width="6" height="16" rx="2" fill="${ink}"/>`),
      this.stop(3, 112, 130, 'SLEEP',
        `<circle cx="108" cy="122" r="11" fill="${ink}"/><circle cx="114" cy="117" r="10" class="chip"/>`
        + this.text(124, 124, 'z', { size: 11, weight: 700, fill: ink })),
      this.text(200, 132, 'REPEAT', { size: 28, display: true, fill: ink, anchor: 'middle', spacing: 3 }),
      this.text(200, 150, 'x 365', { size: 12, fill: ink, anchor: 'middle', opacity: 0.7 })
    ].join('');
  }
}

class SomethingMissingScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.stars([[40, 30], [380, 120], [24, 140, 1.2]], 0.7),
      '<rect x="30" y="170" width="350" height="60" rx="8" fill="#00000035"/>',
      '<ellipse cx="95" cy="152" rx="48" ry="20" fill="#d9dbe0"/>',
      this.person('gab', { x: 55, y: 180, rotate: -90, face: 'neutral' }),
      this.anim('breathe', '<rect x="140" y="100" width="240" height="82" rx="16" class="chip"/>'
        + '<path d="M150 120 Q260 108 372 122" stroke="#00000025" stroke-width="3" fill="none"/>'),
      this.thought(160, 14, 224, 68, 'Why does it still feel empty?', { fromX: 128, fromY: 104, size: 14, delay: 0.6 }),
      this.sfx(330, 216, 'tick… tock…', { size: 15, color: '#9aa3b0', rotate: 0, delay: 1.6, loop: 'blink' })
    ].join('');
  }
}
