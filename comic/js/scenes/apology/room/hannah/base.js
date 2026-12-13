/* Hannah's room, opened from her house on the map ("Visit her room ♪": HannahRoom, js/core/HannahRoom.js).
   Plan: hannah-room-plan.md. Four walls you turn between, like Gab's room; each wall is one 1100×620 drawing,
   a HannahWallScene subclass in this folder (stage.js, desk.js, door.js, window.js), listed in HannahRoom.WALLS.
   This base holds her colours and the room's shared pieces. She loves singing, so everything leans that way.
   Hannah is in it: at her vanity (Closet wall) when she's well, in bed (Window wall) when sick (HannahRoom.status).
   Her music things (mic, speakers, couch, guitars) are in her studio, through the door (studio/).
   Her colours (pink walls, purple trim) follow the mood: 1 grey, 2 warming, 3 full colour; night darkens the room
   and lights the lamps. Clickable: her camera (Desk wall) and her door (Door wall).
   args: { mood, night, weather, lilies, status } */
class HannahWallScene extends RoomWallScene {
  static size = [1100, 620];
  static label = 'Wall';
  static focus = [0, 1100];   // the part kept on tall screens (phones): x from, x to
  static FLOOR = 470;

  get colors() {
    const c = [
      null,
      { wall: '#8d8790', wall2: '#7d7882', floor: '#5f5a62', trim: '#6f6a74', cover: '#a8a2ae', accent: '#b9b2bd', rug: '#7d7484', wood: '#6e6460', glass: '#c4c9cf' },
      { wall: '#e8cdd8', wall2: '#d9b8c9', floor: '#b99a8a', trim: '#9a6fb0', cover: '#ecc3d6', accent: '#e58aac', rug: '#c9a6e0', wood: '#a8785a', glass: '#d7e6f2' },
      { wall: '#ffd6e7', wall2: '#ffc2da', floor: '#f0b89a', trim: '#8e5bd0', cover: '#ffb3d1', accent: '#ff6f8f', rug: '#c9a6f0', wood: '#b9825c', glass: '#e4f2ff' }
    ][Math.min(3, Math.max(1, this.mood))];
    return this.shade(c, 0.45);
  }

  /** The light switch (FourWallRoom): 'on' | 'off', or undefined (as the time of day has it). */
  get lights() { return this.args.lights; }

  /** Colours in the room's light: darker at night (by `night`), lit up by the switch, darker still switched off. */
  shade(c, night) {
    const k = this.lights === 'on' ? 0 : this.lights === 'off' ? (this.night ? night + 0.15 : 0.35) : this.night ? night : 0;
    return k ? Object.fromEntries(Object.entries(c).map(([key, v]) => [key, MapScene.mix(v, '#10142e', k)])) : c;
  }

  /** Lamps and lights glow: at night or in full colour, unless switched off; always when switched on. */
  get lit() { return this.lights === 'on' || (this.lights !== 'off' && (this.night || this.mood === 3)); }

  /** Wall, wainscot, floor and a few note decals (decals: [[x, y, rotate], …]). They run past the edges for the turn. */
  herShell(c, decals = []) {
    const F = HannahWallScene.FLOOR;
    return `<rect x="-3000" y="-3000" width="7100" height="${F + 3000}" fill="${c.wall}"/>`
      + `<rect x="-3000" y="${F - 90}" width="7100" height="90" fill="${c.wall2}"/>`
      + `<rect x="-3000" y="${F - 94}" width="7100" height="6" fill="${c.trim}"/>`
      + `<rect x="-3000" y="${F - 6}" width="7100" height="8" fill="#00000040"/>`
      + `<rect x="-3000" y="${F}" width="7100" height="3000" fill="${c.floor}"/>`
      + `<path d="M-3000 ${F + 50} H4100 M-3000 ${F + 100} H4100" stroke="#00000018" stroke-width="2"/>`
      + decals.map(([x, y, r], i) =>
        `<text x="${x}" y="${y}" font-size="${i % 2 ? 26 : 32}" fill="${c.trim}" opacity=".35" text-anchor="middle" transform="rotate(${r} ${x} ${y})">${i % 2 ? '♫' : '♪'}</text>`).join('');
  }

  /** A dim blue veil over the whole wall at night (the lamps' glows sit under it, so they still read warm). */
  /** A faint dark wash over the wall at night. It lets clicks through, or nothing under it (the camera) could be clicked. */
  nightVeil() {
    const o = this.lights === 'on' ? 0 : this.lights === 'off' ? 0.22 : this.night ? 0.12 : 0;
    return o ? `<rect x="-3000" y="-3000" width="7100" height="7000" fill="#0b0f2a" opacity="${o}" pointer-events="none"/>` : '';
  }

