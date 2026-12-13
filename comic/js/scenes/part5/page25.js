/* Part 5 · Caught — Page 25
   "You're just saying that." Her favourite, almost deleted. "Don't." The call ends; the room isn't empty. */

class JustSayingScene extends CallScene {
  static sound = 'chat';
  static size = [600, 260];

  draw() {
    return [
      // her room | his room, split at the middle (phones cut this panel there)
      '<rect width="300" height="260" class="wall2"/><rect x="300" width="300" height="260" class="wall"/>',
      '<rect y="226" width="600" height="34" class="floor"/>',
      '<rect x="22" y="24" width="64" height="56" rx="4" fill="#fff6d8" stroke="#e8c9a8" stroke-width="4"/>',
      // Hannah hugging a pillow, the phone at her ear
      this.person('hannah', { x: 50, y: 104, scale: 1.3, face: 'calm', blush: true, anim: 'sway' }),
      `<rect x="54" y="140" width="14" height="30" rx="3" fill="${Svg.BEZEL}"/>`,
      '<rect x="70" y="200" width="100" height="62" rx="20" fill="#ffd1dc" stroke="#00000025" stroke-width="3"/>',
      // Gab, firm
      this.person('gab', { x: 430, y: 104, scale: 1.3, face: 'neutral' }),
      `<rect x="434" y="140" width="14" height="30" rx="3" fill="${Svg.BEZEL}"/>`,
      '<path d="M300 0 L292 52 L308 104 L292 156 L308 208 L300 260" stroke="#111" stroke-width="4" fill="none"/>',
      this.herSay(130, 30, 150, "…You're just saying that.", { tail: [120, 110], pop: 0.4 }),
      this.say(316, 24, 150, "I'm not. I played one of them three times.", { tail: [440, 112], pop: 1.5 })
    ].join('');
  }
}

class PillowPeekScene extends CallScene {
  static sound = 'hum';
  static size = [260, 260];

  draw() {
    return [
      this.bg('wall2'),
      // peeking over the pillow
      this.person('hannah', { x: 60, y: 110, scale: 1.4, face: 'love', blush: true }),
      this.anim('bob', '<rect x="40" y="180" width="180" height="90" rx="28" fill="#ffd1dc" stroke="#00000025" stroke-width="3"/>', { dur: 1.4 }),
      this.herSay(14, 12, 232, "Ugh, I hate hearing my own voice. …Which one did you like best?", { size: 13, tail: [130, 112], pop: 0.4 })
    ].join('');
  }
}

class FavouriteScene extends CallScene {
  static sound = 'music';
  static size = [260, 260];

  draw() {
    return [
      this.bg('wall2'),
      this.person('hannah', { x: 50, y: 100, scale: 1.6, face: 'smile', blush: true }),
      `<rect x="56" y="146" width="16" height="36" rx="3" fill="${Svg.BEZEL}"/>`,
      this.herSay(16, 12, 228, "That one's my favourite too. I almost deleted it.", { tail: [140, 104], pop: 0.4 }),
      this.animated('note', 'float', [{ x: 214, y: 150 }, { x: 34, y: 120, scale: 0.8 }, { x: 226, y: 210, scale: 0.7 }], { step: 0.6 })
    ].join('');
  }
}

class DontDeleteScene extends CallScene {
  static sound = 'thud';
  static size = [260, 260];

  draw() {
    return [
      this.bg(),
      // leaning in, quick and serious
      this.person('gab', { x: 46, y: 96, scale: 1.65, face: 'neutral' }),
      `<rect x="52" y="146" width="16" height="36" rx="3" fill="${Svg.BEZEL}"/>`,
      this.say(16, 12, 228, "Don't. Don't delete any of them.", { size: 16, tail: [140, 100], pop: 0.4, display: true })
    ].join('');
  }
}

class CallEndedScene extends CallScene {
  static sound = 'hum';
  static size = [600, 260];

  draw() {
    return [
      // evening: the same room, a warm lamp
      this.bg(),
      '<rect x="470" y="22" width="80" height="70" rx="4" fill="#3b4a78" stroke="#e8c9a8" stroke-width="5"/>',
      this.stars([[490, 40], [528, 56], [506, 74]]),
      '<rect y="226" width="600" height="34" class="floor"/>',
      this.bed(70, 196, 380, { paint: '#f7d7c4' }),
      // lying back, smiling at the ceiling, the phone on his chest
      this.anim('bob', this.person('gab', { x: 38, y: 236, scale: 0.95, rotate: -90, face: 'smile', blush: true }), { dur: 3 }),
      '<rect x="160" y="168" width="58" height="34" rx="6" fill="#16181d"/>',
      '<rect x="164" y="172" width="50" height="26" rx="4" fill="#2a2f3a"/>',
      this.text(189, 183, 'Call ended', { size: 7, fill: '#fff', anchor: 'middle' }),
      this.text(189, 193, '2:14:07', { size: 8, weight: 700, fill: '#ffd36e', anchor: 'middle' }),
      this.animated('heart', 'float', [{ x: 250, y: 120, scale: 0.8 }, { x: 300, y: 100, scale: 0.6 }], { step: 0.9 })
    ].join('');
  }
}
