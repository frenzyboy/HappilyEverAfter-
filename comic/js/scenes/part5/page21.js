/* Part 5 · Caught — Page 21 (title page)
   The morning after: a red heart under a photo from two years ago. */

/* PhoneChatScene (the phone, her post, chat messages) is in part4/page17.js. */

class CaughtTitleScene extends PhoneChatScene {
  static sound = 'ding';
  static size = [480, 320];

  draw() {
    const { kicker = '', title = '' } = this.args;
    return [
      this.bg(),
      // morning light
      '<rect x="190" y="110" width="90" height="80" rx="4" fill="#fff6d8" stroke="#e8c9a8" stroke-width="5"/><path d="M235 110 V190 M190 150 H280" stroke="#e8c9a8" stroke-width="4"/>',
      '<rect y="260" width="480" height="60" class="floor"/>',
      // Gab sitting up in bed, frozen
      '<rect x="0" y="236" width="270" height="84" rx="10" class="chip"/>',
      this.person('gab', { x: 46, y: 170, scale: 1.15, face: 'wow' }),
      '<path d="M0 262 Q130 240 270 262 V320 H0Z" fill="#f7d7c4"/>',
      this.sfx(180, 196, '!!', { size: 34, color: '#ff6f61', rotate: 10, delay: 0.8, loop: 'pulse' }),
      // what he's staring at
      this.bigPhone(312, 100, 150, 214),
      this.post(324, 128, 126, { pulse: true }),
      this.pop('<rect x="316" y="276" width="142" height="22" rx="6" fill="#2a2d35"/>'
        + this.text(387, 291, '♥ You liked this post', { size: 11, weight: 700, fill: '#fff', anchor: 'middle' }), 1.2),
      this.anim('fade', this.text(240, 34, kicker, { size: 15, weight: 700, fill: '#7a5a4a', anchor: 'middle', spacing: 3 }), { delay: 0.2, once: true }),
      this.anim('drop', `<text x="240" y="82" font-size="50" class="display sfx" fill="#ff6f61" text-anchor="middle" style="stroke:#3a2a24;letter-spacing:3px">${Svg.esc(title)}</text>`, { delay: 0.4, once: true })
    ].join('');
  }
}
