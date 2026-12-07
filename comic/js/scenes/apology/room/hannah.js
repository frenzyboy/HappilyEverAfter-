/* Hannah's room, opened from her house on the map ("Visit her room ♪": HannahRoom, js/core/HannahRoom.js).
   Plan: hannah-room-plan.md. One 1100×620 wall. She loves singing, so the room is built round a little stage:
   left, a karaoke speaker (lyrics scrolling on its screen, notes drifting up), pink headphones on a hook, song books,
   a framed vinyl record; middle, a round rug with her microphone on its stand, a ring light, fairy lights and a
   "Sing your heart out ♪" sign; right, her desk (a lamp, a lyrics notebook, a mirror with photo strips, and Gab's
   white lilies once she has opened the surprise), a window with the weather and the bed with a plushie bunny.
   She isn't in it: it's her room, waiting for her.
   Her colours (pink walls, purple trim) follow the mood: 1 grey, 2 warming, 3 full colour; night darkens the room
   and lights the lamps. Nothing is clickable yet.
   args: { mood, night, weather, lilies } */
class HannahRoomScene extends RoomWallScene {
  static size = [1100, 620];
  static alt = "Hannah's room: a little stage with a microphone on a stand and a ring light, a karaoke speaker, "
    + 'pink headphones, a framed record, a sign that says "Sing your heart out", a desk with a mirror, a window and her bed.';
  static FLOOR = 470;

