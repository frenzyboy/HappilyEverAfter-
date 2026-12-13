/* Part 4 · Her Voice — Page 17
   Morning: she accepted. Bolt upright. Three deleted openers, one sent. Typing… "The minimalist!" */

/**
 * Phone close-ups: their chat, and Hannah's Instagram. Chatting starts in Part 4,
 * so this base loads here and Part 5 (pages 21–25) extends it too.
 */
class PhoneChatScene extends Scene {
  static sound = 'chat';
  /** A big phone, white screen. */
  bigPhone(x, y, w, h) {
    return this.phone({ x, y, w, h, inset: 9, top: 22, bottom: 22, rx: 22, screen: '#fff' });
  }

  /** A big phone open on their chat: grey header bar with her gold tag. */
  chatPhone(x, y, w, h) {
    return this.bigPhone(x, y, w, h)
      + `<rect x="${x + 9}" y="${y + 22}" width="${w - 18}" height="30" fill="#f4f1ec"/>`
      + this.herTag(x + w / 2, y + 37, { size: 10, glow: false });
  }

  /** Her old post, w wide at (x, y): handle, sunset photo, the heart (liked: red), and its date. */
  post(x, y, w, { liked = true, pulse = false } = {}) {
    const ph = w * 0.82;
    let heart = liked
      ? `<g transform="translate(${x + 18},${y + 30 + ph}) scale(1.3)"><use href="#heart"/></g>`
      : `<path d="M${x + 18} ${y + 34 + ph} c0 -5 -9 -6 -9 1 c0 5 9 10 9 12 c0 -2 9 -7 9 -12 c0 -7 -9 -6 -9 -1z" fill="none" stroke="#333" stroke-width="2"/>`;
    if (pulse) heart = this.anim('pulse', heart, { dur: 1 });
    return `<circle cx="${x + 12}" cy="${y + 10}" r="8" fill="#ffc94d" stroke="#b9800f" stroke-width="1.5"/>`
      + this.text(x + 26, y + 14, 'hannah.sings', { size: 11, weight: 700, fill: '#333' })
      + `<rect x="${x}" y="${y + 24}" width="${w}" height="${ph}" fill="#ffb07a"/>`
      + `<circle cx="${x + w * 0.62}" cy="${y + 24 + ph * 0.55}" r="${w * 0.12}" fill="#ffe2a6"/>`
      + `<rect x="${x}" y="${y + 24 + ph * 0.62}" width="${w}" height="${ph * 0.38}" fill="#e98a6b"/>`
      + `<path d="M${x + 10} ${y + 24 + ph * 0.75} h${w * 0.3} M${x + w * 0.5} ${y + 24 + ph * 0.86} h${w * 0.35}" stroke="#ffe2a6" stroke-width="3"/>`
      + heart + this.text(x, y + ph + 58, '2 years ago', { size: 10, fill: '#999' });
  }

  /** A chat message: his are blue on the right, hers cream with a gold edge on the left. */
  msg(x, y, w, str, { mine = false, delay, size = 14 } = {}) {
    const opts = mine ? { paint: '#4767a0', color: '#fff', stroke: '#2f4a78', size } : { paint: '#fff3d2', stroke: '#b9800f', size };
    const m = this.say(x, y, w, str, opts);
    return delay === undefined ? m : this.pop(m, delay);
  }

  /** A thumb reaching up from the bottom edge, its tip at (x, y). */
  thumb(x, y) {
    return `<path d="M${x - 14} 300 L${x - 18} ${y + 16} Q${x - 18} ${y} ${x} ${y} Q${x + 18} ${y} ${x + 18} ${y + 16} L${x + 26} 300Z" style="fill:var(--skin)" stroke="#00000035" stroke-width="2"/>`;
  }
}

/** Gab's bedroom in the morning, with the bed seen from the side. */
class MorningBedScene extends PhoneChatScene {
  room() {
    return this.bg()
      + `<rect x="${this.w - 110}" y="22" width="80" height="70" rx="4" fill="#fff6d8" stroke="#e8c9a8" stroke-width="5"/>`
      + `<path d="M${this.w - 70} 22 V92 M${this.w - 110} 57 H${this.w - 30}" stroke="#e8c9a8" stroke-width="4"/>`
      + `<rect y="226" width="${this.w}" height="34" class="floor"/>`;
  }

