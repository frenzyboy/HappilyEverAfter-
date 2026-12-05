/* Part 3 · The Girl Who Joined — Page 13 (the conversation that doesn't feel like routine)
   Newcomers leave before Gab can finish asking — Hannah, watching, finds it hilarious.
   Then she takes over the welcoming, and people stay. Panels tilt and warm up as the page goes on. */

class NewcomerLeavesScene extends GameRoomScene {
  static sound = 'poof';
  draw() {
    return [
      this.bg(), this.desk(), this.roomMonitor(3),
      this.herTag(250, 136, { size: 11, glow: false }),
      this.pop('<rect x="216" y="168" width="150" height="22" rx="5" fill="#2a2d35"/>'
        + this.text(291, 183, 'ace_77 joined', { size: 11, weight: 700, fill: '#dfe3e8', anchor: 'middle' }), 0.2),
      this.person('gab', { x: 24, y: 104, scale: 1.15, face: 'smile', phones: true, anim: 'talk', animDelay: 0.6 }),
      this.say(10, 14, 170, "Hey, welcome! What's your—", { tail: [84, 110], pop: 0.6 }),
      // gone before he finishes
      this.pop('<rect x="206" y="196" width="170" height="22" rx="5" fill="#16181d"/>'
        + this.text(291, 211, 'ace_77 has left the room.', { size: 11, italic: true, fill: '#b7bdc7', anchor: 'middle' }), 1.8),
      this.sfx(330, 160, 'POOF.', { size: 22, color: '#cfd6e0', rotate: 10, delay: 1.8 })
    ].join('');
  }
}

class FacepalmLaughScene extends Scene {
  static sound = 'laugh';
  draw() {
    return [
      this.bg(),
      this.anim('glow', '<ellipse cx="300" cy="80" rx="170" ry="110" style="fill:var(--gold)" opacity=".18"/>'),
      '<rect y="226" width="400" height="34" class="floor"/>',
      this.anim('laugh', `<g>${this.person('gab', { x: 20, y: 100, scale: 1.2, face: 'laugh', phones: true })}${this.arm(120, 240, 76, 150, { width: 17 })}</g>`, { dur: 0.5 }),
      this.herSay(180, 14, 206, "HAHAHA! They didn't even let you finish!", { tail: [400, 40], pop: 0.3 }),
      this.say(176, 150, 160, 'It happens every time!', { tail: [126, 160], pop: 1.5 })
    ].join('');
  }
}

class LetMeTryScene extends Scene {
  static sound = 'sparkle';
  static size = [260, 260];

  draw() {
    return [
      this.bg(),
      this.anim('glow', '<circle cx="130" cy="150" r="110" style="fill:var(--gold)" opacity=".22"/>'),
      this.herTag(130, 150, { size: 18 }),
      this.herSay(16, 14, 228, "Okay, let me try. I'll do the welcoming.", { tail: [130, 128], pop: 0.3, size: 15 }),
      this.person('gab', { x: 158, y: 184, scale: 0.75, face: 'smile', phones: true }),
      this.say(16, 206, 130, '...Be my guest.', { tail: [168, 228], pop: 1.6, size: 13 })
    ].join('');
  }
}

class HostingWorksScene extends GameRoomScene {
  static sound = 'ding';
  /** One chat line: name in colour, then the message (wrapped). */
  chat(y, name, msg, colour, delay) {
    const lines = Svg.wrap(msg, 24);
    const body = lines.map((l, k) => this.text(k ? 24 : 28 + name.length * 7, y + k * 15, l, { size: 12, fill: '#333' })).join('');
    return this.pop(this.text(24, y, name, { size: 12, weight: 700, fill: colour }) + body, delay);
  }

  draw() {
    const gold = '#b9800f';
    return [
      this.bg('wall2'),
      '<rect x="10" y="10" width="250" height="240" rx="10" fill="#fffaf5" stroke="#111" stroke-width="2"/>',
      '<rect x="10" y="10" width="250" height="28" rx="10" class="accent"/>',
      this.text(22, 29, "Gab's Room · chat", { size: 12, weight: 700, fill: '#fff' }),
      this.chat(60, '', 'kuya_b joined', '#888', 0.2),
      this.chat(84, 'Hannah', 'Hi kuya_b! Where are you from?', gold, 0.6),
      this.chat(116, 'kuya_b', 'Cebu! hehe', '#4767a0', 1.2),
      this.chat(140, 'ria', 'HAHAHAHA', '#ff6f61', 1.7),
      this.chat(164, 'kuya_b', "kuya you're actually laughing for once", '#4767a0', 2.2),
      this.chat(212, 'Hannah', 'welcome miko!! 👋', gold, 2.7),
      // the room fills up: the counter climbs
      this.text(330, 60, 'PLAYERS', { size: 13, display: true, fill: '#fff', anchor: 'middle', spacing: 1 }),
      this.pop(this.counter(330, 96, 3), 0.4),
      this.pop(this.counter(330, 136, 4), 1.3),
      this.pop(this.counter(330, 176, 5, { flash: true, delay: 0 }), 2.3),
      this.sfx(330, 228, 'THEY STAYED!', { size: 18, color: '#ffc94d', rotate: -6, delay: 2.6 })
    ].join('');
  }
}

class WarmGrinScene extends Scene {
  static sound = 'chime';
  static size = [600, 260];

  draw() {
    return [
      this.bg(),
      this.anim('glow', '<ellipse cx="420" cy="140" rx="260" ry="150" style="fill:var(--gold)" opacity=".28"/>'),
      '<rect y="226" width="600" height="34" class="floor"/>',
      this.monitor({ x: 410, y: 40, w: 170, h: 130, pad: 9, rx: 8, screen: 'screen', neck: [16, 20], base: 80 }),
      this.herTag(495, 104, { size: 13 }),
      this.person('gab', { x: 90, y: 84, scale: 1.45, rotate: 7, face: 'laugh', blush: true, phones: true, anim: 'bob' }), // left half: phones cut this panel in two at x 300
      this.animated('spark', 'twinkle', [{ x: 210, y: 60 }, { x: 390, y: 30, scale: 0.8 }, { x: 560, y: 210, scale: 0.7 }], { step: 0.4 })
    ].join('');
  }
}

class RacingClockScene extends Scene {
  static sound = 'clock';
  static size = [200, 260];

  draw() {
    return [
      this.bg(),
      this.anim('glow', '<circle cx="100" cy="150" r="80" style="fill:var(--gold)" opacity=".3"/>'),
      this.clock(100, 150, 58, { h: 12, m: 20, racing: true }),
      '<path d="M30 110 q-10 40 0 80 M170 110 q10 40 0 80" stroke="#00000035" stroke-width="4" fill="none"/>'
    ].join('');
  }
}