  get colors() {
    const c = [
      null,
      { wall: '#8d8790', wall2: '#7d7882', floor: '#5f5a62', trim: '#6f6a74', cover: '#a8a2ae', accent: '#b9b2bd', rug: '#7d7484', wood: '#6e6460', glass: '#c4c9cf' },
      { wall: '#e8cdd8', wall2: '#d9b8c9', floor: '#b99a8a', trim: '#9a6fb0', cover: '#ecc3d6', accent: '#e58aac', rug: '#c9a6e0', wood: '#a8785a', glass: '#d7e6f2' },
      { wall: '#ffd6e7', wall2: '#ffc2da', floor: '#f0b89a', trim: '#8e5bd0', cover: '#ffb3d1', accent: '#ff6f8f', rug: '#c9a6f0', wood: '#b9825c', glass: '#e4f2ff' }
    ][Math.min(3, Math.max(1, this.mood))];
    if (!this.night) return c;
    return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, MapScene.mix(v, '#10142e', 0.45)]));
  }

  /** Lights are on: at night, or in full colour. */
  get lit() { return this.night || this.mood === 3; }

  #room(c) {
    const F = HannahRoomScene.FLOOR;
    return `<rect x="-50" y="-50" width="1200" height="${F + 50}" fill="${c.wall}"/>`
      + `<rect x="-50" y="${F - 90}" width="1200" height="90" fill="${c.wall2}"/>`
      + `<rect x="-50" y="${F - 94}" width="1200" height="6" fill="${c.trim}"/>`
      + `<rect x="-50" y="${F - 6}" width="1200" height="8" fill="#00000040"/>`
      + `<rect x="-50" y="${F}" width="1200" height="200" fill="${c.floor}"/>`
      + `<path d="M-50 ${F + 50} H1150 M-50 ${F + 100} H1150" stroke="#00000018" stroke-width="2"/>`
      // little note decals on the wall
      + [[330, 236, -10], [650, 190, 12], [300, 70, 8], [770, 70, -6], [520, 230, 0]].map(([x, y, r], i) =>
        `<text x="${x}" y="${y}" font-size="${i % 2 ? 26 : 32}" fill="${c.trim}" opacity=".35" text-anchor="middle" transform="rotate(${r} ${x} ${y})">${i % 2 ? '♫' : '♪'}</text>`).join('');
  }

  /** The framed record on the wall. */
  #vinyl(x, y, c) {
    return `<rect x="${x - 58}" y="${y - 58}" width="116" height="116" rx="4" fill="#fff6e8" stroke="#c9a040" stroke-width="7"/>`
      + `<rect x="${x - 58}" y="${y - 58}" width="116" height="116" rx="4" fill="none" stroke="#111" stroke-width="1.6"/>`
      + `<circle cx="${x}" cy="${y}" r="44" fill="#1d1a22" stroke="#111" stroke-width="1.6"/>`
      + [36, 29, 22].map(r => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3b3644" stroke-width="1.2"/>`).join('')
      + `<circle cx="${x}" cy="${y}" r="14" fill="${c.accent}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff6e8"/>`
      + `<path d="M${x - 30} ${y - 24} q10 -10 22 -12" stroke="#ffffff40" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }

  /** The karaoke speaker: lyrics scroll on its screen, notes drift up from it. */
  #speaker(x, c) {
    const F = HannahRoomScene.FLOOR, top = F - 180, clip = this.uid('lyrics');
    const lyric = '♪ la la la… sing it with me… ♪ la la la… ';
    return `<rect x="${x}" y="${top}" width="130" height="180" rx="12" fill="#3a3346" stroke="#111" stroke-width="2"/>`
      + `<defs><clipPath id="${clip}"><rect x="${x + 12}" y="${top + 12}" width="106" height="38" rx="4"/></clipPath></defs>`
      + `<rect x="${x + 12}" y="${top + 12}" width="106" height="38" rx="4" fill="#1d1a2a" stroke="#111" stroke-width="1.4"/>`
      + `<g clip-path="url(#${clip})"><g class="hroom-lyrics">`
      + this.text(x + 16, top + 37, lyric + lyric, { size: 15, fill: this.lit ? '#9cff9a' : '#6e8a6e', weight: 700 }) + '</g></g>'
      + `<circle cx="${x + 65}" cy="${top + 105}" r="40" fill="#25212e" stroke="${c.accent}" stroke-width="4"/>`
      + `<circle cx="${x + 65}" cy="${top + 105}" r="18" fill="#3a3346" stroke="#111" stroke-width="1.4"/>`
      + `<circle cx="${x + 65}" cy="${top + 160}" r="10" fill="#25212e" stroke="#111" stroke-width="1.4"/>`
      + ['♪', '♫', '♪'].map((n, i) => this.anim('float',
        this.text(x + 40 + i * 28, top - 12, n, { size: 26, display: true, fill: c.accent, anchor: 'middle' }), { dur: 3.4, delay: i * 1.1 })).join('');
  }

  #headphones(x, y, c) {
    return `<rect x="${x - 4}" y="${y - 6}" width="8" height="12" fill="${c.wood}" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${x - 26} ${y + 46} V${y + 26} a26 26 0 0 1 52 0 V${y + 46}" fill="none" stroke="#111" stroke-width="9" stroke-linecap="round"/>`
      + `<path d="M${x - 26} ${y + 46} V${y + 26} a26 26 0 0 1 52 0 V${y + 46}" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round"/>`
      + [-1, 1].map(s => `<rect x="${x + s * 26 - 9}" y="${y + 36}" width="18" height="28" rx="8" fill="${c.cover}" stroke="#111" stroke-width="1.6"/>`).join('');
  }

  #books(x, c) {
    const F = HannahRoomScene.FLOOR;
    return [[c.trim, 70, 0], [c.accent, 62, 4], ['#4767a0', 74, -3]].map(([fill, w, dx], i) =>
      `<rect x="${x + dx}" y="${F - 14 * (i + 1)}" width="${w}" height="14" rx="2" fill="${fill}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${x + dx + 8} ${F - 14 * i - 7} h${w - 22}" stroke="#ffffff70" stroke-width="2"/>`).join('');
  }

  /** The little stage: a round rug, the microphone on its stand, the ring light. */
  #stage(x, c) {
    const F = HannahRoomScene.FLOOR, rx = x + 100;
    const ring = (this.lit ? this.softGlow(rx, 270, 90, 'ringlight', { opacity: 0.55 }) : '')
      + `<path d="M${rx} ${F + 14} V318 M${rx - 22} ${F + 18} L${rx} ${F + 4} L${rx + 22} ${F + 18}" stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"/>`
      + `<circle cx="${rx}" cy="270" r="46" fill="none" stroke="#111" stroke-width="14"/>`
      + `<circle cx="${rx}" cy="270" r="46" fill="none" stroke="${this.lit ? '#fffbe8' : '#d8d6d2'}" stroke-width="9"/>`;
    const mic = `<path d="M${x} ${F + 26} V300" stroke="#2a2a2a" stroke-width="5" stroke-linecap="round"/>`
      + `<path d="M${x - 26} ${F + 34} L${x} ${F + 20} L${x + 26} ${F + 34}" stroke="#2a2a2a" stroke-width="4" fill="none" stroke-linecap="round"/>`
      + `<path d="M${x} 300 l14 -20" stroke="#2a2a2a" stroke-width="5" stroke-linecap="round"/>`
      + `<g transform="rotate(35 ${x + 20} 272)"><rect x="${x + 11}" y="242" width="18" height="40" rx="9" fill="#3b3b44" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 11}" y="242" width="18" height="18" rx="9" fill="#9aa0aa" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 13} 251 h14 M${x + 20} 244 v14" stroke="#5d6370" stroke-width="1.2"/>`
      + `<rect x="${x + 11}" y="264" width="18" height="4" fill="${c.accent}"/></g>`
      + `<path d="M${x + 4} ${F + 24} q30 22 80 12 t90 18" stroke="#2a2a2a" stroke-width="3" fill="none"/>`;
    return `<ellipse cx="${x + 40}" cy="${F + 36}" rx="160" ry="36" fill="${c.rug}" stroke="#111" stroke-width="2"/>`
      + `<ellipse cx="${x + 40}" cy="${F + 36}" rx="128" ry="26" fill="none" stroke="#ffffff66" stroke-width="3" stroke-dasharray="10 8"/>`
      + ring + mic;
  }

  #sign(x, y, c) {
    return `<path d="M${x - 60} ${y - 52} L${x} ${y - 82} L${x + 60} ${y - 52}" stroke="#555" stroke-width="1.6" fill="none"/>`
      + `<circle cx="${x}" cy="${y - 82}" r="4" fill="#888" stroke="#111"/>`
      + `<rect x="${x - 128}" y="${y - 54}" width="256" height="62" rx="8" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x - 120}" y="${y - 46}" width="240" height="46" rx="5" fill="#fff6e8" stroke="#111" stroke-width="1.2"/>`
      + this.text(x, y - 14, 'Sing your heart out ♪', { size: 25, display: true, fill: c.trim, anchor: 'middle', spacing: 1 });
  }

  /** Fairy lights along the wall over the stage: lit in mood 2 and 3. */
  #fairy(x0, x1, y) {
    const on = this.mood > 1, colors = ['#ffd34e', '#ff6f8f', '#7cd3ff', '#c9a6f0'];
    let wire = `M${x0} ${y}`, bulbs = '';
    for (let i = 0, n = 18; i <= n; i++) {
      const bx = x0 + (x1 - x0) * i / n, by = y + 16 * Math.sin(Math.PI * ((i % 6) / 6));
      wire += ` L${bx.toFixed(1)} ${by.toFixed(1)}`;
      const bulb = `<circle cx="${bx.toFixed(1)}" cy="${(by + 6).toFixed(1)}" r="5" fill="${on ? colors[i % 4] : '#9a9aa0'}" stroke="#333" stroke-width=".8"/>`;
      bulbs += on ? this.anim('twinkle', bulb, { delay: (i % 5) * 0.3, dur: 1.8 }) : bulb;
    }
    return `<path d="${wire}" stroke="#333" stroke-width="1.4" fill="none"/>${bulbs}`;
  }

  /** Her desk: the lamp, a lyrics notebook, the mirror with photo strips, Gab's lilies (after the surprise). */
  #desk(x, c) {
    const F = HannahRoomScene.FLOOR, top = F - 84, w = 190;
    const lamp = (this.night ? this.softGlow(x + 30, top - 40, 70, 'hlamp', { opacity: 0.5 }) : '')
      + `<path d="M${x + 14} ${top} h32 M${x + 30} ${top} V${top - 44}" stroke="#333" stroke-width="4" stroke-linecap="round"/>`
      + `<path d="M${x + 10} ${top - 44} L${x + 18} ${top - 72} H${x + 42} L${x + 50} ${top - 44}Z" fill="${c.cover}" stroke="#111" stroke-width="1.6"/>`;
    const book = `<path d="M${x + 66} ${top - 2} l28 -6 l28 6 v-2 l-28 -6 l-28 6z" fill="#111"/>`
      + `<path d="M${x + 66} ${top - 4} l28 -6 v-30 l-28 6z M${x + 122} ${top - 4} l-28 -6 v-30 l28 6z" fill="#fff6e8" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${x + 72} ${top - 18} l16 -3 M${x + 72} ${top - 26} l16 -3 M${x + 100} ${top - 21} l16 3 M${x + 100} ${top - 29} l16 3" stroke="${c.trim}" stroke-width="1.4"/>`
      + this.text(x + 108, top - 34, '♪', { size: 12, fill: c.accent, anchor: 'middle' });
    const mx = x + 90, my = top - 150;
    const mirror = `<ellipse cx="${mx}" cy="${my}" rx="46" ry="58" fill="${c.accent}" stroke="#111" stroke-width="2"/>`
      + `<ellipse cx="${mx}" cy="${my}" rx="37" ry="49" fill="${c.glass}" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${mx - 20} ${my - 28} l14 -12 M${mx - 22} ${my - 14} l24 -22" stroke="#ffffffaa" stroke-width="3" stroke-linecap="round"/>`
      + [[mx + 36, my - 10, 10], [mx - 52, my + 4, -8]].map(([px, py, r]) => `<g transform="rotate(${r} ${px} ${py})">`
        + `<rect x="${px}" y="${py}" width="18" height="52" fill="#fff" stroke="#111" stroke-width="1.2"/>`
        + [0, 1, 2].map(k => `<rect x="${px + 3}" y="${py + 3 + k * 16}" width="12" height="13" fill="${[c.cover, c.rug, c.accent][k]}"/>`).join('') + '</g>').join('');
    const vx = x + w - 28;
    const lilies = this.args.lilies
      ? this.lily(vx - 14, top - 62, { scale: 0.42, rotate: -20, delay: 0.2 }) + this.lily(vx + 4, top - 76, { scale: 0.46, delay: 0.4 }) + this.lily(vx + 20, top - 58, { scale: 0.4, rotate: 22, delay: 0.6 })
        + `<path d="M${vx - 12} ${top - 52} Q${vx - 4} ${top - 40} ${vx} ${top - 30} M${vx + 4} ${top - 64} V${top - 30} M${vx + 18} ${top - 50} Q${vx + 10} ${top - 40} ${vx + 6} ${top - 30}" stroke="#5f9a52" stroke-width="2.4" fill="none"/>`
        + `<path d="M${vx - 10} ${top - 32} h22 l-3 32 h-16z" fill="#cfe6f2" stroke="#111" stroke-width="1.4" opacity=".92"/>`
      : '';
    return mirror
      + `<rect x="${x}" y="${top}" width="${w}" height="12" rx="3" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 12} ${top + 12} V${F} M${x + w - 12} ${top + 12} V${F}" stroke="${MapScene.mix(c.wood, '#111111', 0.3)}" stroke-width="8"/>`
      + lamp + book + lilies;
  }

  /** The window: the weather now (or the mood's), by day or night, with curtains. */
  #window(x, y, w, h, c) {
    const kind = this.weather || { 1: 'rain', 2: 'cloudy', 3: 'clear' }[this.mood], night = this.night, clip = this.uid('hwin');
    const sky = night ? { clear: '#1b2148', cloudy: '#22283e', rain: '#1a1f30', storm: '#14182a' }[kind]
      : { clear: '#9fd4ff', cloudy: '#c3ccd6', rain: '#8a96a8', storm: '#6f7888' }[kind];
    let view = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/>`;
    if (night && kind !== 'storm') view += [[30, 30], [80, 60], [150, 24], [120, 90], [60, 110]].map(([sx, sy]) => `<circle cx="${x + sx}" cy="${y + sy}" r="1.8" fill="#fff8d0"/>`).join('')
      + (kind === 'clear' ? `<circle cx="${x + w - 44}" cy="${y + 40}" r="18" fill="#fff3c4"/>` : '');
    if (!night && kind === 'clear') view += `<circle cx="${x + w - 44}" cy="${y + 42}" r="22" fill="#ffd34e"/>`;
    if (kind !== 'clear') view += `<g fill="${night ? '#3a4058' : '#eef1f5'}" opacity=".9"><ellipse cx="${x + 60}" cy="${y + 50}" rx="40" ry="14"/><ellipse cx="${x + 140}" cy="${y + 80}" rx="46" ry="16"/></g>`;
    if (kind === 'rain' || kind === 'storm') view += `<path d="${Array.from({ length: 14 }, (_, i) => `M${x + 10 + i * 14} ${y + 20 + (i % 3) * 30} l-6 18`).join(' ')}" stroke="#c9d6ea" stroke-width="2" opacity=".7"/>`;
    // rooftops of the neighbourhood
    view += `<path d="M${x} ${y + h} V${y + h - 40} l30 -22 l30 22 h20 l26 -18 l26 18 h30 l28 -20 l28 20 V${y + h}Z" fill="${night ? '#141830' : '#8a8fa8'}"/>`;
    if (night) view += [[x + 22, y + h - 28], [x + 104, y + h - 24], [x + 178, y + h - 26]].map(([wx, wy]) => `<rect x="${wx}" y="${wy}" width="8" height="8" fill="#ffd36e"/>`).join('');
    const curtain = side => {
      const cx = side < 0 ? x - 34 : x + w + 6;
      return this.anim('sway', `<path d="M${cx} ${y - 18} h28 q-8 ${h / 2} 4 ${h + 40} h-34 q8 -${h / 2} 2 -${h + 40}z" fill="${c.cover}" stroke="#111" stroke-width="1.6"/>`, { dur: 5, delay: side < 0 ? 0 : -2 });
    };
    return `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`
      + `<rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" fill="${c.trim}" stroke="#111" stroke-width="2"/>`
      + `<g clip-path="url(#${clip})">${view}</g>`
      + `<path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="${c.trim}" stroke-width="6"/>`
      + `<rect x="${x - 16}" y="${y + h + 8}" width="${w + 32}" height="10" rx="3" fill="${c.wood}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${x - 44} ${y - 20} H${x + w + 44}" stroke="#555" stroke-width="4" stroke-linecap="round"/>`
      + curtain(-1) + curtain(1);
  }

  /** Her bed, pastel covers, and a plushie bunny on the pillow. */
  #bed(x, c) {
    const F = HannahRoomScene.FLOOR, w = 250;
    const bx = x + 60, by = F - 92;
    const bunny = this.anim('bob', `<ellipse cx="${bx}" cy="${by}" rx="20" ry="18" fill="#fff6f0" stroke="#111" stroke-width="1.6"/>`
      + `<circle cx="${bx}" cy="${by - 24}" r="15" fill="#fff6f0" stroke="#111" stroke-width="1.6"/>`
      + `<ellipse cx="${bx - 7}" cy="${by - 48}" rx="5" ry="14" fill="#fff6f0" stroke="#111" stroke-width="1.4"/><ellipse cx="${bx + 7}" cy="${by - 48}" rx="5" ry="14" fill="#fff6f0" stroke="#111" stroke-width="1.4"/>`
      + `<ellipse cx="${bx - 7}" cy="${by - 47}" rx="2" ry="8" fill="${c.cover}"/><ellipse cx="${bx + 7}" cy="${by - 47}" rx="2" ry="8" fill="${c.cover}"/>`
      + `<circle cx="${bx - 5}" cy="${by - 25}" r="1.8" fill="#111"/><circle cx="${bx + 5}" cy="${by - 25}" r="1.8" fill="#111"/>`
      + `<path d="M${bx - 3} ${by - 19} q3 3 6 0" stroke="#111" stroke-width="1.2" fill="none"/>`
      + `<circle cx="${bx - 10}" cy="${by - 20}" r="3" fill="#ffb3c6" opacity=".8"/><circle cx="${bx + 10}" cy="${by - 20}" r="3" fill="#ffb3c6" opacity=".8"/>`, { dur: 3 });
    return `<rect x="${x}" y="${F - 150}" width="22" height="150" rx="6" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 6}" y="${F - 86}" width="${w}" height="56" rx="10" fill="#fff6f0" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 24}" y="${F - 112}" width="78" height="32" rx="14" fill="#fff" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 96} ${F - 90} H${x + w + 6} V${F - 34} H${x + 86} q-10 -26 10 -56z" fill="${c.cover}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 120} ${F - 74} h20 M${x + 160} ${F - 60} h20 M${x + 200} ${F - 76} h20 M${x + 136} ${F - 50} h16 M${x + 210} ${F - 50} h16" stroke="#ffffffaa" stroke-width="4" stroke-linecap="round"/>`
      + `<rect x="${x}" y="${F - 34}" width="${w + 12}" height="26" rx="4" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 10} ${F - 8} V${F} M${x + w} ${F - 8} V${F}" stroke="#111" stroke-width="6"/>`
      + bunny;
  }

  draw() {
    const c = this.colors;
    return [
      this.#room(c),
      this.#fairy(300, 700, 46),
      this.#vinyl(150, 130, c),
      this.#sign(500, 190, c),
      this.#headphones(256, 236, c),
      this.#speaker(70, c),
      this.#books(214, c),
      this.#stage(450, c),
      this.#desk(640, c),
      this.#window(880, 70, 180, 190, c),
      this.#bed(840, c),
      this.night ? `<rect x="-50" y="-50" width="1200" height="720" fill="#0b0f2a" opacity=".12"/>` : ''
    ].join('');
  }
}
