/* Part 6 · Celestia — Page 29
   "Nothing! So what do you do here?" She raids random rooms… JK. He laughs out loud: a random chat. */

class WhatDoYouDoScene extends VoiceRoomScene {
  static sound = 'chat';
  draw() {
    return [
      this.bg(),
      this.gabDesk(),
      this.person('gab', { x: 30, y: 104, scale: 1.2, face: 'smile', phones: true, anim: 'bob' }),
      this.say(170, 20, 220, "Nothing! So what do you usually do here? How's Discord so far?", { size: 14, tail: [130, 120], pop: 0.4 })
    ].join('');
  }
}

class RaidRoomsScene extends VoiceRoomScene {
  static sound = 'sparkle';
  draw() {
    return [
      this.herRoom(),
      this.person('hannah', { x: 40, y: 104, scale: 1.25, face: 'laugh', blush: true, phones: true }),
      this.deskMic(200),
      this.herSay(170, 12, 200, 'Nothing much. I just raid random rooms.', { size: 14, tail: [120, 116], pop: 0.3 }),
      this.herSay(190, 98, 196, "JK! I'm just exploring. I left my friends for a while, haha.", { size: 13, tail: [150, 150], pop: 1.6 })
    ].join('');
  }
}

class LaughOutLoudScene extends VoiceRoomScene {
  static sound = 'laugh';
  draw() {
    return [
      this.bg(),
      this.gabDesk(),
      this.person('gab', { x: 130, y: 100, scale: 1.25, face: 'laugh', blush: true, phones: true, anim: 'laugh' }),
      this.sfx(90, 90, 'HAHAHA!', { size: 30, rotate: -10, delay: 0.2, loop: 'pulse' }),
      this.say(206, 14, 186, "Ayy, hahaha! So we're having a random chat now.", { size: 14, tail: [220, 110], pop: 0.8 })
    ].join('');
  }
}
