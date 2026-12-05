/* Part 2 · Searching — Page 10
   His tired reflection. CREATE ROOM, again, and again, each time greyer.
   Pulled back: his routine on the wall now has a fifth column. */

class TiredReflectionScene extends GameRoomScene {
  static sound = 'sad';
  draw() {
    return [
      this.bg('#22252c'),
      this.monitor({ x: 14, y: 10, w: 372, h: 230, pad: 12, rx: 10, screen: '#14161c', neck: [0, 0], base: 0 }),
      '<rect x="26" y="22" width="348" height="74" fill="#cfd3da"/>',
      this.text(52, 66, "GAB'S ROOM", { size: 20, display: true, fill: '#4b5262', spacing: 1 }),
      this.counter(300, 59, 1),
      // his reflection in the dark glass
      `<g opacity=".28">${this.person('gab', { x: 60, y: 100, scale: 1.25, face: 'sad', phones: true })}</g>`,
      '<path d="M40 110 L110 230 M330 104 L370 170" stroke="#ffffff10" stroke-width="16"/>'
    ].join('');
  }
}

class RoutineWallScene extends Scene {
  static sound = 'hum';
  static size = [480, 300];
  static COLUMNS = ['WORK', 'PLAY', 'WORK OUT', 'SLEEP', 'CREATE ROOM'];

  draw() {
    let grid = '';
    RoutineWallScene.COLUMNS.forEach((label, c) => {
      const x = 34 + c * 84;
      const fresh = c === 4;
      grid += this.text(x + 34, 30, label, { size: 11, weight: 700, fill: fresh ? '#fff' : '#c9ced8', anchor: 'middle', spacing: 1 });
      for (let r = 0; r < 4; r++) {
        const frame = `<rect x="${x}" y="${40 + r * 36}" width="68" height="30" fill="#5b616d" stroke="#2a2d35" stroke-width="1.5"/>`
          + (fresh ? `<rect x="${x + 12}" y="${48 + r * 36}" width="44" height="14" rx="7" fill="#8e99a8"/>`
                   : `<circle cx="${x + 20}" cy="${55 + r * 36}" r="6" fill="#8e99a8"/><rect x="${x + 32}" y="${50 + r * 36}" width="24" height="10" fill="#8e99a8"/>`);
        grid += fresh ? this.pop(frame, 0.6 + r * 0.35) : frame;
      }
    });
    return [
      this.bg(),
      grid,
      this.anim('pulse', '<rect x="368" y="16" width="80" height="182" rx="4" fill="none" stroke="#eef1f5" stroke-width="2" stroke-dasharray="6 5"/>', { delay: 2.2, dur: 1.6 }),
      '<rect y="260" width="480" height="40" class="floor"/>',
      this.person('gab', { x: 56, y: 196, scale: 0.7, face: 'neutral', phones: true }),
      '<rect x="20" y="252" width="200" height="12" fill="#2a2d35"/>',
      this.monitor({ x: 140, y: 206, w: 70, h: 46, pad: 5, rx: 5, screen: 'ui', neck: [0, 0], base: 0 })
    ].join('');
  }
}
