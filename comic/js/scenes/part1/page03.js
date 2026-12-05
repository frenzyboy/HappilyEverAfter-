/* Part 1 · The Loop — Page 3 (the routine montage)
   Work, play, work out, sleep — four small panels, the same every row except the calendar.
   args: { day: 'MON', face } (face: how much he still enjoys the game). */

class RoutineScene extends Scene {
  static size = [200, 180];

  /** Every montage panel: its backdrop, the wall calendar, then the action. */
  draw() {
    return this.room() + this.calendar(152, 8, this.args.day, { w: 38 }) + this.action();
  }

  room() {
    return this.bg() + '<rect y="146" width="200" height="34" class="floor"/>';
  }
}

class RoutineWorkScene extends RoutineScene {
  static sound = 'type';
  room() {
    return this.bg('wall2') + '<rect y="146" width="200" height="34" class="floor"/>';
  }

  action() {
    return this.person('gab', { x: 16, y: 54, scale: 1, face: 'neutral', anim: 'talk' })
      + '<rect x="0" y="146" width="200" height="10" fill="#2a2d35"/>'
      + this.monitor({ x: 108, y: 70, w: 80, h: 58, pad: 6, rx: 6, screen: 'screen', neck: [10, 12], base: 40 })
      + '<path d="M118 88 h50 M118 98 h40 M118 108 h46" stroke="#5d6675" stroke-width="4"/>'
      + this.sfx(76, 172, 'tak tak', { size: 13, color: '#cfd6e0', rotate: 0, loop: 'blink' });
  }
}

class RoutinePlayScene extends RoutineScene {
  static sound = 'game';
  room() {
    return this.bg('var(--night)') + this.anim('glow', '<ellipse cx="70" cy="110" rx="80" ry="60" style="fill:var(--glow)" opacity=".18"/>')
      + '<rect y="146" width="200" height="34" fill="#1d2027"/>';
  }

  action() {
    return this.person('gab', { x: 14, y: 52, scale: 1, face: this.args.face || 'smile', phones: true, anim: 'bob' })
      + this.monitor({ x: 112, y: 64, w: 80, h: 60, pad: 6, rx: 6, screen: 'screen', neck: [10, 12], base: 0 })
      + this.anim('hop', '<rect x="140" y="98" width="8" height="12" fill="#2b2b2b"/>')
      + this.anim('scroll', '<circle cx="170" cy="104" r="5" fill="#555"/>');
  }
}

class RoutineWorkoutScene extends RoutineScene {
  static sound = 'thud';
  action() {
    const drops = [[54, 70], [134, 76], [60, 96]].map(([x, y], i) =>
      this.anim('float', `<path d="M${x} ${y} q4 6 0 9 q-4 -3 0 -9z" fill="#a9c6e8"/>`, { delay: i * 0.5, dur: 1.6 })).join('');
    return '<rect x="20" y="22" width="130" height="6" rx="3" fill="#2a2d35"/>'
      + '<rect x="16" y="10" width="6" height="140" fill="#2a2d35"/><rect x="148" y="10" width="6" height="140" fill="#2a2d35"/>'
      + this.anim('pullup', `<g>${this.arm(64, 120, 60, 26, { width: 11 })}${this.arm(106, 120, 110, 26, { width: 11 })}`
        + this.person('gab', { x: 40, y: 46, scale: 0.9, face: 'sad' }) + `${drops}</g>`);
  }
}

class RoutineSleepScene extends RoutineScene {
  static sound = 'alarm';
  room() {
    return this.bg('var(--night)') + '<rect y="146" width="200" height="34" fill="#1d2027"/>';
  }

  action() {
    return this.bed(26, 130, 150)
      + this.person('gab', { x: 8, y: 150, scale: 0.75, rotate: -90, face: 'calm' })
      + '<rect x="8" y="76" width="44" height="26" rx="5" fill="#16181d"/>'
      + this.anim('buzz', this.text(30, 95, '6:00', { size: 15, display: true, fill: '#ff8a7a', anchor: 'middle' }))
      + this.sfx(108, 50, 'BEEP BEEP', { size: 20, color: '#ff8a7a', rotate: -6, loop: 'pulse' });
  }
}

/* Row 4: the days blur together, smaller and smaller, like a tunnel. */
class RoutineTunnelScene extends Scene {
  static sound = 'whoosh';
  static size = [800, 170];
  static split = false; // the tunnel only works in one piece

  draw() {
    const days = ['THURSDAY…', 'FRIDAY…', 'SATURDAY…', 'SUNDAY…', 'MONDAY AGAIN', 'TUESDAY…', 'WEDNESDAY…'];
    const icons = ['💼', '🎮', '🏋', '🌙'];
    let frames = '';
    days.forEach((day, k) => {
      const s = Math.pow(0.74, k);
      const w = 760 * s, h = 150 * s, x = 400 - w / 2, y = 85 - h / 2;
      const fade = k > 1 ? ` opacity="${(1 - k * 0.1).toFixed(2)}"` : ''; // deeper days blur away
      let row = '';
      icons.forEach((icon, i) => {
        row += `<text x="${x + w * (0.2 + i * 0.2)}" y="${y + h * 0.66}" font-size="${32 * s}" text-anchor="middle" opacity=".55">${icon}</text>`;
      });
      frames += `<g${fade}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k % 2 ? '#3a3f4b' : '#444a57'}" stroke="#111" stroke-width="${Math.max(1, 3 * s)}"/>`
        + row + this.text(x + 8 * s, y + 18 * s, day, { size: 14 * s, display: true, fill: '#cfd3da', spacing: 1 }) + '</g>';
    });
    return this.bg('#22252c') + `<g style="filter:grayscale(1)">${this.anim('tunnel', `<g>${frames}</g>`, { dur: 4 })}</g>`;
  }
}
