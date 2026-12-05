/* Part 2 · Searching — Page 8
   CREATE ROOM. 1/8 players. An hour passes. Still 1/8. */

/** Gab's own game room: the player counter, the room screen, Gab at his desk. Used on pages 8–10. */
class GameRoomScene extends Scene {
  static sound = 'click';
  /** "n/8 players" chip; flash: it changes and pops. */
  counter(cx, cy, n, { flash = false, delay = 0 } = {}) {
    const chip = `<rect x="${cx - 52}" y="${cy - 15}" width="104" height="30" rx="15" fill="#2a2d35"/>`
      + this.text(cx, cy + 5, `${n}/8 players`, { size: 13, weight: 700, fill: n > 1 ? '#fff' : '#b7bdc7', anchor: 'middle' });
    return flash ? this.anim('pulse', this.pop(chip, delay), { delay: delay + 0.4, dur: 0.8 }) : chip;
  }

  /** The room on his monitor (right side), counter at the top. */
  roomMonitor(n, opts) {
    return this.monitor({ x: 196, y: 30, w: 190, h: 150, pad: 9, rx: 8, screen: 'ui', neck: [18, 20], base: 90 })
      + this.text(291, 62, "GAB'S ROOM", { size: 14, display: true, fill: '#4b5262', anchor: 'middle', spacing: 1 })
      + this.counter(291, 92, n, opts)
      + [0, 1, 2, 3].map(i => `<rect x="${215 + i * 40}" y="116" width="32" height="42" rx="5" fill="none" stroke="#9aa3b0" stroke-width="2" stroke-dasharray="5 4"/>`).join('');
  }

  desk() {
    return '<rect y="226" width="400" height="34" class="floor"/><rect x="0" y="218" width="400" height="12" fill="#2a2d35"/>';
  }
}

class CreateRoomScene extends GameRoomScene {
  static sound = 'click';
  draw() {
    const { grey = 0 } = this.args;
    return [
      this.bg('#22252c'),
      this.monitor({ x: 14, y: 10, w: 372, h: 230, pad: 12, rx: 10, screen: 'ui', neck: [0, 0], base: 0 }),
      this.text(46, 52, 'Create a room', { size: 18, weight: 700, fill: '#333' }),
      this.text(46, 84, 'Room name', { size: 12, fill: '#777' }),
      '<rect x="46" y="92" width="240" height="32" rx="6" fill="#fff" stroke="#9aa3b0" stroke-width="2"/>',
      this.text(56, 114, "Gab's Room", { size: 15, fill: '#333' }),
      this.anim('blink', '<rect x="140" y="99" width="2" height="19" fill="#333"/>', { dur: 0.8 }),
      this.anim('pulse', '<rect x="46" y="140" width="150" height="36" rx="18" fill="#5d6675"/>'
        + this.text(121, 163, 'CREATE ROOM', { size: 14, weight: 700, fill: '#fff', anchor: 'middle', spacing: 1 }), { delay: 1.2, dur: 0.4 }),
      this.anim('cursor', this.use('cursor', { x: 160, y: 160 }), { delay: 0.2, once: true, vars: { fx: '120px', fy: '-60px' } }),
      this.sfx(236, 150, 'BLIP.', { size: 20, color: '#5d6675', rotate: -8, delay: 1.4 }),
      this.pop(`<rect x="46" y="190" width="300" height="34" rx="6" fill="#2a2d35"/>`
        + this.text(196, 212, "Gab's Room · 1/8 players", { size: 14, weight: 700, fill: '#dfe3e8', anchor: 'middle' }), 1.9),
      grey ? `<rect width="400" height="260" fill="#6b6f76" opacity="${grey}" style="mix-blend-mode:saturation"/><rect width="400" height="260" fill="#555" opacity="${grey * 0.6}"/>` : ''
    ].join('');
  }
}

class WatchCounterScene extends GameRoomScene {
  static sound = 'clock';
  draw() {
    const { h = 10, m = 48 } = this.args;
    return [
      this.bg(),
      this.clock(176, 132, 16, { h, m }),
      this.desk(),
      this.roomMonitor(1),
      // arms crossed
      this.person('gab', { x: 40, y: 106, scale: 1.15, face: 'neutral', phones: true, anim: 'breathe' }),
      '<rect x="56" y="200" width="84" height="20" rx="10" style="fill:var(--shirt)" stroke="#00000040" stroke-width="2"/>',
      '<circle cx="62" cy="206" r="8" style="fill:var(--skin)"/><circle cx="134" cy="214" r="8" style="fill:var(--skin)"/>'
    ].join('');
  }
}

class ChinOnHandScene extends GameRoomScene {
  static sound = 'hum';
  draw() {
    return [
      this.bg(),
      this.desk(),
      this.roomMonitor(1),
      this.person('gab', { x: 40, y: 92, scale: 1.2, rotate: 6, face: 'neutral', phones: true, anim: 'sigh' }),
      this.arm(122, 226, 106, 176, { width: 16 }),
      this.think(150, 4, 150, 'Anyone. Just someone to play with.', { from: [120, 96], size: 12, delay: 0.5 }),
      this.think(236, 184, 150, 'Or even just talk to.', { from: [140, 150], size: 12, delay: 1.8 })
    ].join('');
  }
}
