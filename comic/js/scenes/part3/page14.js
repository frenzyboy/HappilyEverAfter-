/* Part 3 · The Girl Who Joined — Page 14
   BZZT. No. Not now. "I have to end the stream." */

class PhoneBuzzScene extends Scene {
  static sound = 'buzz';
  static size = [240, 260];

  draw() {
    return [
      this.bg('wall2'),
      '<rect y="170" width="240" height="90" fill="#3b3a4a"/>',
      this.anim('shake', this.phone({ x: 70, y: 120, w: 100, h: 54, inset: 6, top: 6, bottom: 6, rx: 10, screen: '#ffd98a' })
        + this.text(120, 152, 'INCOMING', { size: 11, weight: 700, fill: '#333', anchor: 'middle' })),
      '<path d="M56 130 l-14 -8 M56 150 h-16 M184 130 l14 -8 M184 150 h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
      this.sfx(60, 60, 'BZZT.', { size: 24, color: '#fff', rotate: -10, delay: 0.1 }),
      this.sfx(130, 40, 'BZZT.', { size: 24, color: '#fff', rotate: 6, delay: 0.5 }),
      this.sfx(190, 86, 'BZZT.', { size: 24, color: '#fff', rotate: -4, delay: 0.9 })
    ].join('');
  }
}

class SmileDropsScene extends Scene {
  static sound = 'sad';
  static size = [260, 260];

  draw() {
    return [
      this.bg(),
      '<rect y="226" width="260" height="34" class="floor"/>',
      this.person('gab', { x: 50, y: 100, scale: 1.25, rotate: 8, face: 'smile', phones: true }),
      this.anim('fade', this.person('gab', { x: 50, y: 100, scale: 1.25, rotate: 8, face: 'sad', phones: true }), { delay: 0.6, once: true }),
      this.think(20, 14, 150, 'No. Not now.', { from: [110, 104], size: 15, delay: 1.0 })
    ].join('');
  }
}

class SorryScene extends Scene {
  static sound = 'chat';
  draw() {
    return [
      this.bg(),
      '<rect y="226" width="400" height="34" class="floor"/>',
      '<rect x="190" y="150" width="10" height="70" fill="#2a2d35"/><circle cx="195" cy="146" r="12" fill="#2a2d35"/>',
      this.person('gab', { x: 60, y: 104, scale: 1.2, rotate: 10, face: 'sad', phones: true, anim: 'talk' }),
      this.say(10, 12, 230, 'Ah, sorry, something came up. I have to end the stream.', { tail: [120, 110], pop: 0.3 }),
      this.herSay(226, 130, 164, 'Aww! Already? We were just getting started!', { tail: [400, 210], pop: 1.6 })
    ].join('');
  }
}
