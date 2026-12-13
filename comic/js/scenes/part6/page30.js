/* Part 6 · Celestia — Page 30
   "Is that ML?" "It's Dota." "Your character is so cute!" Then she's off, rambling, and he just listens. */

/** His game on screen: a made-up battle map (three lanes, two bases) and his small round hero. */
class IsThatMLScene extends VoiceRoomScene {
  static sound = 'chat';
  draw() {
    return [
      this.herRoom(),
      this.person('hannah', { x: 30, y: 110, scale: 1.25, face: 'wow', phones: true }),
      // pointing at her screen (his stream)
      this.arm(150, 262, 238, 182, { width: 14 }),
      this.monitor({ x: 250, y: 120, w: 130, h: 90, pad: 7, rx: 8, screen: '#2f5a3a', neck: [0, 0], base: 0 }),
      '<path d="M262 196 L368 132 M262 132 Q315 150 368 196 M262 164 H368" stroke="#c9b27a" stroke-width="5" opacity=".8"/>',
      this.herSay(150, 10, 230, 'Hey!! What game is that? Is that ML?', { size: 15, tail: [110, 116], pop: 0.4 })
    ].join('');
  }
}

class ItsDotaScene extends VoiceRoomScene {
  static sound = 'game';
  static size = [260, 260];
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 60, y: 116, scale: 1.25, face: 'laugh', blush: true, phones: true, anim: 'laugh' }),
      this.say(70, 16, 120, "It's Dota.", { size: 17, tail: [130, 116], pop: 0.5, display: true })
    ].join('');
  }
}

class SoCuteScene extends VoiceRoomScene {
  static sound = 'sparkle';
  draw() {
    // his hero, round and small, on her screen
    const hero = '<g transform="translate(316 160)"><circle r="22" fill="#ffd36e" stroke="#111" stroke-width="2"/>'
      + '<path d="M-20 -10 L-12 -30 L-4 -16 M20 -10 L12 -30 L4 -16" fill="#ffd36e" stroke="#111" stroke-width="2"/>'
      + '<circle cx="-8" cy="-2" r="3" fill="#111"/><circle cx="8" cy="-2" r="3" fill="#111"/><path d="M-4 6 q4 4 8 0" stroke="#111" fill="none" stroke-width="1.6"/>'
      + '<circle cx="-14" cy="6" r="4" fill="#ff9aa8" opacity=".8"/><circle cx="14" cy="6" r="4" fill="#ff9aa8" opacity=".8"/></g>';
    return [
      this.herRoom(),
      this.person('hannah', { x: 20, y: 110, scale: 1.25, face: 'love', blush: true, phones: true, anim: 'jump' }),
      this.monitor({ x: 250, y: 110, w: 132, h: 100, pad: 7, rx: 8, screen: '#2f5a3a', neck: [0, 0], base: 0 }),
      hero,
      this.animated('heart', 'float', [{ x: 280, y: 112 }, { x: 352, y: 104, scale: 0.8 }], { step: 0.5 }),
      this.herSay(140, 8, 250, "Ayy, sorry! I thought it was ML, they look alike HAHAHA.", { size: 13, tail: [110, 116], pop: 0.3 }),
      this.herSay(150, 62, 110, 'Btw, your character is so cute!', { size: 12, tail: [140, 124], pop: 1.5 })
    ].join('');
  }
}

class RamblingSplitScene extends VoiceRoomScene {
  static sound = 'music';
  static size = [600, 260];
  draw() {
    const bits = ["…and there's this hero in ML that looks just like it—", 'wait, wait, and then—', 'hahaha', 'so anyway—'];
    return [
      // her room | his room, split at the middle (phones cut this panel there)
      this.herRoom(300).replace(/<rect x="190"[^>]*\/><path[^>]*\/>/, ''),
      '<rect x="300" width="300" height="260" class="wall"/><rect x="300" y="226" width="300" height="34" class="floor"/>',
      this.person('hannah', { x: 60, y: 116, scale: 1.2, face: 'laugh', blush: true, phones: true, anim: 'talk' }),
      bits.map((b, i) => this.herSay([14, 192, 200, 192][i], [62, 64, 116, 160][i], [170, 104, 70, 96][i], b, { size: 11, quiet: i > 1, pop: 0.3 + i * 0.7 })).join(''),
      // Gab, chin in his hand, grinning at his screen
      this.anim('bob', `<g>${this.person('gab', { x: 430, y: 104, scale: 1.25, face: 'love', blush: true, phones: true })}${this.arm(470, 262, 470, 210, { width: 14 })}</g>`, { dur: 3 }),
      '<path d="M300 0 L292 52 L308 104 L292 156 L308 208 L300 260" stroke="#111" stroke-width="4" fill="none"/>',
      this.animated('heart', 'float', [{ x: 400, y: 110, scale: 0.8 }, { x: 560, y: 90 }], { step: 0.8 })
    ].join('');
  }
}
