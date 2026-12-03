/* Part 3 · Hannah */

class HannahJoinsScene extends Scene {
  draw() {
    return this.bg() + this.roomScreen({
      banner: '★ Hannah joined the room!',
      slots: [{ who: 'gab', face: 'wow' }, { who: 'hannah', face: 'smile', highlight: true }, null, null],
      footer: '2/4 players'
    }) + this.use('spark', { x: 212, y: 72, scale: 0.8 });
  }
}

class LaughingTogetherScene extends Scene {
  draw() {
    return [
      this.splitBg('wall', 'wall2'),
      this.person('gab', { x: 28, y: 84, scale: 1.45, face: 'laugh', phones: true, blush: true }),
      this.person('hannah', { x: 228, y: 84, scale: 1.45, face: 'laugh', phones: true, blush: true }),
      this.bubble(22, 16, 130, 38, 'HAHAHA!', { size: 22, display: true, tail: [70, 54, 84, 54, 72, 68] }),
      this.bubble(236, 16, 150, 38, 'HAHA no way!', { size: 20, display: true, tail: [300, 54, 314, 54, 304, 68] }),
      this.uses('spark', [{ x: 176, y: 100, scale: 0.7 }, { x: 222, y: 120, scale: 0.6 }])
    ].join('');
  }
}

class EndStreamScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 20, y: 72, scale: 1.55, face: 'sad' }),
      this.bubble(20, 14, 184, 38, 'Sorry, I have to go!', { size: 14, tail: [84, 52, 98, 52, 86, 66] }),
      this.monitor({ x: 214, y: 36, w: 166, h: 126, pad: 8, rx: 8, neck: [16, 34], base: 70 }),
      '<circle cx="236" cy="60" r="5" fill="#e0393e"/>',
      this.text(246, 65, 'LIVE', { size: 12, weight: 700, fill: '#e0393e' }),
      '<rect x="242" y="92" width="110" height="34" rx="8" fill="#e0393e"/>',
      this.text(297, 114, 'END STREAM', { size: 17, display: true, fill: '#fff', anchor: 'middle' }),
      this.use('cursor', { x: 326, y: 116 })
    ].join('');
  }
}

class FriendRequestScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 20, y: 72, scale: 1.55, face: 'smile', blush: true }),
      this.phone({ x: 236, y: 16, w: 130, h: 228 }),
      '<circle cx="301" cy="88" r="32" class="wall2"/>',
      this.person('hannah', { x: 276, y: 56, scale: 0.5, face: 'smile' }),
      this.text(301, 144, 'Hannah', { size: 15, weight: 700, anchor: 'middle' }),
      '<rect x="256" y="156" width="90" height="28" rx="14" class="shirt"/>',
      this.text(301, 175, 'Request sent ✓', { size: 11, weight: 700, fill: '#fff', anchor: 'middle' }),
      this.use('spark', { x: 190, y: 60, scale: 0.8 })
    ].join('');
  }
}
