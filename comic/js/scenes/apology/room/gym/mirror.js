/* Gab's gym, the right wall: the mirror wall. A wide mirror (the room reflected in it, faintly), yoga mats rolled
   in a basket, a foam roller, a water cooler, a whiteboard with his workout plan, and the door back to his room
   (a button, data-act="exit"). */
class GymMirrorWall extends GymWallScene {
  static label = 'Mirror';
  static focus = [80, 1020];   // phones: the door, the mirror and the whiteboard
  static alt = 'The mirror wall: a wide mirror, rolled yoga mats, a water cooler, a whiteboard with his workout plan and the door back to his room.';

  #door(x, c) {
    const F = HannahWallScene.FLOOR, w = 170, top = F - 320;
    const art = `<rect x="${x - 12}" y="${top - 12}" width="${w + 24}" height="332" fill="#e9e4dc" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x}" y="${top}" width="${w}" height="320" fill="#8a6a55" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 18}" y="${top + 120}" width="${w - 36}" height="170" rx="3" fill="none" stroke="#6b4f3e" stroke-width="3"/>`
      + `<circle cx="${x + w - 20}" cy="${top + 200}" r="7" fill="#e0a400" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${x + 16}" y="${top + 34}" width="${w - 32}" height="54" rx="10" fill="#f4e4c1" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + w / 2, top + 58, '‹ Back to', { size: 17, display: true, fill: '#3a2a24', anchor: 'middle', spacing: 1 })
      + this.text(x + w / 2, top + 80, 'my room', { size: 17, display: true, fill: '#3a2a24', anchor: 'middle', spacing: 1 })
      + this.anim('twinkle', this.text(x + w + 26, top + 196, '✦', { size: 22, fill: '#ffd34e', anchor: 'middle' }), { dur: 1.6 });
    return this.button('exit', 'Go back to my room', art, { cls: 'svg-hdoor' });
  }

  #mirror(x, w, c) {
    const F = HannahWallScene.FLOOR, top = 80, h = F - 110 - top;
    return `<rect x="${x - 8}" y="${top - 8}" width="${w + 16}" height="${h + 16}" fill="${c.iron}"/>`
      + `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c.glass}"/>`
      + `<rect x="${x}" y="${top + h - 40}" width="${w}" height="40" fill="${c.floor}" opacity=".35"/>`
      + `<rect x="${x}" y="${top + h - 90}" width="${w}" height="8" fill="${c.stripe}" opacity=".35"/>`
      + `<path d="M${x + 30} ${top + 60} l70 -40 M${x + 40} ${top + 110} l120 -70 M${x + w - 160} ${top + 200} l90 -60" stroke="#ffffff80" stroke-width="8" stroke-linecap="round"/>`
      + Array.from({ length: Math.floor(w / 160) }, (_, i) => `<path d="M${x + 160 * (i + 1)} ${top} V${top + h}" stroke="${c.iron}" stroke-width="3" opacity=".6"/>`).join('');
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    const mats = `<path d="M720 ${F} l-10 -70 h120 l-10 70z" fill="${c.wood}" stroke="#111" stroke-width="1.6"/>`
      + [[0, c.pad], [1, c.accent], [2, '#4fa36a'], [3, c.pad]].map(([i, f]) => `<rect x="${726 + i * 24}" y="${F - 140 + (i % 2) * 10}" width="22" height="100" rx="11" fill="${f}" stroke="#111" stroke-width="1.4"/>`).join('');
    const cooler = `<rect x="880" y="${F - 140}" width="70" height="140" rx="6" fill="#f4f4f6" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M890 ${F - 140} q-4 -60 25 -70 q29 10 25 70z" fill="#8fd0ff" opacity=".8" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="902" y="${F - 110}" width="10" height="12" fill="#4767a0"/><rect x="920" y="${F - 110}" width="10" height="12" fill="#c22a40"/>`;
    const plan = `<rect x="860" y="110" width="200" height="150" rx="4" fill="#fff" stroke="${c.iron}" stroke-width="6"/>`
      + this.text(960, 142, 'WORKOUT', { size: 20, display: true, fill: c.stripe, anchor: 'middle', spacing: 2 })
      + ['MON  chest', 'WED  legs', 'FRI  back', 'SUN  rest ♥'].map((t, i) => this.text(878, 170 + i * 22, t, { size: 15, weight: 700, fill: '#2f6fd0' })).join('');
    return [
      this.gymShell(c),
      this.#door(100, c),
      this.#mirror(330, 340, c),
      mats, cooler, plan,
      `<rect x="970" y="${F - 30}" width="100" height="30" rx="15" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`,
      this.nightVeil()
    ].join('');
  }
}
