/* Part 5 · Caught — Page 23
   Typing… Her reply. His answer. Two people hiding shy smiles behind their phones. */

class TypingDotsScene extends Scene {
  static sound = 'chat';
  static size = [260, 260];

  draw() {
    const dots = [0, 1, 2].map(i => this.anim('blink', `<circle cx="${178 + i * 16}" cy="48" r="5" fill="#b9800f"/>`, { delay: i * 0.2 })).join('');
    return [
      this.bg(),
      this.person('gab', { x: 20, y: 70, scale: 1.75, face: 'wow', blush: true }),
      // her typing dots come and go
      this.anim('flash', `<rect x="156" y="30" width="80" height="36" rx="18" fill="#fff3d2" stroke="#b9800f" stroke-width="2"/>${dots}`, { dur: 2.2 }),
      this.sfx(40, 50, '...', { size: 30, color: '#a08070', rotate: 0, loop: 'blink' })
    ].join('');
  }
}

class NobodyListensScene extends PhoneChatScene {
  static sound = 'chat';
  draw() {
    return [
      this.bg('wall2'),
      this.bigPhone(90, 8, 220, 320),
      '<rect x="99" y="30" width="202" height="30" fill="#f4f1ec"/>',
      this.herTag(200, 45, { size: 10, glow: false }),
      `<g opacity=".55">${this.msg(150, 70, 144, 'Sorry 😅 I found your song covers. I listened to all of them.', { mine: true, size: 12 })}</g>`,
      this.msg(104, 150, 170, 'Wait, really? Nobody actually listens to those.', { delay: 0.5, size: 15 }),
      this.animated('spark', 'twinkle', [{ x: 60, y: 60 }, { x: 350, y: 120, scale: 0.8 }, { x: 50, y: 200, scale: 0.6 }], { step: 0.4 })
    ].join('');
  }
}

class IDoScene extends PhoneChatScene {
  static sound = 'sparkle';
  static size = [260, 260];

  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 70, y: 112, scale: 1.25, face: 'smile', blush: true, anim: 'bob' }),
      '<rect x="112" y="218" width="40" height="42" rx="6" fill="#16181d"/>',
      this.arm(96, 270, 116, 238, { width: 14 }), this.arm(176, 270, 148, 238, { width: 14 }),
      this.msg(30, 14, 200, 'I do. Your voice is really calming.', { mine: true, delay: 0.6, size: 15 })
    ].join('');
  }
}

class ShySplitScene extends Scene {
  static sound = 'heart';
  static size = [600, 260];

  draw() {
    return [
      // his room | her room, split at the middle (phones cut this panel there)
      '<rect width="300" height="260" class="wall"/><rect x="300" width="300" height="260" class="wall2"/>',
      '<rect x="340" y="24" width="70" height="60" rx="4" fill="#fff6d8" stroke="#e8c9a8" stroke-width="4"/>',
      '<rect x="520" y="150" width="40" height="70" rx="6" fill="#8fbf7f"/><rect x="512" y="210" width="56" height="30" rx="4" fill="#c98a6b"/>',
      '<rect y="226" width="600" height="34" class="floor"/>',
      // Gab grinning at his phone
      this.anim('bob', `<g>${this.person('gab', { x: 70, y: 90, scale: 1.3, face: 'smile', blush: true })}`
        + `<rect x="170" y="172" width="30" height="46" rx="5" fill="#16181d"/>${this.arm(140, 250, 180, 206, { width: 15 })}</g>`),
      // Hannah hiding her blush behind her phone
      this.anim('laugh', `<g>${this.person('hannah', { x: 400, y: 90, scale: 1.3, face: 'love', blush: true })}`
        + '<rect x="436" y="150" width="58" height="40" rx="7" fill="#16181d"/>'
        + `${this.arm(424, 250, 440, 186, { width: 15 })}${this.arm(512, 250, 490, 186, { width: 15 })}</g>`, { dur: 1.6 }),
      '<path d="M300 0 L292 52 L308 104 L292 156 L308 208 L300 260" stroke="#111" stroke-width="4" fill="none"/>',
      this.herSay(330, 96, 76, '🙈🙈🙈', { tail: [436, 150], pop: 0.4 }),
      this.animated('heart', 'float', [{ x: 250, y: 110, scale: 0.8 }, { x: 560, y: 100 }, { x: 380, y: 60, scale: 0.7 }], { step: 0.7 })
    ].join('');
  }
}
