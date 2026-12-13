/* Hannah's room, opened from her house on the map ("Visit her room ♪": HannahRoom, js/core/HannahRoom.js).
   Plan: hannah-room-plan.md. Four walls you turn between, like Gab's room; each wall is one 1100×620 drawing,
   a HannahWallScene subclass in this folder (stage.js, desk.js, door.js, window.js), listed in HannahRoom.WALLS.
   This base holds her colours and the room's shared pieces. She loves singing, so everything leans that way.
   She isn't in the room: it's her room, waiting for her.
   Her colours (pink walls, purple trim) follow the mood: 1 grey, 2 warming, 3 full colour; night darkens the room
   and lights the lamps. Nothing is clickable yet.
   args: { mood, night, weather, lilies } */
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
    if (!this.night) return c;
    return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, MapScene.mix(v, '#10142e', 0.45)]));
  }

  /** Lights are on: at night, or in full colour. */
  get lit() { return this.night || this.mood === 3; }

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
  nightVeil() { return this.night ? '<rect x="-3000" y="-3000" width="7100" height="7000" fill="#0b0f2a" opacity=".12" pointer-events="none"/>' : ''; }

  /** The framed record on the wall. */
  vinyl(x, y, c) {
    return `<rect x="${x - 58}" y="${y - 58}" width="116" height="116" rx="4" fill="#fff6e8" stroke="#c9a040" stroke-width="7"/>`
      + `<rect x="${x - 58}" y="${y - 58}" width="116" height="116" rx="4" fill="none" stroke="#111" stroke-width="1.6"/>`
      + `<circle cx="${x}" cy="${y}" r="44" fill="#1d1a22" stroke="#111" stroke-width="1.6"/>`
      + [36, 29, 22].map(r => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3b3644" stroke-width="1.2"/>`).join('')
      + `<circle cx="${x}" cy="${y}" r="14" fill="${c.accent}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff6e8"/>`
      + `<path d="M${x - 30} ${y - 24} q10 -10 22 -12" stroke="#ffffff40" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }

  /** A karaoke speaker standing on the floor at x; lyrics: words scroll on its screen. Notes drift up from it. */
  speaker(x, c, { lyrics = true } = {}) {
    const F = HannahWallScene.FLOOR, top = F - 180, clip = this.uid('lyrics');
    const lyric = '♪ la la la… sing it with me… ♪ la la la… ';
    const screen = lyrics
      ? `<defs><clipPath id="${clip}"><rect x="${x + 12}" y="${top + 12}" width="106" height="38" rx="4"/></clipPath></defs>`
        + `<rect x="${x + 12}" y="${top + 12}" width="106" height="38" rx="4" fill="#1d1a2a" stroke="#111" stroke-width="1.4"/>`
        + `<g clip-path="url(#${clip})"><g class="hroom-lyrics">`
        + this.text(x + 16, top + 37, lyric + lyric, { size: 15, fill: this.lit ? '#9cff9a' : '#6e8a6e', weight: 700 }) + '</g></g>'
      : `<circle cx="${x + 65}" cy="${top + 32}" r="18" fill="#25212e" stroke="#111" stroke-width="1.4"/>`;
    return `<rect x="${x}" y="${top}" width="130" height="180" rx="12" fill="#3a3346" stroke="#111" stroke-width="2"/>`
      + screen
      + `<circle cx="${x + 65}" cy="${top + 105}" r="40" fill="#25212e" stroke="${c.accent}" stroke-width="4"/>`
      + `<circle cx="${x + 65}" cy="${top + 105}" r="18" fill="#3a3346" stroke="#111" stroke-width="1.4"/>`
      + `<circle cx="${x + 65}" cy="${top + 160}" r="10" fill="#25212e" stroke="#111" stroke-width="1.4"/>`
      + ['♪', '♫', '♪'].map((n, i) => this.anim('float',
        this.text(x + 40 + i * 28, top - 12, n, { size: 26, display: true, fill: c.accent, anchor: 'middle' }), { dur: 3.4, delay: i * 1.1 + (lyrics ? 0 : 0.5) })).join('');
  }

  headphones(x, y, c) {
    return `<rect x="${x - 4}" y="${y - 6}" width="8" height="12" fill="${c.wood}" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${x - 26} ${y + 46} V${y + 26} a26 26 0 0 1 52 0 V${y + 46}" fill="none" stroke="#111" stroke-width="9" stroke-linecap="round"/>`
      + `<path d="M${x - 26} ${y + 46} V${y + 26} a26 26 0 0 1 52 0 V${y + 46}" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round"/>`
      + [-1, 1].map(s => `<rect x="${x + s * 26 - 9}" y="${y + 36}" width="18" height="28" rx="8" fill="${c.cover}" stroke="#111" stroke-width="1.6"/>`).join('');
  }

  /** A stack of song books on the surface at y (default the floor). */
  songBooks(x, c, y = HannahWallScene.FLOOR) {
    return [[c.trim, 70, 0], [c.accent, 62, 4], ['#4767a0', 74, -3]].map(([fill, w, dx], i) =>
      `<rect x="${x + dx}" y="${y - 14 * (i + 1)}" width="${w}" height="14" rx="2" fill="${fill}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${x + dx + 8} ${y - 14 * i - 7} h${w - 22}" stroke="#ffffff70" stroke-width="2"/>`).join('');
  }

  /** The little stage: a round rug, the microphone on its stand at x, the ring light beside it. */
  stage(x, c) {
    const F = HannahWallScene.FLOOR, rx = x + 100;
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

  /** A hanging wooden sign with hand-lettered words. */
  sign(x, y, words, c, { w = 256 } = {}) {
    return `<path d="M${x - 60} ${y - 52} L${x} ${y - 82} L${x + 60} ${y - 52}" stroke="#555" stroke-width="1.6" fill="none"/>`
      + `<circle cx="${x}" cy="${y - 82}" r="4" fill="#888" stroke="#111"/>`
      + `<rect x="${x - w / 2}" y="${y - 54}" width="${w}" height="62" rx="8" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x - w / 2 + 8}" y="${y - 46}" width="${w - 16}" height="46" rx="5" fill="#fff6e8" stroke="#111" stroke-width="1.2"/>`
      + this.text(x, y - 14, words, { size: 25, display: true, fill: c.trim, anchor: 'middle', spacing: 1 });
  }

  /** Fairy lights along the wall from x0 to x1: lit in mood 2 and 3. */
  fairy(x0, x1, y) {
    const on = this.mood > 1, colors = ['#ffd34e', '#ff6f8f', '#7cd3ff', '#c9a6f0'];
    let wire = `M${x0} ${y}`, bulbs = '';
    const n = Math.round((x1 - x0) / 22);
    for (let i = 0; i <= n; i++) {
      const bx = x0 + (x1 - x0) * i / n, by = y + 16 * Math.sin(Math.PI * ((i % 6) / 6));
      wire += ` L${bx.toFixed(1)} ${by.toFixed(1)}`;
      const bulb = `<circle cx="${bx.toFixed(1)}" cy="${(by + 6).toFixed(1)}" r="5" fill="${on ? colors[i % 4] : '#9a9aa0'}" stroke="#333" stroke-width=".8"/>`;
      bulbs += on ? this.anim('twinkle', bulb, { delay: (i % 5) * 0.3, dur: 1.8 }) : bulb;
    }
    return `<path d="${wire}" stroke="#333" stroke-width="1.4" fill="none"/>${bulbs}`;
  }

  /** A little table lamp standing at (x, y): glows at night. */
  tableLamp(x, y, c, name = 'hlamp') {
    return (this.night ? this.softGlow(x, y - 40, 70, name, { opacity: 0.5 }) : '')
      + `<path d="M${x - 16} ${y} h32 M${x} ${y} V${y - 44}" stroke="#333" stroke-width="4" stroke-linecap="round"/>`
      + `<path d="M${x - 20} ${y - 44} L${x - 12} ${y - 72} H${x + 12} L${x + 20} ${y - 44}Z" fill="${c.cover}" stroke="#111" stroke-width="1.6"/>`;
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
