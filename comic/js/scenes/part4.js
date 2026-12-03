/* Part 4 · Her Voice */

class RequestAcceptedScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 122, y: 80, scale: 1.45, face: 'laugh', blush: true, anim: 'jump', animDelay: 1.0 }),
      this.anim('drop', '<rect x="30" y="14" width="340" height="56" rx="14" fill="#fff" stroke="#00000018"/>'
        + '<circle cx="62" cy="42" r="18" class="wall2"/>'
        + this.person('hannah', { x: 47, y: 24, scale: 0.3, face: 'smile' })
        + this.text(92, 38, 'Hannah accepted your', { size: 14, weight: 700 })
        + this.text(92, 57, 'friend request!', { size: 14, weight: 700 }), { delay: 0.3, once: true }),
      this.sfx(338, 96, 'DING!', { size: 24, rotate: 10, delay: 0.5 }),
      this.sfx(70, 160, 'YES!!', { size: 40, rotate: -12, delay: 1.0, loop: 'pulse' }),
      this.animated('spark', 'twinkle', [
        { x: 300, y: 120, scale: 1.2 }, { x: 310, y: 200, scale: 0.8 }, { x: 92, y: 214, scale: 0.7 }, { x: 108, y: 100, scale: 0.6 }
      ], { step: 0.4 })
    ].join('');
  }
}

class AskInstagramScene extends Scene {
  draw() {
    return [
      this.bg('ui'),
      '<rect width="400" height="46" class="chip"/>',
      '<circle cx="28" cy="23" r="15" class="her"/>',
      this.text(28, 29, 'H', { size: 15, weight: 700, fill: '#fff', anchor: 'middle' }),
      this.text(54, 29, 'Hannah', { size: 15, weight: 700, fill: '#fff' }),
      this.anim('blink', '<circle cx="118" cy="24" r="4" fill="#2bb673"/>', { dur: 2 }),
      this.bubble(232, 60, 150, 34, 'Do you have IG?', { paint: 'shirt', color: '#fff', pop: 0.3 }),
      this.typing(18, 106, { delay: 0.9, dur: 1.1 }),
      this.bubble(18, 104, 130, 34, 'Sure! Here :)', { stroke: '#00000018', pop: 2.0 }),
      this.pop('<rect x="18" y="146" width="196" height="56" rx="12" fill="#fff" stroke="#00000018"/>'
        + '<rect x="30" y="158" width="32" height="32" rx="9" class="her"/>'
        + '<circle cx="46" cy="174" r="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="55" cy="165" r="2" fill="#fff"/>'
        + this.text(72, 172, 'Instagram', { weight: 700 })
        + this.text(72, 189, 'tap to view profile', { size: 11, fill: '#777' }), 2.5),
      this.bubble(292, 214, 90, 32, 'Thanks!!', { paint: 'shirt', color: '#fff', pop: 3.2 })
    ].join('');
  }
}

class SongCoversScene extends Scene {
  static TILES = [[134, 80, 'her'], [204, 80, 'accent'], [134, 150, 'chip'], [204, 150, 'shirt']];

  tile([x, y, paint], i) {
    const t = `<rect x="${x}" y="${y}" width="62" height="62" rx="6" class="${paint}"/>`
      + `<path d="M${x + 24} ${y + 20} L${x + 24} ${y + 42} L${x + 42} ${y + 31}Z" fill="#fff"/>`;
    const loaded = this.anim('fade', t, { delay: 0.3 + i * 0.2, once: true });
    return i === 0 ? this.anim('pulse', loaded, { delay: 1.4, dur: 1.2 }) : loaded;   // the one he taps
  }

  draw() {
    return [
      this.bg('#2b2740'),
      '<circle cx="352" cy="44" r="16" fill="#fff3d6"/>',
      this.stars([[40, 50, 1.6], [72, 200, 1.4], [330, 190, 1.6], [370, 110, 1.2]]),
      this.phone({ x: 118, y: 10, w: 164, h: 244, top: 14, bottom: 12, rx: 20 }),
      '<circle cx="150" cy="52" r="15" class="wall2"/>',
      this.person('hannah', { x: 136, y: 35, scale: 0.28, face: 'smile' }),
      this.text(172, 50, 'Hannah', { weight: 700 }),
      this.text(172, 66, 'Song covers ♪', { size: 11, fill: '#777' }),
      SongCoversScene.TILES.map((t, i) => this.tile(t, i)).join(''),
      '<rect x="140" y="224" width="120" height="4" rx="2" fill="#ddd"/>',
      this.anim('progress', '<rect x="140" y="224" width="120" height="4" rx="2" class="accent"/>', { delay: 1.6 }),
      this.animated('note', 'float', [{ x: 92, y: 140 }, { x: 312, y: 130, scale: 0.8 }, { x: 80, y: 200, scale: 0.7 }, { x: 322, y: 210, scale: 0.9 }],
        { step: 0.8 })
    ].join('');
  }
}

class ListeningScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.anim('pulse', '<circle cx="200" cy="140" r="120" class="wall2" opacity=".8"/>', { dur: 4 }),
      '<circle cx="200" cy="140" r="80" fill="#fff" opacity=".35"/>',
      this.person('gab', { x: 120, y: 58, scale: 1.6, face: 'calm', blush: true, phones: true, anim: 'sway' }),
      this.animated('note', 'float', [
        { x: 70, y: 90, rotate: -10 }, { x: 322, y: 82, rotate: 12 }, { x: 84, y: 196, scale: 0.8 },
        { x: 330, y: 186, rotate: -8, scale: 0.9 }, { x: 50, y: 146, scale: 0.6 }, { x: 358, y: 134, scale: 0.7 }
      ], { step: 0.55 }),
      this.sfx(200, 30, '♪ replay ♪', { size: 18, color: '#ff6f61', rotate: 0, delay: 1.2, loop: 'pulse' })
    ].join('');
  }
}

class SingingDreamScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 14, y: 118, scale: 1.15, face: 'calm', anim: 'bob' }),
      this.pop('<circle cx="122" cy="150" r="6" fill="#fff"/>', 0.3),
      this.pop('<circle cx="142" cy="132" r="9" fill="#fff"/>', 0.5),
      this.pop('<ellipse cx="262" cy="100" rx="128" ry="88" fill="#fff"/>'
        // inside the dream: Gab on a little stage, singing
        + this.anim('spot', '<path d="M240 20 L192 146 L328 146 L284 20Z" class="accent" opacity=".14"/>')
        + this.person('gab', { x: 215, y: 40, scale: 0.85, face: 'laugh', anim: 'talk' })
        + '<path d="M279 97 L292 126" stroke="#333" stroke-width="4" stroke-linecap="round"/>'
        + '<circle cx="275" cy="92" r="7" fill="#333"/>'
        + '<rect x="186" y="144" width="148" height="6" rx="3" class="floor"/>', 0.7),
      this.animated('note', 'float', [
        { x: 170, y: 88, scale: 0.8 }, { x: 338, y: 80, scale: 0.8 }, { x: 350, y: 146, scale: 0.6 }, { x: 172, y: 146, scale: 0.6 }
      ], { step: 0.6 })
    ].join('');
  }
}
