/* Gab's gym, the left wall: cardio. A treadmill with its belt running and a screen counting kilometres, an exercise
   bike, a fan turning, a towel on a hook, a clock and a "KEEP GOING" sign, a big window with the weather. */
class GymCardioWall extends GymWallScene {
  static label = 'Cardio';
  static focus = [100, 1000];   // phones: the treadmill and the bike
  static alt = 'Cardio: a treadmill with its screen on, an exercise bike, a fan, a towel on a hook and a window.';

  #treadmill(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<path d="M${x} ${F - 6} L${x + 300} ${F - 24} L${x + 300} ${F - 4} L${x} ${F + 14}z" fill="${c.iron}" stroke="#111" stroke-width="2"/>`
      + this.anim('flow', `<path d="M${x + 20} ${F - 4} L${x + 280} ${F - 20}" stroke="#555" stroke-width="4" stroke-dasharray="10 14"/>`, { dur: 0.6 })
      + `<path d="M${x + 270} ${F - 20} L${x + 250} ${F - 190} M${x + 300} ${F - 22} L${x + 286} ${F - 190}" stroke="${c.iron}" stroke-width="10"/>`
      + `<rect x="${x + 200}" y="${F - 230}" width="120" height="56" rx="8" fill="${c.iron}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 212}" y="${F - 222}" width="96" height="30" rx="3" fill="#163a2a"/>`
      + this.text(x + 260, F - 200, '5.0 km', { size: 16, display: true, fill: '#6fe0a0', anchor: 'middle', spacing: 1 })
      + `<path d="M${x + 200} ${F - 176} q-40 0 -60 30" stroke="${c.iron}" stroke-width="6" fill="none"/>`;
  }

  #bike(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<path d="M${x - 60} ${F} h120 M${x - 40} ${F} L${x - 10} ${F - 100} M${x + 40} ${F} L${x + 20} ${F - 70} L${x - 10} ${F - 100}" stroke="${c.iron}" stroke-width="10" fill="none"/>`
      + `<path d="M${x - 10} ${F - 100} L${x + 40} ${F - 150}" stroke="${c.iron}" stroke-width="8"/><path d="M${x + 26} ${F - 156} h34" stroke="#222" stroke-width="8" stroke-linecap="round"/>`
      + `<path d="M${x - 34} ${F - 106} h40" stroke="#222" stroke-width="12" stroke-linecap="round"/>`
      + `<circle cx="${x + 30}" cy="${F - 56}" r="30" fill="${c.pad}" stroke="#111" stroke-width="2"/>`
      + this.anim('spin', `<path d="M${x + 30} ${F - 80} v48 M${x + 6} ${F - 56} h48" stroke="#ffffff70" stroke-width="3"/>`, { dur: 1, origin: [x + 30, F - 56] })
      + `<rect x="${x + 50}" y="${F - 184}" width="40" height="28" rx="4" fill="#163a2a" stroke="#111" stroke-width="1.4"/>`;
  }

  #fan(x, y, c) {
    return `<path d="M${x} ${y + 40} V${y + 180} M${x - 30} ${y + 180} h60" stroke="${c.iron}" stroke-width="6"/>`
      + `<circle cx="${x}" cy="${y}" r="42" fill="#ffffff30" stroke="${c.iron}" stroke-width="4"/>`
      + this.anim('spin', `<path d="M${x} ${y} l0 -34 q14 10 0 34 l30 16 q-18 6 -30 -16 l-30 16 q4 -20 30 -16z" fill="${c.cover}" stroke="#111" stroke-width="1"/>`, { dur: 0.5, origin: [x, y] })
      + `<circle cx="${x}" cy="${y}" r="6" fill="${c.iron}"/>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    const sky = this.night ? '#1d2a5a' : this.args.weather === 'rain' || this.args.weather === 'storm' ? '#8a96a8' : '#9fd4ff';
    return [
      this.gymShell(c),
      // a big window
      `<rect x="120" y="70" width="320" height="180" fill="${sky}" stroke="${c.iron}" stroke-width="10"/><path d="M280 70 V250" stroke="${c.iron}" stroke-width="8"/>`,
      this.night ? '' : `<path d="M140 230 q40 -40 80 0 q30 -30 70 0 q40 -36 90 0 v20 h-240z" fill="#7fbf8a" opacity=".7"/>`,
      `<rect x="540" y="60" width="240" height="50" rx="8" fill="${c.iron}" stroke="#111" stroke-width="2"/>`,
      this.text(660, 96, 'KEEP GOING', { size: 28, display: true, fill: c.stripe, anchor: 'middle', spacing: 3 }),
      this.#treadmill(140, c),
      this.#bike(640, c),
      this.#fan(880, 220, c),
      // a towel on a hook
      `<path d="M990 160 h20" stroke="#333" stroke-width="5" stroke-linecap="round"/><path d="M984 164 h32 v90 q-16 10 -32 0z" fill="${c.accent}" stroke="#111" stroke-width="1.6"/><path d="M984 240 h32" stroke="#fff" stroke-width="3"/>`,
      this.bottle(560, F, c),
      this.nightVeil()
    ].join('');
  }
}
