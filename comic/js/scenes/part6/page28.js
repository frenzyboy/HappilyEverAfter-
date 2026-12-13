/* Part 6 · Celestia — Page 28
   His questions, all at once. "Calm down first!" Sorry, hehe… but how old are you? "I'm already 20, why?" */

class RapidFireScene extends VoiceRoomScene {
  static sound = 'type';
  static size = [600, 260];
  draw() {
    const qs = ['Btw, where are you from?', 'How old are you?', 'Still studying or already working?', 'Do you play Dota too?'];
    return [
      this.bg(),
      this.gabDesk().replace('width="400"', 'width="600"').replace('width="400"', 'width="600"'),
      this.person('gab', { x: 30, y: 100, scale: 1.25, face: 'laugh', phones: true, anim: 'talk' }),
      qs.map((q, i) => this.say(190 + (i % 2) * 150, 10 + i * 54, 250, q, { size: 15, tail: i === 0 ? [150, 130] : undefined, pop: 0.3 + i * 0.45 })).join(''),
      this.sfx(560, 236, '!?', { size: 30, rotate: 10, delay: 2.1 })
    ].join('');
  }
}

class CalmDownScene extends VoiceRoomScene {
  static sound = 'sparkle';
  draw() {
    return [
      this.herRoom(),
      // hands up: slow down!
      this.person('hannah', { x: 130, y: 110, scale: 1.25, face: 'laugh', blush: true, phones: true, anim: 'laugh' }),
      this.arm(140, 262, 110, 168, { width: 14 }), this.arm(250, 262, 280, 168, { width: 14 }),
      this.herSay(10, 10, 190, 'Yaaah!! Calm down first! One question at a time, please!', { size: 13, tail: [150, 120], pop: 0.3 }),
      this.herSay(214, 40, 176, "I'm not applying for a job here, HAHAHAHA.", { size: 13, tail: [250, 130], pop: 1.4 })
    ].join('');
  }
}

class SheepishScene extends VoiceRoomScene {
  static sound = 'heart';
  static size = [260, 260];
  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 60, y: 112, scale: 1.28, face: 'smile', blush: true, phones: true }),
      this.say(10, 10, 160, "Ayy, you're right. Sorry, hehe.", { size: 13, tail: [100, 118], pop: 0.3 }),
      this.say(140, 64, 112, '…But how old are you?', { size: 13, tail: [170, 130], pop: 1.4 })
    ].join('');
  }
}

class TwentyScene extends VoiceRoomScene {
  static sound = 'chat';
  static size = [260, 260];
  draw() {
    return [
      this.herRoom(260),
      this.person('hannah', { x: 50, y: 106, scale: 1.3, face: 'calm', phones: true }),
      this.deskMic(196),
      this.herSay(30, 14, 200, "I'm already 20, why?", { size: 16, tail: [120, 110], pop: 0.4 })
    ].join('');
  }
}
