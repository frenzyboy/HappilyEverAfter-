/* Part 2 · Searching */

class CommunityListScene extends Scene {
  static ROWS = [
    { name: 'Chill Gamers', status: 'joined' },
    { name: 'Night Owls Club', status: 'joined' },
    { name: 'Pinoy Gamers', status: 'JOIN', picked: true },
    { name: 'Late Night Lobby', status: 'joined' }
  ];

  row({ name, status, picked }, i) {
    const y = 60 + i * 36;
    const r = `<rect x="74" y="${y}" width="252" height="30" rx="6" fill="#fff"${picked ? ' stroke="#f2f2f2" stroke-width="3"' : ''}/>`
      + `<circle cx="92" cy="${y + 15}" r="9" fill="${picked ? '#5d6675' : '#9aa3b0'}"/>`
      + this.text(108, y + 20, name, { weight: picked ? 700 : undefined })
      + this.text(316, y + 19, status, { size: 11, anchor: 'end', fill: picked ? '#333' : '#888', weight: picked ? 700 : undefined });
    // rows load in one by one; the picked one pulses after the click
    const loaded = this.anim('fade', r, { delay: 0.2 + i * 0.15, once: true });
    return picked ? this.anim('pulse', loaded, { delay: 2.3, dur: 1.2 }) : loaded;
  }

  draw() {
    return [
      this.bg(),
      this.monitor({ x: 50, y: 16, w: 300, h: 206, pad: 12, neck: [20, 18] }),
      this.text(76, 50, 'Find a community', { size: 14, weight: 700 }),
      CommunityListScene.ROWS.map((r, i) => this.row(r, i)).join(''),
      // the cursor glides down to "JOIN" and clicks
      this.anim('cursor', this.use('cursor', { x: 300, y: 152 }), { delay: 0.6, once: true, vars: { fx: '-150px', fy: '-110px' } }),
      this.sfx(352, 128, 'CLICK!', { size: 18, rotate: 12, delay: 2.2 })
    ].join('');
  }
}

class WaitingRoomScene extends Scene {
  draw() {
    return this.bg() + this.roomScreen({
      title: "GAB'S ROOM",
      slots: [{ who: 'gab', face: 'neutral', anim: 'sway' }, null, null, null],
      footer: 'Waiting for players',
      italic: true,
      waiting: true
    })
      + this.sfx(16 + 40, 250, 'tick…', { size: 15, color: '#9aa3b0', rotate: -6, delay: 0.8, loop: 'blink' })
      + this.sfx(344, 250, 'tock…', { size: 15, color: '#9aa3b0', rotate: 6, delay: 1.4, loop: 'blink' });
  }
}

class FleetingChatsScene extends Scene {
  /** A short chat that ends the way they always end. */
  static LINES = [
    { text: "Hi! What's your name?" },
    { text: 'Jay.', stranger: true },
    { text: 'Nice! What do you do?' },
    { text: 'Jay left the room.', system: true }
  ];

  draw() {
    const chats = FleetingChatsScene.LINES.map((l, i) => this.bubble(178, 22 + i * 50, 200, 36, l.text, {
      paint: l.system ? '#cfd3da' : l.stranger ? '#e9ecf1' : '#fff',
      color: l.system ? '#555' : '#333',
      italic: l.system || l.stranger,
      pop: 0.4 + i * 0.8
    })).join('');
    return [
      this.bg(),
      this.person('gab', { x: 16, y: 78, scale: 1.5, face: 'smile', anim: 'bob' }),
      chats,
      this.pop('<path d="M178 40 L160 50 L182 50 Z" fill="#fff"/>', 0.4)
    ].join('');
  }
}

class AnotherRoutineScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.loopRing(200, 130, 100),
      this.person('gab', { x: 130, y: 62, scale: 1.4, face: 'sad', anim: 'sigh' }),
      this.chip(200, 29, 56, 'join'),
      this.chip(300, 130, 56, 'hi!'),
      this.chip(200, 231, 56, 'bye'),
      this.chip(100, 130, 68, 'again'),
      this.bubble(236, 58, 76, 28, 'Haay…', { size: 14, italic: true, tail: [246, 84, 258, 84, 238, 96], pop: 1.0 })
    ].join('');
  }
}
