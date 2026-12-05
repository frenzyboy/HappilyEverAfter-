/* Part 2 · Searching — Page 7
   Community after community: too loud, too dead… then Filipino gamers laughing. */

class WindowsBurstScene extends Scene {
  static sound = 'chat';
  static size = [800, 200];
  static WINDOWS = [
    { x: 20, y: 30, w: 170, title: 'Server list' }, { x: 150, y: 70, w: 150, title: 'Group invite' },
    { x: 280, y: 20, w: 180, title: 'Gamers Hub' }, { x: 420, y: 80, w: 160, title: 'Forum: LFG' },
    { x: 560, y: 26, w: 170, title: 'Night Owls' }, { x: 640, y: 96, w: 140, title: 'Invite: Squad' },
    { x: 330, y: 110, w: 150, title: 'Lobby #42' }
  ];
  static NAMES = ['xXslayerXx', 'miko22', 'pogi_jm', 'ria.plays', 'tito_boy', 'kuya_b', 'ghost88', 'jessa.exe'];

  window({ x, y, w, title }, i) {
    const lines = [0, 1, 2].map(k => `<circle cx="${x + 14}" cy="${y + 34 + k * 16}" r="5" fill="#9aa3b0"/>`
      + `<rect x="${x + 24}" y="${y + 31 + k * 16}" width="${w * (0.45 + (k * 0.17 + i * 0.07) % 0.35)}" height="6" rx="3" fill="#b7bdc7"/>`).join('');
    return this.pop(`<rect x="${x}" y="${y}" width="${w}" height="84" rx="5" fill="#dfe3e8" stroke="#111" stroke-width="1.5"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="18" rx="5" fill="#8e99a8"/>`
      + this.text(x + 8, y + 13, title, { size: 10, weight: 700, fill: '#fff' }) + lines, 0.2 + i * 0.32);
  }

  draw() {
    const names = WindowsBurstScene.NAMES.map((n, i) =>
      this.anim('float', this.text(60 + i * 92, 196 - (i % 3) * 12, n, { size: 11, fill: '#cfd3da', weight: 700 }), { delay: i * 0.4, dur: 2.8 })).join('');
    return [
      this.bg('wall2'),
      WindowsBurstScene.WINDOWS.map((w, i) => this.window(w, i)).join(''),
      names,
      this.sfx(250, 40, 'CLICK.', { size: 20, color: '#eef1f5', rotate: -8, delay: 0.5 }),
      this.sfx(520, 70, 'CLICK.', { size: 20, color: '#eef1f5', rotate: 6, delay: 1.2 }),
      this.sfx(740, 40, 'CLICK.', { size: 20, color: '#eef1f5', rotate: -6, delay: 1.9 })
    ].join('');
  }
}

/** Gab at the left, a chat window filling the right. */
class ChatWindowScene extends Scene {
  static sound = 'chat';
  chatWindow(title) {
    return this.monitor({ x: 150, y: 14, w: 240, h: 196, pad: 8, rx: 8, screen: 'ui', neck: [18, 18], base: 90 })
      + '<rect x="158" y="22" width="224" height="20" fill="#8e99a8"/>'
      + this.text(166, 36, title, { size: 11, weight: 700, fill: '#fff' });
  }

  /** One chat line: coloured name, then the message. */
  line(y, name, msg, { delay, size = 11 } = {}) {
    const row = this.text(166, y, name, { size, weight: 700, fill: '#4b5262' }) + this.text(170 + name.length * size * 0.55, y, msg, { size, fill: '#333' });
    return delay === undefined ? row : this.pop(row, delay);
  }
}

class TooLoudScene extends ChatWindowScene {
  draw() {
    const clip = this.uid('chat');
    const names = ['zed', 'kai', 'nova', 'rex', 'lulu', 'b0b', 'ace', 'mimi', 'jinx', 'otto'];
    const lines = [...names, ...names].map((n, i) => this.line(56 + i * 15, n, ['lol', 'gg ez', 'SPAM SPAM', 'who?', 'brb', '!!!!!', 'xd', 'lmaooo', 'any1?', '>>>'][i % 10])).join('');
    return [
      this.bg(),
      this.chatWindow('#general  (2,481 online)'),
      `<clipPath id="${clip}"><rect x="158" y="44" width="224" height="158"/></clipPath>`,
      `<g clip-path="url(#${clip})">${this.anim('feed', `<g>${lines}</g>`, { dur: 1.6 })}</g>`,
      this.person('gab', { x: 8, y: 120, scale: 1.15, face: 'sad', phones: true }),
      '<rect y="236" width="400" height="24" class="floor"/>',
      this.think(14, 16, 120, 'Too loud.', { from: [70, 120], size: 15, delay: 0.6 })
    ].join('');
  }
}

class TooDeadScene extends ChatWindowScene {
  draw() {
    return [
      this.bg(),
      this.chatWindow('#general  (3 online)'),
      this.line(62, 'tom', 'anyone here?'),
      this.text(166, 78, 'Last message: 3 weeks ago', { size: 10, italic: true, fill: '#888' }),
      this.sfx(270, 160, 'cri… cri…', { size: 14, color: '#9aa3b0', rotate: 0, loop: 'blink' }),
      this.person('gab', { x: 8, y: 120, scale: 1.15, face: 'neutral', phones: true }),
      '<rect y="236" width="400" height="24" class="floor"/>',
      this.think(14, 16, 120, 'Too dead.', { from: [70, 120], size: 15, delay: 0.6 })
    ].join('');
  }
}

class FilipinoChatScene extends ChatWindowScene {
  draw() {
    return [
      this.bg('wall2'),
      this.monitor({ x: 20, y: 12, w: 360, h: 206, pad: 9, rx: 8, screen: 'ui', neck: [20, 16], base: 110 }),
      '<rect x="29" y="21" width="342" height="22" fill="#8e99a8"/>',
      this.text(38, 37, 'Pinoy Gamers  ·  #tambayan', { size: 12, weight: 700, fill: '#fff' }),
      ...[
        ['jm', 'hahahaha grabe ka talaga 😂'], ['ria', 'sino gusto mag-laro mamaya??'],
        ['kuya_b', 'ako! 🙋 g na g'], ['miko', 'tara!! 😂😂'], ['jessa', 'wait lang, kain muna 🍚']
      ].map(([n, m], i) => this.pop(this.text(40, 66 + i * 24, n, { size: 13, weight: 700, fill: '#4b5262' })
        + this.text(48 + n.length * 7.4, 66 + i * 24, m, { size: 13, fill: '#333' }), 0.3 + i * 0.5)),
      this.sfx(330, 196, 'HAHAHA', { size: 16, color: '#8e99a8', rotate: -6, delay: 1.5, loop: 'pulse' })
    ].join('');
  }
}

class LeansInScene extends Scene {
  static sound = 'chime';
  static size = [220, 260];

  draw() {
    return [
      this.bg(),
      this.anim('glow', '<ellipse cx="0" cy="150" rx="110" ry="120" style="fill:var(--glow)" opacity=".2"/>'),
      this.person('gab', { x: 20, y: 98, scale: 1.55, rotate: -8, face: 'smile', phones: true }),
      this.think(40, 12, 170, '...This one feels different.', { from: [100, 100], size: 13, delay: 0.5 })
    ].join('');
  }
}
