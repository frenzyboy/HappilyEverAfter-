/* Gab's game room (GameRoom, through his room's game room door). Four walls, GameWallScene subclasses in this
   folder (station.js, consoles.js, figures.js, arcade.js), listed in GameRoom.WALLS. Dark walls lit by neon:
   an LED strip under the ceiling, glowing hex panels. Built on HannahWallScene for the shared room pieces (shell,
   light switch shading, night wash, plant, glow), with its own palette. Follows the mood (1 grey, 2 warming,
   3 full colour) and the night; the neon glows when the lights are on (night or full colour, or switched on).
   args: { mood, night, weather, lights } */
class GameWallScene extends HannahWallScene {
  get colors() {
    const c = [
      null,
      { wall: '#3a3d48', wall2: '#33363f', floor: '#2a2c33', trim: '#6a6e7a', cover: '#555a66', accent: '#8a8e9a', rug: '#44485a', wood: '#5a5450', glass: '#9aa4ae', neon: '#9aa0aa', neon2: '#7a808a' },
      { wall: '#33304a', wall2: '#2c2a40', floor: '#24233a', trim: '#7c5cff', cover: '#4a4766', accent: '#e58aac', rug: '#3a3366', wood: '#6a5040', glass: '#b9d4ea', neon: '#c98aff', neon2: '#6fd8ff' },
      { wall: '#2a2c4a', wall2: '#23253f', floor: '#1f2036', trim: '#7c5cff', cover: '#3e4170', accent: '#ff4fd8', rug: '#3a2f7b', wood: '#7a5638', glass: '#8fd8ff', neon: '#ff4fd8', neon2: '#3ff0ff' }
    ][Math.min(3, Math.max(1, this.mood))];
    return this.shade(c, 0.25);
  }

  /** An RGB LED strip along the top of the wall, glowing when the lights are on. */
  ledStrip(c) {
    const on = this.lit;
    return `<rect x="-3000" y="14" width="7100" height="8" fill="${on ? c.neon : c.cover}"/>`
      + (on ? this.anim('glow', `<rect x="-3000" y="6" width="7100" height="24" fill="${c.neon}" opacity=".35"/>`, { dur: 2.4 }) : '');
  }

  /** Hexagon light panels on the wall, from (x, y): cells [[col, row], …], each glowing in turn. */
  hexes(x, y, cells, c) {
    const on = this.lit, r = 26, cols = [c.neon, c.neon2, c.trim];
    return cells.map(([col, row], i) => {
      const cx = x + col * r * 1.75, cy = y + row * r * 1.52 + (col % 2) * r * 0.76;
      const pts = Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
      const hex = `<polygon points="${pts}" fill="${on ? cols[i % 3] : c.cover}" stroke="#111" stroke-width="2" opacity="${on ? 0.85 : 1}"/>`;
      return on ? this.anim('twinkle', hex, { dur: 3, delay: i * 0.4 }) : hex;
    }).join('');
  }

  /** A gaming chair (racing style) on the floor at x. */
  gamingChair(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<path d="M${x - 46} ${F - 200} q46 -30 92 0 v110 h-92z" fill="#1d1e26" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x - 30} ${F - 196} v100 M${x + 30} ${F - 196} v100" stroke="${c.neon}" stroke-width="6"/>`
      + `<rect x="${x - 54}" y="${F - 94}" width="108" height="22" rx="8" fill="#1d1e26" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x} ${F - 72} V${F - 16} M${x - 42} ${F} L${x} ${F - 16} L${x + 42} ${F}" stroke="#222" stroke-width="5" fill="none"/>`
      + `<circle cx="${x - 42}" cy="${F}" r="5" fill="#222"/><circle cx="${x + 42}" cy="${F}" r="5" fill="#222"/>`;
  }

  /** A game controller at (x, y) in a colour, turned by r degrees. */
  controller(x, y, fill, r = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 -10 q-14 0 -16 20 q0 14 12 12 l10 -10 h48 l10 10 q12 2 12 -12 q-2 -20 -16 -20z" fill="${fill}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M-26 0 h12 M-20 -6 v12" stroke="#111" stroke-width="3"/><circle cx="18" cy="-3" r="3" fill="#111"/><circle cx="26" cy="3" r="3" fill="#111"/></g>`;
  }
}
