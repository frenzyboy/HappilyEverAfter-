/* Part 6 · Celestia — Page 27
   "Hello, Cel… what was your name again?" Her mic clicks on: "It's Celestia!" He still can't say it. */

class NameSquintScene extends VoiceRoomScene {
  static sound = 'click';
  draw() {
    return [
      this.bg(),
      this.gabDesk(),
      this.monitor({ x: 220, y: 92, w: 170, h: 116, pad: 8, rx: 8, screen: 'ui', neck: [0, 0], base: 0 }),
      `<g transform="translate(228 100) scale(.52)">${this.voiceRoom(0, 0, 296)}</g>`,
      // squinting at her name
      this.person('gab', { x: 40, y: 104, scale: 1.18, face: 'wow', phones: true }),
      this.say(10, 8, 300, "Hello, Cel… w-wait, what was your name again? I can't pronounce it, hahaha. Sorry, but hello to you!", { size: 13, tail: [110, 112], pop: 0.4 })
    ].join('');
  }
}

class MicOnScene extends VoiceRoomScene {
  static sound = 'sparkle';
  draw() {
    return [
      this.bg('#22252c'),
      `<g transform="translate(36 70) scale(1.1)">${this.voiceRoom(0, 0, 296, { herMic: true, talking: true })}</g>`,
      this.sfx(344, 228, 'CLICK', { size: 22, color: '#3fbf6a', rotate: 8, delay: 0.2 }),
      this.herSay(120, 10, 210, "It's Celestia! HAHAHAHA.", { size: 16, tail: [140, 158], pop: 0.6 })
    ].join('');
  }
}

class CantPronounceScene extends VoiceRoomScene {
  static sound = 'laugh';
  static size = [260, 260];
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 56, y: 110, scale: 1.3, face: 'laugh', blush: true, phones: true, anim: 'laugh' }),
      this.say(20, 12, 220, "Ayy, hahahaha, I can't pronounce it.", { size: 15, tail: [124, 112], pop: 0.4 })
    ].join('');
  }
}
