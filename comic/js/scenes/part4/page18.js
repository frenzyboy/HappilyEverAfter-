/* Part 4 · Her Voice — Page 18
   Chatting through the day: at work, between sets. Then the question he almost doesn't send. */

class SplitDayScene extends PhoneChatScene {
  static sound = 'chat';
  static size = [600, 260];

  draw() {
    return [
      // his office | his workout corner, split at the middle (phones cut this panel there)
      '<rect width="300" height="260" class="wall"/><rect x="300" width="300" height="260" class="wall2"/>',
      '<rect y="226" width="600" height="34" class="floor"/>',
      // at work: the office monitor, the phone sneaked under the desk
      this.monitor({ x: 196, y: 120, w: 90, h: 64, pad: 6, rx: 5, screen: 'screen', neck: [10, 14], base: 40 }),
      '<rect x="20" y="200" width="270" height="12" fill="#8a6f5c"/>',
      this.person('gab', { x: 30, y: 92, scale: 1.1, rotate: 8, face: 'smile' }),
      '<rect x="126" y="184" width="22" height="34" rx="4" fill="#16181d"/>',
      this.anim('glow', '<ellipse cx="137" cy="196" rx="26" ry="20" style="fill:var(--gold)" opacity=".35"/>'),
      this.msg(150, 12, 140, 'So what do you do for work?', { delay: 0.3, size: 13 }),
      this.msg(160, 70, 128, 'Office stuff. Boring. You?', { mine: true, delay: 1.3, size: 13 }),
      // between sets: the pull-up bar, the phone on the shelf
      '<line x1="330" y1="34" x2="470" y2="34" stroke="#555" stroke-width="7" stroke-linecap="round"/>',
      '<line x1="334" y1="20" x2="334" y2="48" stroke="#555" stroke-width="5"/><line x1="466" y1="20" x2="466" y2="48" stroke="#555" stroke-width="5"/>',
      '<rect x="490" y="140" width="96" height="8" fill="#8a6f5c"/>',
      '<rect x="520" y="104" width="22" height="36" rx="4" fill="#16181d"/>',
      this.anim('glow', '<ellipse cx="531" cy="120" rx="26" ry="22" style="fill:var(--gold)" opacity=".35"/>'),
      this.anim('float', '<path d="M352 128 q4 6 0 9 q-4 -3 0 -9z" fill="#a9c6e8"/>', { dur: 1.6 }),
      this.person('gab', { x: 340, y: 104, scale: 1.1, rotate: 6, face: 'laugh', anim: 'bob' }),
      this.msg(490, 56, 90, 'Guess!', { delay: 2.3, size: 16 }),
      '<path d="M300 0 L292 52 L308 104 L292 156 L308 208 L300 260" stroke="#111" stroke-width="4" fill="none"/>'
    ].join('');
  }
}

class HesitateScene extends PhoneChatScene {
  static sound = 'heart';
  static size = [260, 260];

  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 0, y: 112, scale: 1.2, face: 'neutral', blush: true, anim: 'sigh' }),
      // the phone: the question typed, not sent; his thumb hovering over Send
      this.phone({ x: 136, y: 118, w: 116, h: 190, inset: 7, top: 14, bottom: 14, rx: 16, screen: '#fff' }),
      '<rect x="143" y="190" width="102" height="46" rx="8" fill="#eef0f4" stroke="#c9ccd3"/>',
      this.lines(183, 208, ['Do you have', 'Instagram?'], { size: 13, fill: '#333' }),
      '<circle cx="228" cy="216" r="9" fill="#4767a0"/><path d="M224 216 h8 M229 212 l4 4 l-4 4" stroke="#fff" stroke-width="2" fill="none"/>',
      this.anim('bob', this.thumb(222, 232), { dur: 1 }),
      this.think(8, 6, 244, "Is it weird to ask? It's probably weird to ask.", { from: [70, 112], size: 13, delay: 0.5 })
    ].join('');
  }
}

class SendItScene extends PhoneChatScene {
  static sound = 'chat';
  static size = [260, 260];

  draw() {
    return [
      this.bg('wall2'),
      this.chatPhone(30, 8, 200, 320),
      // it whooshes up into the chat
      this.anim('slidein', this.msg(92, 120, 124, 'Do you have Instagram?', { mine: true, size: 14 })
        + '<path d="M118 178 v26 M150 184 v34 M182 178 v26" stroke="#4767a0" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>',
        { delay: 0.3, once: true, vars: { fx: '0px' } }),
      this.anim('drop', this.thumb(196, 230), { delay: 0, once: true })
    ].join('');
  }
}

class InstantReplyScene extends PhoneChatScene {
  static sound = 'ding';
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 6, y: 126, scale: 1.1, face: 'wow' }),
      this.chatPhone(150, 8, 230, 320),
      `<g opacity=".55">${this.msg(240, 64, 128, 'Do you have Instagram?', { mine: true, size: 12 })}</g>`,
      // her answer, no hesitation at all
      this.msg(166, 110, 130, 'Sure! Here :)', { delay: 0.2, size: 16 }),
      this.pop('<rect x="166" y="156" width="170" height="44" rx="12" fill="#fff" stroke="#b9800f" stroke-width="2"/>'
        + '<rect x="176" y="164" width="28" height="28" rx="8" style="fill:var(--her)"/>'
        + '<circle cx="190" cy="178" r="6" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="198" cy="170" r="1.8" fill="#fff"/>'
        + this.text(212, 184, '@hannah.sings', { size: 14, weight: 700, fill: '#4767a0' })
        + '<line x1="212" y1="188" x2="320" y2="188" stroke="#4767a0" stroke-width="1.5"/>', 0.7),
      this.think(6, 10, 140, 'That was... easy.', { from: [60, 126], size: 14, delay: 1.5 })
    ].join('');
  }
}
