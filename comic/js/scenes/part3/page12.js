/* Part 3 · The Girl Who Joined — Page 12
   Gab on autopilot… then her voice: round, warm, gold. He actually opens his eyes. He laughs. */

/** Gab at his desk with the room on screen; Hannah is only her gold tag and her voice. */
class VoiceChatScene extends GameRoomScene {
  static sound = 'chat';
  setting(n = 2) {
    return this.bg() + this.desk() + this.roomMonitor(n)
      + this.herTag(250, 136, { size: 11, glow: false });
  }
}

class AutopilotScene extends VoiceChatScene {
  draw() {
    return [
      this.setting(),
      this.person('gab', { x: 30, y: 104, scale: 1.15, face: 'calm', phones: true, anim: 'sigh' }),
      this.say(12, 12, 170, "Hey. Welcome. What's your name?", { tail: [90, 112], pop: 0.4 })
    ].join('');
  }
}

class HerVoiceScene extends Scene {
  static sound = 'sparkle';
  draw() {
    return [
      this.bg('var(--night)'),
      // the headset on the desk, her voice pouring out of it
      this.anim('glow', '<ellipse cx="120" cy="190" rx="120" ry="70" style="fill:var(--gold)" opacity=".22"/>'),
      '<path d="M70 200 Q70 130 130 130 Q190 130 190 200" fill="none" stroke="#2a2a2a" stroke-width="12"/>',
      '<rect x="54" y="186" width="30" height="48" rx="10" fill="#2a2a2a"/><rect x="176" y="186" width="30" height="48" rx="10" fill="#2a2a2a"/>',
      '<rect y="234" width="400" height="26" fill="#1d2027"/>',
      this.herSay(150, 24, 236, "Hannah! I'm just here to watch. Hi, stream!", { tail: [180, 150], pop: 0.4, size: 16 }),
      this.herTag(320, 214, { size: 12 })
    ].join('');
  }
}

class EyesOpenScene extends VoiceChatScene {
  static sound = 'chime';
  draw() {
    return [
      this.setting(),
      this.person('gab', { x: 30, y: 104, scale: 1.15, face: 'wow', phones: true }),
      this.sfx(150, 120, 'blink', { size: 13, color: '#cfd6e0', rotate: 0, delay: 0.2 }),
      this.say(10, 14, 120, 'Uh... yeah. Hi.', { tail: [80, 110], pop: 0.5 }),
      this.herSay(150, 160, 244, 'Okay, why does your room have the saddest name ever? Hahaha!', { tail: [260, 150], pop: 1.4, size: 13 })
    ].join('');
  }
}

class RealLaughScene extends VoiceChatScene {
  static sound = 'laugh';
  draw() {
    return [
      this.setting(),
      this.anim('glow', '<rect width="400" height="260" style="fill:var(--gold)" opacity=".1"/>'),
      this.person('gab', { x: 24, y: 100, scale: 1.2, face: 'laugh', phones: true, anim: 'laugh' }),
      this.say(120, 26, 190, "HEY! It's not sad, it's... minimalist!", { size: 17, display: true, tail: [110, 120], pop: 0.3 }),
      // the laugh bursts out over the panel border
      this.sfx(330, 8, 'HAHAHA', { size: 40, color: '#ffc94d', rotate: -10, delay: 0.8, loop: 'laugh' })
    ].join('');
  }
}
