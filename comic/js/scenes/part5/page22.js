/* Part 5 · Caught — Page 22
   Unlike it? Too late: DING. Under the blanket. Then, the truth. */

class ThumbHoverScene extends PhoneChatScene {
  static sound = 'heart';
  draw() {
    return [
      this.bg('wall2'),
      this.bigPhone(186, 8, 190, 300),
      this.post(200, 36, 162, { pulse: true }),
      // his thumb, hovering over the heart
      this.anim('bob', '<path d="M260 300 L236 214 Q232 196 248 192 Q264 188 270 204 L292 262 L300 300Z" style="fill:var(--skin)" stroke="#00000035" stroke-width="2"/>', { dur: 1.2 }),
      this.think(10, 30, 170, "Unlike it? No— she'll see it either way!", { from: [200, 200], size: 13, delay: 0.5 })
    ].join('');
  }
}

class MessageDropScene extends PhoneChatScene {
  static sound = 'ding';
  draw() {
    return [
      this.bg('wall2'),
      this.bigPhone(120, 8, 220, 300),
      `<g opacity=".5">${this.post(134, 70, 192)}</g>`,
      // the message slides down from the top of the screen
      this.anim('drop', '<rect x="128" y="32" width="204" height="74" rx="12" fill="#fff" stroke="#b9800f" stroke-width="2"/>'
        + this.herTag(176, 50, { size: 9, glow: false })
        + this.lines(230, 76, ['Did you just like my post', 'from 2022? Hahaha'], { size: 13 }), { delay: 0.4, once: true }),
      this.sfx(64, 70, 'DING!', { size: 30, color: '#ffc94d', rotate: -10, delay: 0.5 })
    ].join('');
  }
}

class BlanketScene extends Scene {
  static sound = 'thud';
  draw() {
    return [
      this.bg(),
      '<rect y="200" width="400" height="60" class="floor"/>',
      '<rect x="20" y="170" width="360" height="60" rx="10" class="chip"/>',
      '<ellipse cx="60" cy="168" rx="44" ry="16" fill="#fff"/>',
      // Gab, a lump under the blanket; only his feet stick out
      this.anim('buzz', '<path d="M40 190 Q60 104 170 112 Q280 116 320 182 Z" fill="#f7d7c4" stroke="#00000025" stroke-width="3"/>', { dur: 0.3 }),
      '<ellipse cx="334" cy="176" rx="12" ry="8" style="fill:var(--skin)"/><ellipse cx="338" cy="190" rx="12" ry="8" style="fill:var(--skin)"/>',
      '<rect x="230" y="178" width="34" height="18" rx="4" fill="#16181d"/>',
      this.sfx(170, 100, 'aaaaaah', { size: 15, color: '#a08070', rotate: -4, delay: 0.3, loop: 'buzz' }),
      this.think(170, 12, 210, 'I want to disappear.', { from: [170, 106], size: 15, delay: 0.9 })
    ].join('');
  }
}

class PeekTypeScene extends PhoneChatScene {
  static sound = 'type';
  draw() {
    return [
      this.bg(),
      // peeking out of the blanket, phone in both hands
      // the blanket as a hood behind his head, then wrapped round the front
      '<path d="M14 260 Q4 96 98 78 Q196 92 186 260 Z" fill="#f7d7c4" stroke="#00000025" stroke-width="3"/>',
      this.person('gab', { x: 40, y: 96, scale: 1.2, face: 'sad', blush: true }),
      '<path d="M14 260 Q30 196 100 190 Q172 196 186 260 Z" fill="#f7d7c4" stroke="#00000025" stroke-width="3"/>',
      '<rect x="80" y="196" width="40" height="56" rx="6" fill="#16181d"/>',
      this.arm(60, 262, 84, 226, { width: 14 }), this.arm(150, 262, 118, 228, { width: 14 }),
      this.msg(206, 110, 184, 'Sorry 😅 I found your song covers. I listened to all of them.', { mine: true, delay: 1.2, size: 13 }),
      this.typing(330, 200, { delay: 0.3, dur: 0.9 })
    ].join('');
  }
}
