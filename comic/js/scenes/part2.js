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
    return `<rect x="74" y="${y}" width="252" height="30" rx="6" fill="#fff"${picked ? ' stroke="#f2f2f2" stroke-width="3"' : ''}/>`
      + `<circle cx="92" cy="${y + 15}" r="9" fill="${picked ? '#5d6675' : '#9aa3b0'}"/>`
      + this.text(108, y + 20, name, { weight: picked ? 700 : undefined })
      + this.text(316, y + 19, status, { size: 11, anchor: 'end', fill: picked ? '#333' : '#888', weight: picked ? 700 : undefined });
  }

  draw() {
    return [
      this.bg(),
      this.monitor({ x: 50, y: 16, w: 300, h: 206, pad: 12, neck: [20, 18] }),
      this.text(76, 50, 'Find a community', { size: 14, weight: 700 }),
      CommunityListScene.ROWS.map((r, i) => this.row(r, i)).join(''),
      this.use('cursor', { x: 300, y: 152 })
    ].join('');
  }
}

class WaitingRoomScene extends Scene {
  draw() {
    return this.bg() + this.roomScreen({
      title: "GAB'S ROOM",
      slots: [{ who: 'gab', face: 'neutral' }, null, null, null],
      footer: 'Waiting for players… 1/4',
      italic: true
    });
  }
}

class FleetingChatsScene extends Scene {
  static LINES = [
    { text: "Hi! What's your name?", opacity: 1 },
    { text: 'So, what do you do?', opacity: 0.75 },
    { text: 'Player left the room.', opacity: 0.55, system: true },
    { text: "Hi! What's your name?", opacity: 0.3 }
  ];

  draw() {
    const chats = FleetingChatsScene.LINES.map((l, i) => this.bubble(178, 22 + i * 50, 200, 36, l.text, {
      opacity: l.opacity,
      paint: l.system ? '#cfd3da' : '#fff',
      color: l.system ? '#555' : '#333',
      italic: l.system
    })).join('');
    return [
      this.bg(),
      this.person('gab', { x: 16, y: 78, scale: 1.5, face: 'smile' }),
      chats,
      '<path d="M178 40 L160 50 L182 50 Z" fill="#fff"/>'
    ].join('');
  }
}

class AnotherRoutineScene extends Scene {
  draw() {
    return [
      this.bg(),
      this.loopRing(200, 130, 100),
      this.person('gab', { x: 130, y: 62, scale: 1.4, face: 'sad' }),
      this.chip(200, 29, 56, 'join'),
      this.chip(300, 130, 56, 'hi!'),
      this.chip(200, 231, 56, 'bye'),
      this.chip(100, 130, 68, 'again')
    ].join('');
  }
}
