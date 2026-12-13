/* The desk wall (front, where you start): Gab at his programmer's desk, writing to Hannah. Two screens: his main
   monitor (the letter; a button) and a code editor on an arm (red errors in mood 1, a passing build in mood 3),
   a rubber duck for debugging, a "{ code }" neon sign and a "fix bug" sticky. The clock on the wall tells
   the real time, the calendar is on this month (both buttons or live, see RoomWallScene), and clicking the
   monitor opens his desktop (Desktop, js/core/Desktop.js). Gab's face, thought, heart and screen follow his own mood (args.feeling); the room around him follows the room's. Mood: 1 sad at 3 am among cans and old drafts;
   2 calmer, tidier; 3 smiling, the cat on the desk, lilies on the shelf. */
class DeskWallScene extends RoomWallScene {
  static label = 'Desk';
  static focus = [140, 900];
  static alt = "Gab sits at his programmer's desk, a code editor on a second screen, typing to Hannah on his main monitor and thinking of her. A clock and a calendar hang on the wall.";

  #monitor() {
    const m = this.feeling, x = 650, y = 250, w = 180, h = 116;   // his screen shows how he feels
    const screen = { 1: '#1a1f2e', 2: '#26304a', 3: '#ffe6ef' }[m];
    let face;
    if (m === 3) {
      face = `<g class="mood-3">${this.use('heart', { x: x + w / 2, y: y + 44, scale: 2.6 })}</g>`
        + this.text(x + w / 2, y + 96, 'for Hannah', { size: 13, italic: true, weight: 700, fill: '#a3304b', anchor: 'middle' });
    } else {
      // a document, its words typed one by one, the caret blinking after them
      face = `<rect x="${x + 22}" y="${y + 16}" width="${w - 44}" height="${h - 30}" fill="#f4f1ec"/>`
        + this.anim('fade', this.text(x + 32, y + 36, 'Dear Hannah,', { size: 12, weight: 700, fill: '#333' }), { delay: 0.4, once: true })
        + this.anim('fade', this.text(x + 32, y + 56, "I'm sorry", { size: 12, fill: '#333' }), { delay: 1.4, once: true })
        + this.anim('fade', '<path d="M' + (x + 32) + ' ' + (y + 70) + ' h70 M' + (x + 32) + ' ' + (y + 82) + ' h52" stroke="#bbb" stroke-width="3"/>', { delay: 2.2, once: true })
        + this.anim('blink', `<rect x="${x + 92}" y="${y + 46}" width="2" height="13" fill="#333"/>`, { dur: 1 });
    }
    const body = this.monitor({ x, y, w, h, pad: 8, screen, neck: [18, 12], base: 70 }) + face
      + `<circle cx="${x + w - 12}" cy="${y + h - 5}" r="2" fill="${m === 1 ? '#5f9a52' : '#7cff9a'}"/>`;
    return this.button('computer', 'Use the computer', body, { cls: 'svg-monitor' });
  }

  /** His code editor on a monitor arm (left of him): line numbers, coloured code, the caret; red errors at night
      (mood 1), a passing build in full colour. */
  #codeScreen() {
    const m = this.mood, x = 330, y = 262, w = 150, h = 100;
    const cols = ['#c792ea', '#82aaff', '#c3e88d', '#ffcb6b', '#89ddff', '#f78c6c'];
    const lines = [[0, 60], [10, 80], [20, 50], [20, 72], [10, 40], [0, 20], [0, 66]].map(([ind, len], i) =>
      this.text(x + 12, y + 20 + i * 11, String(i + 1), { size: 7, fill: '#55607a' })
      + `<rect x="${x + 26 + ind}" y="${y + 14 + i * 11}" width="${len}" height="5" rx="2" fill="${cols[(i * 2) % cols.length]}"/>`
      + `<rect x="${x + 30 + ind + len}" y="${y + 14 + i * 11}" width="${len / 3}" height="5" rx="2" fill="${cols[(i * 2 + 3) % cols.length]}"/>`).join('');
    const status = m === 1
      ? `<rect x="${x + 8}" y="${y + h - 20}" width="${w - 16}" height="12" fill="#5a1d26"/>` + this.text(x + 14, y + h - 11, '✗ 3 errors', { size: 8, weight: 700, fill: '#ff8a8a' })
        + `<path d="M${x + 46} ${y + 41} q4 -3 8 0 t8 0 t8 0 t8 0" stroke="#ff5a5a" stroke-width="1.4" fill="none"/>`
      : m === 3 ? `<rect x="${x + 8}" y="${y + h - 20}" width="${w - 16}" height="12" fill="#1d4a2e"/>` + this.text(x + 14, y + h - 11, '✓ build passed', { size: 8, weight: 700, fill: '#8aff9a' })
        : `<rect x="${x + 8}" y="${y + h - 20}" width="${w - 16}" height="12" fill="#2a3350"/>` + this.text(x + 14, y + h - 11, '… compiling', { size: 8, weight: 700, fill: '#9ec5ff' });
    return `<path d="M${x + w / 2} ${y + h} V384 M${x + w / 2 - 30} 384 h60" stroke="#2f323d" stroke-width="8" stroke-linecap="round"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#22252b" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="3" fill="#1b1e28"/>`
      + `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="8" fill="#2a2e3b"/>` + [0, 1, 2].map(i => `<circle cx="${x + 12 + i * 7}" cy="${y + 10}" r="2" fill="${['#ff5f57', '#febc2e', '#28c840'][i]}"/>`).join('')
      + lines + this.anim('blink', `<rect x="${x + 98}" y="${y + 79}" width="2" height="8" fill="#fff"/>`, { dur: 1 }) + status;
  }

  /** A yellow rubber duck: he explains his bugs to it. */
  #duck(x, y) {
    return `<ellipse cx="${x}" cy="${y - 9}" rx="14" ry="10" fill="#ffd34e" stroke="#111" stroke-width="1.4"/>`
      + `<circle cx="${x + 8}" cy="${y - 22}" r="8" fill="#ffd34e" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${x + 15} ${y - 22} l8 2 l-8 3z" fill="#ff9a3c" stroke="#111" stroke-width="1"/><circle cx="${x + 10}" cy="${y - 24}" r="1.6" fill="#111"/>`;
  }

  /** A little neon sign over the desk: { code }. */
  #neon(x, y) {
    const on = this.night || this.mood === 3;
    return `<rect x="${x - 58}" y="${y - 22}" width="116" height="40" rx="8" fill="#1b1e28" stroke="#111" stroke-width="2"/>`
      + (on ? this.anim('glow', this.text(x, y + 8, '{ code }', { size: 22, display: true, fill: '#7cf0ff', anchor: 'middle', spacing: 2 }), { dur: 2.6 })
        : this.text(x, y + 8, '{ code }', { size: 22, display: true, fill: '#5d7a84', anchor: 'middle', spacing: 2 }));
  }

  #screenGlow() {
    const id = this.uid('screenglow');
    return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#9ec5ff" stop-opacity=".35"/><stop offset="1" stop-color="#9ec5ff" stop-opacity="0"/></radialGradient></defs>`
      + this.anim('glow', `<circle cx="720" cy="300" r="190" fill="url(#${id})"/>`, { dur: 3 });
  }

  draw() {
    const m = this.mood;
    const sticky = (x, y, r, fill, mark = '') => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-17" y="-17" width="34" height="34" fill="${fill}" stroke="#00000030"/>${mark}</g>`;
    const f = this.feeling;   // Gab's mood: his face, motion, thought and heart
    const long = (this.args.thought || '').length > 26;
    const face = { 1: 'sad', 2: 'calm', 3: 'smile' }[f], motion = { 1: 'sigh', 2: 'breathe', 3: 'bob' }[f];
    return [
      this.shell(),
      '<ellipse cx="560" cy="566" rx="320" ry="40" fill="#5d5270" opacity=".45"/>',
      // a tall plant in the corner
      '<path d="M70 472 h50 l-6 -54 h-38z" fill="#c98a6b" stroke="#111" stroke-width="1.8"/>',
      this.anim('sway', '<path d="M95 420 Q70 360 50 330 M95 420 Q100 340 92 300 M95 420 Q124 360 140 336" stroke="#4d6b45" stroke-width="5" fill="none"/>'
        + '<ellipse cx="50" cy="330" rx="16" ry="9" fill="#7d8a76" transform="rotate(-30 50 330)"/><ellipse cx="92" cy="300" rx="9" ry="17" fill="#7d8a76"/><ellipse cx="140" cy="336" rx="16" ry="9" fill="#7d8a76" transform="rotate(30 140 336)"/>', { dur: 6 }),
      // the calendar and sticky notes; the clock on the real time
      this.wallCalendar(160, 104, { w: 104 }),
      sticky(300, 150, -8, '#fff27a', '<path d="M-9 -4 h18 M-9 3 h13" stroke="#b9a640" stroke-width="1.6"/>'),
      sticky(298, 206, 6, '#ffc4d0', '<g transform="translate(0 -6)"><use href="#heart"/></g>'),
      sticky(200, 276, 4, '#c8e6ff', this.text(0, -2, 'fix', { size: 10, weight: 700, fill: '#3a5a80', anchor: 'middle' }) + this.text(0, 10, 'bug', { size: 10, weight: 700, fill: '#3a5a80', anchor: 'middle' })),
      this.#neon(318, 52),
      this.liveClock(452, 82, 36),
      // a wall shelf on the right: a figurine, a speaker, and (mood 3) the lilies
      '<rect x="910" y="226" width="160" height="10" fill="#8a6a55" stroke="#111" stroke-width="1.6"/>',
      '<rect x="924" y="178" width="34" height="48" rx="4" fill="#2f323d" stroke="#111" stroke-width="1.6"/><circle cx="941" cy="196" r="9" fill="#555"/><circle cx="941" cy="215" r="5" fill="#555"/>',
      '<path d="M1040 226 v-12 h-14 v12 M1033 214 v-20" stroke="#111" stroke-width="2" fill="#c22a20"/><circle cx="1033" cy="188" r="8" fill="#e0a400" stroke="#111" stroke-width="1.6"/>',
      m === 3 ? '<path d="M993 196 Q982 170 964 152 M993 196 Q994 160 996 132 M993 196 Q1006 172 1026 156" stroke="#5f9a52" stroke-width="3" fill="none" stroke-linecap="round"/>'
        + '<path d="M988 182 q-16 -4 -20 -16 q14 2 20 16z M1000 180 q14 -8 24 -2 q-12 8 -24 2z" fill="#7fb36d" stroke="#4f7f44" stroke-width="1"/>'
        + this.lily(964, 152, { scale: 0.5, rotate: -22, delay: 0.3 }) + this.lily(996, 132, { scale: 0.55, delay: 0.5 }) + this.lily(1026, 156, { scale: 0.5, rotate: 20, delay: 0.7 })
        + '<path d="M978 226 h30 l-4 -34 h-22z" fill="#c8e6ff" stroke="#111" stroke-width="1.6" opacity=".92"/><path d="M984 200 v20" stroke="#fff" stroke-width="2" opacity=".7"/>' : '',
      // the code screen's light over the desk (not by day) and the main screen's cool glow
      m < 3 || this.night ? this.softGlow(360, 330, 200, 'lamp', { opacity: m === 1 ? 0.55 : 0.4 }) : '',
      m < 3 ? this.#screenGlow() : '',
      // his chair, behind him
      '<rect x="472" y="292" width="156" height="130" rx="18" fill="#3e4250" stroke="#111" stroke-width="2"/>',
      // Gab
      this.person('gab', { x: 470, y: 214, scale: 1.6, rotate: f === 1 ? 3 : 0, face, anim: motion }),
      // the desk
      '<rect x="300" y="384" width="580" height="20" rx="3" fill="#8a6a55" stroke="#111" stroke-width="2"/>',
      '<rect x="310" y="404" width="560" height="10" fill="#6b4f3e"/>',
      '<path d="M318 414 V552 M862 414 V552" stroke="#6b4f3e" stroke-width="12" stroke-linecap="round"/>',
      // under it: the PC tower, the chair, his legs and shoes
      `<rect x="770" y="420" width="56" height="132" rx="4" fill="#22252b" stroke="#111" stroke-width="2"/>`
        + this.anim('glow', `<rect x="778" y="430" width="6" height="110" rx="3" fill="${m === 1 ? '#6a7a9a' : '#ff6fd8'}"/>`, { dur: 3 }),
      '<rect x="486" y="414" width="128" height="16" rx="4" fill="#2f323d" stroke="#111" stroke-width="1.4"/>',
      '<path d="M500 430 V530 M600 430 V530" stroke="#2f323d" stroke-width="7" stroke-linecap="round"/>',
      '<path d="M524 416 L518 522 M576 416 L582 522" stroke="#3d4a63" stroke-width="30" stroke-linecap="round"/>',
      '<ellipse cx="512" cy="530" rx="22" ry="9" fill="#22252b"/><ellipse cx="588" cy="530" rx="22" ry="9" fill="#22252b"/>',
      // the computer: monitor, keyboard (his hands on it), mouse
      this.#monitor(),
      '<path d="M494 386 L506 374 H610 L620 386Z" fill="#2f323d" stroke="#111" stroke-width="1.6"/>',
      '<path d="M512 378 h92 M508 382 h100" stroke="#5d6675" stroke-width="2" stroke-dasharray="5 2"/>',
      this.anim('talk', this.arm(492, 356, 528, 380, { width: 20 }) + this.arm(606, 356, 590, 380, { width: 20 }), { dur: 0.5 }),
      '<ellipse cx="640" cy="382" rx="9" ry="5" fill="#2f323d" stroke="#111" stroke-width="1.4"/>',
      // his code editor on its arm, the rubber duck, the mug
      this.#codeScreen(),
      this.#duck(318, 384),
      '<rect x="842" y="352" width="28" height="32" rx="4" fill="#f4f1ec" stroke="#111" stroke-width="1.6"/><path d="M870 360 q12 5 0 14" fill="none" stroke="#111" stroke-width="2"/>',
      m < 3 ? '<path d="M850 346 q4 -10 0 -18 M862 346 q4 -10 0 -18" stroke="#c9cdd6" stroke-width="2" fill="none" opacity=".7"/>' : '',
      // the mess: cans and old drafts at night, fewer at dawn, gone by day (when the cat sleeps on the desk)
      m === 1 ? this.can(420, 384) + this.can(444, 384, { color: '#3a6fd0' }) + this.can(400, 384, { down: true }) : '',
      m === 2 ? this.can(430, 384) : '',
      m === 3 ? this.pet(0, 420, 384, { pose: 'loaf', scale: 0.9 }) : '',
      // the bin and the floor
      '<path d="M920 476 L964 476 L956 544 L928 544Z" fill="#6b7080" stroke="#111" stroke-width="1.8"/>',
      m < 3 ? this.paperBall(932, 470) + this.paperBall(952, 466, 10) : '',
      m === 1 ? this.paperBall(860, 590) + this.paperBall(380, 600, 12) + this.paperBall(990, 560, 10) + this.can(680, 600, { down: true, color: '#3a6fd0' })
        + '<path d="M1000 520 Q1040 500 1080 520 Q1096 552 1064 566 Q1032 548 1008 566 Q984 548 1000 520Z" style="fill:var(--shirt)" stroke="#111" stroke-width="1.6"/>' : '',
      m === 2 ? this.paperBall(860, 590) : '',
      // thinking of her: her face in full colour, and what he wants to say
      // (a long thought wraps onto two lines, in a slightly bigger bubble)
      this.thought(long ? 580 : 600, 10, long ? 300 : 260, long ? 180 : 168, '', { fromX: 560, fromY: 220, delay: 0.3 }),
      this.pop(`<g class="mood-3">${this.person('hannah', { x: 697, y: 20, scale: 0.66, face: f === 3 ? 'love' : 'smile' })}</g>`, 0.9),
      this.anim('fade', long
        ? this.lines(730, 134, Svg.wrap(this.args.thought, 20), { size: 17, weight: 700, italic: true, fill: '#3a2a24' })
        : this.text(730, 158, this.args.thought || '', { size: 19, weight: 700, italic: true, fill: '#3a2a24', anchor: 'middle' }), { delay: 1.6, once: true }),
      this.anim('float', f === 1 ? this.mendedHeart(830, 44, 1.5) : `<g class="mood-3">${this.use('heart', { x: 848, y: 52, scale: 1.6 })}</g>`, { dur: 3 })
    ].join('');
  }
}
