/* Part 2 · Searching — Page 9 (the strangers montage)
   2/8! Someone joins… and leaves. Again and again, the same questions. */

class CounterJumpScene extends GameRoomScene {
  static sound = 'ding';
  draw() {
    return [
      this.bg(),
      this.desk(),
      this.roomMonitor(2, { flash: true, delay: 0.2 }),
      this.sfx(160, 150, 'DING!', { size: 28, color: '#ff8a7a', rotate: -8, delay: 0.2 }),
      this.person('gab', { x: 30, y: 96, scale: 1.2, face: 'wow', phones: true, anim: 'jump', animDelay: 0.4 }),
      this.say(12, 10, 150, "Oh! Hey! What's your name?", { tail: [84, 104], pop: 0.9 })
    ].join('');
  }
}

/** A voice on the headset: just a username, no face. */
class StrangerTalkScene extends GameRoomScene {
  static sound = 'chat';
  draw() {
    return [
      this.bg(),
      this.desk(),
      this.person('gab', { x: 16, y: 104, scale: 1.15, face: 'smile', phones: true, anim: 'talk', animDelay: 1.6 }),
      // the stranger: a username tag with a little speaker
      '<rect x="270" y="132" width="110" height="32" rx="16" fill="#2a2d35"/>',
      this.text(325, 153, '🎧 Mark', { size: 14, weight: 700, fill: '#dfe3e8', anchor: 'middle' }),
      this.say(232, 30, 150, "Mark. I'm a nurse.", { tail: [320, 132], pop: 0.4 }),
      this.say(110, 90, 140, 'Nice! Want to play a round?', { tail: [96, 140], pop: 1.4 })
    ].join('');
  }
}

class StrangerLeftScene extends GameRoomScene {
  static sound = 'poof';
  draw() {
    return [
      this.bg(),
      this.desk(),
      this.roomMonitor(1, { flash: true, delay: 0.5 }),
      this.pop('<rect x="206" y="190" width="170" height="24" rx="5" fill="#2a2d35"/>'
        + this.text(291, 206, 'Mark has left the room.', { size: 11, italic: true, fill: '#dfe3e8', anchor: 'middle' }), 0.3),
      this.person('gab', { x: 30, y: 104, scale: 1.15, face: 'sad', phones: true, anim: 'sigh', animDelay: 0.8 })
    ].join('');
  }
}

/** One narrow strip panel: someone joins, the same question, they leave. args: { name, q } */
class StrangerStripScene extends GameRoomScene {
  static sound = 'poof';
  static size = [160, 260];

  draw() {
    const { name, q } = this.args;
    return [
      this.bg(),
      this.pop('<rect x="8" y="10" width="144" height="24" rx="5" fill="#2a2d35"/>'
        + this.text(80, 26, `${name} joined`, { size: 11, weight: 700, fill: '#dfe3e8', anchor: 'middle' }), 0.1),
      this.say(10, 44, 140, q, { size: 13, tail: [70, 124], pop: 0.5 }),
      this.person('gab', { x: 20, y: 122, scale: 1.2, face: 'neutral', phones: true }),
      this.pop('<rect x="6" y="222" width="148" height="26" rx="5" fill="#16181d"/>'
        + this.text(80, 239, `${name} has left the room.`, { size: 10, italic: true, fill: '#b7bdc7', anchor: 'middle' }), 1.8)
    ].join('');
  }
}
