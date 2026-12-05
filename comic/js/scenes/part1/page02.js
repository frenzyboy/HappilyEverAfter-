/* Part 1 · The Loop — Page 2
   KA-BOOM, VICTORY, a fist raised in an empty room… and slowly lowered. */

class GameFaceScene extends Scene {
  static sound = 'game';
  draw() {
    // the game's light flickers over him; an explosion flashes in his glasses
    const lens = (cx, delay) => this.anim('flicker', `<ellipse cx="${cx}" cy="117" rx="15" ry="9" fill="#ff9a3c" opacity=".75"/>`, { delay });
    return [
      this.bg('var(--night)'),
      this.anim('flicker', '<rect width="400" height="260" style="fill:var(--glow)" opacity=".16"/>', { dur: 1.3 }),
      this.anim('flash', this.use('spark', { x: 70, y: 150, scale: 6 }), { dur: 1.4 }),
      this.person('gab', { x: 92, y: 10, scale: 2.4, face: 'neutral', phones: true }),
      lens(194, 0.1), lens(232, 0.25),
      this.sfx(80, 70, 'KA-BOOM!', { size: 38, color: '#ff9a3c', rotate: -12, delay: 0.2 }),
      this.say(262, 16, 128, 'Come on, come on...', { tail: [262, 150], pop: 0.9 })
    ].join('');
  }
}

class VictoryScene extends Scene {
  static sound = 'victory';
  draw() {
    return [
      this.bg('var(--night)'),
      this.monitor({ x: 96, y: 18, w: 290, h: 180, pad: 12, rx: 10, screen: '#1f2738', neck: [26, 26], base: 120 }),
      this.anim('glow', '<rect x="108" y="30" width="266" height="156" rx="4" style="fill:var(--glow)" opacity=".35"/>'),
      this.anim('pop', this.screenWord(241, 128, 'VICTORY', { size: 56 }), { delay: 0.2, once: true }),
      this.animated('spark', 'twinkle', [{ x: 140, y: 60 }, { x: 345, y: 64, scale: 1.3 }, { x: 320, y: 160, scale: 0.8 }, { x: 160, y: 158 }], { step: 0.3 }),
      // Gab from behind: head, headset band, shoulders, fist up
      this.anim('jump', `<g>${this.arm(30, 250, 22, 170, { width: 18 })}`
        + '<path d="M-10 270 Q0 214 70 210 Q140 214 150 270 Z" style="fill:var(--shirt)"/>'
        + '<circle cx="70" cy="180" r="44" style="fill:var(--hair)"/>'
        + '<path d="M26 180 Q26 128 70 128 Q114 128 114 180" fill="none" stroke="#111" stroke-width="7"/></g>', { delay: 0.6 }),
      this.say(14, 14, 70, 'YES!', { size: 22, display: true, tail: [50, 140], pop: 0.6 })
    ].join('');
  }
}

class FistInEmptyRoomScene extends Scene {
  static sound = 'hum';
  /** A floor speaker blaring the game's crowd. */
  speaker(x, delay) {
    return `<rect x="${x}" y="150" width="34" height="62" rx="4" fill="#23262e"/>`
      + this.anim('pulse', `<circle cx="${x + 17}" cy="168" r="9" fill="#4a505c"/><circle cx="${x + 17}" cy="194" r="12" fill="#4a505c"/>`, { dur: 0.5, delay });
  }

  draw() {
    return [
      this.bg(),
      '<rect y="212" width="400" height="48" class="floor"/>',
      this.clock(360, 40, 20),
      // nobody on the couch
      '<rect x="20" y="150" width="120" height="44" rx="10" fill="#4f5664"/><rect x="14" y="130" width="132" height="34" rx="12" fill="#596070"/>',
      '<rect x="24" y="194" width="10" height="18" fill="#2a2d35"/><rect x="126" y="194" width="10" height="18" fill="#2a2d35"/>',
      this.speaker(160, 0), this.speaker(352, 0.2),
      this.sfx(176, 128, 'WOOO!', { size: 16, color: '#cfd6e0', rotate: -8, delay: 0.5, loop: 'pulse' }),
      this.sfx(370, 132, 'YEAH!', { size: 16, color: '#cfd6e0', rotate: 8, delay: 0.8, loop: 'pulse' }),
      // Gab in his chair, fist in the air
      '<rect x="222" y="90" width="110" height="130" rx="18" fill="#22252c"/>',
      this.anim('hop', `<g>${this.arm(318, 200, 336, 108, { width: 16 })}`
        + this.person('gab', { x: 214, y: 100, scale: 1.25, face: 'laugh', phones: true }) + '</g>', { dur: 1.2 })
    ].join('');
  }
}

class FistLowersScene extends Scene {
  static sound = 'sad';
  static size = [220, 260];

  draw() {
    const shoulder = [156, 214];
    return [
      this.bg(),
      // the fist drops, slowly; the smile fades
      this.anim('lower', this.arm(...shoulder, 188, 72, { width: 22 }), { delay: 0.8, dur: 2.6, once: true, vars: { rot: '115deg' }, origin: shoulder }),
      this.person('gab', { x: 12, y: 70, scale: 1.75, face: 'neutral', phones: true }),
      this.anim('out', this.person('gab', { x: 12, y: 70, scale: 1.75, face: 'smile', phones: true }), { delay: 2.2, dur: 1.4, once: true })
    ].join('');
  }
}