  /** Gab lying with his head on the pillow (the bed from Part 1's nights). */
  lying(face, { blush = false } = {}) {
    return this.person('gab', { x: 38, y: 236, scale: 0.95, rotate: -90, face, blush });
  }
}

class AcceptedScene extends MorningBedScene {
  static sound = 'ding';
  draw() {
    return [
      this.room(),
      this.bed(70, 196, 170, { paint: '#f7d7c4' }),
      this.lying('wow'),
      // the notification lights his face gold
      this.anim('glow', '<ellipse cx="100" cy="186" rx="80" ry="46" style="fill:var(--gold)" opacity=".3"/>'),
      this.phone({ x: 196, y: 40, w: 132, h: 200, inset: 8, top: 18, bottom: 18, rx: 18, screen: '#fff8e6' }),
      this.anim('drop', '<rect x="208" y="70" width="108" height="78" rx="10" fill="#fff" stroke="#b9800f" stroke-width="2"/>'
        + '<circle cx="226" cy="90" r="10" style="fill:var(--gold)" stroke="#b9800f" stroke-width="1.5"/>'
        + this.text(226, 95, 'H', { size: 13, weight: 700, fill: '#3a2a10', anchor: 'middle' })
        + this.text(242, 95, 'Hannah', { size: 13, weight: 700, fill: '#333' })
        + this.lines(262, 118, ['accepted your', 'friend request.'], { size: 12, fill: '#555' }), { delay: 0.3, once: true }),
      this.anim('glow', '<rect x="204" y="58" width="116" height="164" rx="10" style="fill:var(--gold)" opacity=".2"/>', { delay: 0.6 }),
      this.say(110, 60, 64, '!!!', { size: 22, display: true, tail: [100, 150], pop: 1.0 })
    ].join('');
  }
}

class BoltUprightScene extends MorningBedScene {
  static sound = 'thud';
  static size = [260, 260];

  draw() {
    return [
      this.room(),
      // sitting bolt upright, the blanket flung off
      this.person('gab', { x: 50, y: 104, scale: 1.2, face: 'wow', blush: true, anim: 'jump' }),
      '<path d="M0 260 Q30 212 120 222 Q210 214 260 236 V260Z" fill="#f7d7c4" stroke="#00000025" stroke-width="3"/>',
      // the phone, nearly flying out of his hand
      this.anim('buzz', '<g transform="translate(206,150) rotate(24)"><rect x="-14" y="-24" width="28" height="48" rx="5" fill="#16181d"/><rect x="-11" y="-20" width="22" height="38" rx="3" fill="#fff8e6"/></g>'
        + '<path d="M182 120 l-10 -8 M192 112 l-4 -12 M230 124 l10 -8" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>', { dur: 0.3 }),
      this.sfx(40, 232, 'FWUMP!', { size: 28, color: '#ff6f61', rotate: -8, delay: 0.1 }),
      this.think(10, 8, 240, 'She added me back. She actually added me back!', { from: [110, 104], size: 13, delay: 0.6 })
    ].join('');
  }
}

class CrossedOutScene extends PhoneChatScene {
  static sound = 'type';

  /** A deleted opener, floating beside the phone with a red line through it. */
  crossed(x, y, str, { size = 20, rotate = 0, delay = 0 } = {}) {
    const w = str.length * size * 0.5;
    return this.pop(`<g transform="translate(${x},${y}) rotate(${rotate})">`
      + this.text(0, 0, str, { size, weight: 700, fill: '#5a4a44' })
      + `<line x1="-4" y1="-5" x2="${w + 4}" y2="-4" stroke="#e0483c" stroke-width="3" stroke-linecap="round"/></g>`, delay);
  }