  /** A little table lamp standing at (x, y): glows at night. */
  tableLamp(x, y, c, name = 'hlamp') {
    return (this.lights === 'on' || (this.night && this.lights !== 'off') ? this.softGlow(x, y - 40, 70, name, { opacity: 0.5 }) : '')
      + `<path d="M${x - 16} ${y} h32 M${x} ${y} V${y - 44}" stroke="#333" stroke-width="4" stroke-linecap="round"/>`
      + `<path d="M${x - 20} ${y - 44} L${x - 12} ${y - 72} H${x + 12} L${x + 20} ${y - 44}Z" fill="${c.cover}" stroke="#111" stroke-width="1.6"/>`;
  }

  /** A comfy couch, x to x + 270: back and seat cushions, round arms, a heart pillow; her guitar leaning on it. */
  couch(x, c) {
    const F = HannahWallScene.FLOOR, w = 270, seat = F - 74, fill = MapScene.mix(c.trim, '#ffffff', 0.35), dark = MapScene.mix(c.trim, '#111111', 0.15);
    const back = `<rect x="${x + 14}" y="${F - 170}" width="${w - 28}" height="110" rx="26" fill="${fill}" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x + w / 2} ${F - 160} V${F - 76}" stroke="${dark}" stroke-width="2"/>`;
    const front = `<rect x="${x + 10}" y="${seat}" width="${w - 20}" height="40" rx="12" fill="${fill}" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x + w / 2} ${seat + 4} V${seat + 36}" stroke="${dark}" stroke-width="2"/>`
      + `<rect x="${x + 6}" y="${seat + 36}" width="${w - 12}" height="22" rx="6" fill="${dark}" stroke="#111" stroke-width="2"/>`
      + [x + 24, x + w - 32].map(lx => `<rect x="${lx}" y="${F - 16}" width="8" height="16" fill="#3a2a20"/>`).join('')
      + [x, x + w - 40].map(ax => `<rect x="${ax}" y="${F - 120}" width="40" height="84" rx="18" fill="${fill}" stroke="#111" stroke-width="2"/>`).join('');
    const pillow = `<path d="M${x + 222} ${seat - 2} c-18 -14 -30 -30 -16 -40 c8 -6 16 -2 16 6 c0 -8 8 -12 16 -6 c14 10 2 26 -16 40z" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`;
    return back + front + pillow + this.guitar(x + 150, F - 36, c, { rotate: -12, scale: 0.95 });
  }

  /** Her acoustic guitar: the body's middle at (x, y), the neck pointing up, turned by `rotate` degrees. */
  guitar(x, y, c, { rotate = 0, scale = 1 } = {}) {
    const body = MapScene.mix(c.wood, '#ffb060', 0.35), dark = MapScene.mix(c.wood, '#111111', 0.4);
    return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">`
      + `<rect x="-6" y="-150" width="12" height="112" rx="2" fill="${dark}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M-9 -150 l2 -24 h14 l2 24z" fill="${dark}" stroke="#111" stroke-width="1.4"/>`
      + [-166, -158].map(py => `<circle cx="-12" cy="${py}" r="2.6" fill="#ddd" stroke="#111"/><circle cx="12" cy="${py}" r="2.6" fill="#ddd" stroke="#111"/>`).join('')
      + [-130, -110, -90, -70].map(py => `<path d="M-6 ${py} h12" stroke="#c9b88a" stroke-width="1"/>`).join('')
      + `<path d="M0 -44 c-30 -2 -30 26 -18 34 c-26 6 -30 52 18 52 c48 0 44 -46 18 -52 c12 -8 12 -36 -18 -34z" fill="${body}" stroke="#111" stroke-width="2"/>`
      + `<circle cx="0" cy="-12" r="9" fill="#2a1d14" stroke="#111" stroke-width="1.2"/>`
      + `<rect x="-12" y="16" width="24" height="6" rx="2" fill="${dark}"/>`
      + `<path d="M-3 -168 V19 M0 -168 V19 M3 -168 V19" stroke="#f4ead2" stroke-width=".7"/>`
      + `<path d="M8 -4 q10 8 6 20 q-6 -6 -14 -4z" fill="${c.accent}" opacity=".85"/>`   // her pick guard, pink
      + '</g>';
  }

  /** A potted plant on the floor at x. */
  plant(x, c, { y = HannahWallScene.FLOOR, scale = 1 } = {}) {
    const leaf = (a, l) => `<path d="M0 0 q${l * 0.4} ${-l * 0.5} 0 ${-l} q${-l * 0.4} ${l * 0.5} 0 ${l}z" fill="#4fa36a" stroke="#111" stroke-width="1.2" transform="rotate(${a})"/>`;
    return `<g transform="translate(${x} ${y}) scale(${scale})">`
      + this.anim('sway', [-50, -25, 0, 25, 50].map((a, i) => `<g transform="translate(0 -46)">${leaf(a, 46 + (i % 2) * 14)}</g>`).join(''), { dur: 4 })
      + `<path d="M-22 -46 h44 l-6 46 h-32z" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="-25" y="-50" width="50" height="9" rx="3" fill="${c.trim}" stroke="#111" stroke-width="1.4"/></g>`;
  }
}
