/* Hannah's recording studio (StudioRoom, through her bedroom door). Four walls, StudioWallScene subclasses in this
   folder (booth.js, mix.js, covers.js, instruments.js), listed in StudioRoom.WALLS. Darker than her bedroom: plum
   walls lined with acoustic foam, her pinks for the lights. Follows the mood (1 grey, 2 warming, 3 full colour) and
   the night like her room; the lights (REC, the neon sign) are on at night or in full colour.
   args: { mood, night, weather } */
class StudioWallScene extends HannahWallScene {
  get colors() {
    const c = [
      null,
      { wall: '#5f5a66', wall2: '#55505c', floor: '#45414a', trim: '#6f6a74', cover: '#8d8790', accent: '#a8a2ae', rug: '#625d68', wood: '#6e6460', glass: '#9aa4ae', foam: '#4a4652', foam2: '#3d3944' },
      { wall: '#6e5a7e', wall2: '#5f4d6e', floor: '#5a4a5a', trim: '#9a6fb0', cover: '#c9a6e0', accent: '#e58aac', rug: '#7d5f8e', wood: '#8a6448', glass: '#b9d4ea', foam: '#4a3a5a', foam2: '#3b2e4a' },
      { wall: '#6b4f8f', wall2: '#5a417c', floor: '#5a4668', trim: '#ff6f8f', cover: '#ffb3d1', accent: '#ff6f8f', rug: '#8e5bd0', wood: '#9a6a48', glass: '#c4e4ff', foam: '#3f2f5c', foam2: '#302348' }
    ][Math.min(3, Math.max(1, this.mood))];
    if (!this.night) return c;
    return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, MapScene.mix(v, '#10142e', 0.3)]));
  }

  /** Acoustic foam: cols × rows wedge tiles from (x, y), each 44 square, the ridges turning every other tile. */
  foam(x, y, cols, rows, c) {
    let out = '';
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const tx = x + k * 46, ty = y + r * 46, flip = (r + k) % 2;
      out += `<rect x="${tx}" y="${ty}" width="44" height="44" rx="3" fill="${c.foam}" stroke="${c.foam2}" stroke-width="2"/>`
        + (flip ? [10, 22, 34].map(d => `<path d="M${tx + d} ${ty + 4} v36" stroke="${c.foam2}" stroke-width="3"/>`).join('')
          : [10, 22, 34].map(d => `<path d="M${tx + 4} ${ty + d} h36" stroke="${c.foam2}" stroke-width="3"/>`).join(''));
    }
    return out;
  }

  /** The "● RECORDING" light, lit (red, glowing) when the lights are on. */
  recLight(x, y) {
    const on = this.lit;
    return (on ? this.softGlow(x, y, 90, 'rec', { opacity: 0.5, color: '#ff3b4f' }) : '')
      + `<rect x="${x - 86}" y="${y - 22}" width="172" height="44" rx="10" fill="${on ? '#ff3b4f' : '#5a3a40'}" stroke="#111" stroke-width="2"/>`
      + (on ? this.anim('blink', `<circle cx="${x - 62}" cy="${y}" r="8" fill="#fff"/>`, { dur: 1.4 }) : `<circle cx="${x - 62}" cy="${y}" r="8" fill="#a08088"/>`)
      + this.text(x + 10, y + 9, 'RECORDING', { size: 24, display: true, fill: on ? '#fff' : '#b9a0a4', anchor: 'middle', spacing: 2 });
  }

  /** A small studio monitor speaker standing at (x, y) (its bottom). */
  monitorSpeaker(x, y, c) {
    return `<rect x="${x - 26}" y="${y - 70}" width="52" height="70" rx="6" fill="#26212e" stroke="#111" stroke-width="1.8"/>`
      + `<circle cx="${x}" cy="${y - 50}" r="9" fill="#3a3346" stroke="${c.accent}" stroke-width="2"/>`
      + `<circle cx="${x}" cy="${y - 22}" r="16" fill="#3a3346" stroke="${c.accent}" stroke-width="3"/><circle cx="${x}" cy="${y - 22}" r="6" fill="#1a1622"/>`;
  }
}