  draw() {
    const keys = [0, 1, 2].map(r => Array.from({ length: 8 - r }, (_, k) =>
      `<rect x="${153 + r * 7 + k * 15}" y="${172 + r * 18}" width="12" height="14" rx="2" fill="#fff" stroke="#c9c4bc"/>`).join('')).join('');
    return [
      this.bg('wall2'),
      this.chatPhone(134, 14, 152, 290),
      // the keyboard, his thumbs over it
      '<rect x="143" y="164" width="134" height="76" fill="#e4e0da"/>', keys,
      this.anim('bob', this.thumb(168, 200), { dur: 0.5 }),
      this.anim('bob', this.thumb(248, 196), { dur: 0.5, delay: 0.25 }),
      // three openers, typed and deleted
      this.crossed(30, 56, 'Hey.', { size: 24, rotate: -8, delay: 0.3 }),
      this.crossed(292, 70, 'Hello there!', { size: 16, rotate: 6, delay: 0.9 }),
      this.crossed(6, 150, 'Hi stream girl', { size: 16, rotate: -4, delay: 1.5 }),
      // the one he sends
      this.msg(150, 64, 130, "Hi! It's Gab, from the room yesterday.", { mine: true, delay: 2.3, size: 15 })
    ].join('');
  }
}

class HoldBreathScene extends PhoneChatScene {
  static sound = 'heart';
  static size = [260, 260];

  draw() {
    const dots = [0, 1, 2].map(i => this.anim('blink', `<circle cx="${174 + i * 16}" cy="48" r="5" fill="#b9800f"/>`, { delay: i * 0.2 })).join('');
    return [
      this.bg(),
      // cheeks puffed, holding his breath
      this.person('gab', { x: 20, y: 80, scale: 1.6, face: 'wow', blush: true, anim: 'breathe' }),
      '<rect x="160" y="210" width="40" height="50" rx="6" fill="#16181d"/>',
      this.arm(220, 270, 190, 236, { width: 15 }),
      // her typing dots
      this.pop(`<rect x="152" y="30" width="80" height="36" rx="18" fill="#fff3d2" stroke="#b9800f" stroke-width="2"/>${dots}`, 0.3),
      this.sfx(24, 60, '...', { size: 48, color: '#a08070', rotate: 0, loop: 'blink' })
    ].join('');
  }
}

class HerReplyScene extends PhoneChatScene {
  static sound = 'sparkle';
  draw() {
    return [
      this.bg('wall2'),
      this.chatPhone(90, 8, 220, 320),
      `<g opacity=".55">${this.msg(150, 62, 148, "Hi! It's Gab, from the room yesterday.", { mine: true, size: 14 })}</g>`,
      this.msg(102, 150, 180, 'The minimalist! Hahaha. Hi Gab!', { delay: 0.4, size: 20 }),
      this.animated('spark', 'twinkle', [{ x: 56, y: 70 }, { x: 350, y: 130, scale: 0.8 }, { x: 46, y: 200, scale: 0.6 }, { x: 352, y: 40, scale: 0.6 }], { step: 0.4 })
    ].join('');
  }
}

class FlopBackScene extends MorningBedScene {
  static sound = 'heart';
  static size = [600, 260];

  draw() {
    return [
      this.room(),
      this.bed(70, 196, 380, { paint: '#f7d7c4' }),
      // flopped back on the pillow, grinning at the ceiling, the phone on his chest
      this.anim('bob', this.lying('laugh', { blush: true })),
      '<rect x="164" y="176" width="44" height="26" rx="5" fill="#16181d"/>',
      this.anim('glow', '<ellipse cx="186" cy="170" rx="40" ry="16" style="fill:var(--gold)" opacity=".35"/>'),
      this.animated('heart', 'float', [{ x: 120, y: 120 }, { x: 200, y: 100, scale: 0.8 }, { x: 250, y: 130, scale: 0.7 }, { x: 160, y: 80, scale: 0.6 }], { step: 0.7 }),
      this.animated('spark', 'twinkle', [{ x: 380, y: 140 }, { x: 440, y: 120, scale: 0.7 }, { x: 330, y: 110, scale: 0.6 }], { step: 0.5 })
    ].join('');
  }
}
