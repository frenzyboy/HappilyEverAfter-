/* The map of the neighbourhood, opened by the round map button in Gab's room (MapView, js/core/MapView.js).
   Plan: map-plan.md. One 900×560 drawing seen from above: a grid of streets (a main road through the middle),
   blocks full of little houses, a park with a pond and a basketball court, trees, clouds drifting over,
   Gab's house with a pin, and far from it, across the main road, Hannah's (she loves singing: a pink house,
   a record for a window, notes rising, a microphone in the yard). The same houses every time (a seeded list).
   Mood: 1 grey, 2 warming, 3 full colour; at night everything darkens, windows and street lamps light up.
   Every house is a button (.map-spot, data-house, data-name, data-note, data-at: its middle on the map);
   MapView zooms to the one clicked and shows its name and note; data-visit (Hannah's) adds a button into the house.
   args: { mood, night } from Room. */
class MapScene extends RoomWallScene {
  static size = [900, 560];
  static alt = 'A map of the neighbourhood from above: streets full of little houses, a park with a pond, Gab\'s house with a pin on it, and far away across the main road Hannah\'s pink house with music notes rising from it.';
  static ROADS_Y = [[136, 28], [280, 40], [436, 28]];   // y, height (the middle one is the main road)
  static ROADS_X = [[196, 28], [440, 40], [696, 28]];   // x, width
  static PARK = [2, 2];                                  // the block (row, col) that is the park
  static HOME = [1, 1];                                  // Gab's block
  static HER = [0, 3];                                   // Hannah's block: far from his, across the main road

  /** Colours for the mood; at night mixed toward the dark. */
  get colors() {
    const c = [
      null,
      { grass: '#8f948f', park: '#9aa09a', road: '#5d6066', line: '#c9cbd0', walk: '#a9acaf', tree: '#6f7a72', water: '#8a97a8',
        walls: ['#c9c9c9', '#b5b8bc', '#d6d4d0'], roofs: ['#6f7378', '#868a90', '#5b5f66', '#7a7570'],
        glass: '#d0d4d8', home: '#8c7f86', pin: '#b06a6a', cloud: '#e4e6ea',
        her: '#b9b2bd', herRoof: '#7d7484', note: '#d6d0da' },
      { grass: '#a9b88a', park: '#b6c79a', road: '#6b6670', line: '#efe3cf', walk: '#c9bfae', tree: '#6f9a6a', water: '#8fb0c8',
        walls: ['#efe3cf', '#e2d6c2', '#f2e8da'], roofs: ['#b87a6a', '#a88a5e', '#7f8fa8', '#9a7a8e', '#c49a6c'],
        glass: '#c9def0', home: '#c9707e', pin: '#e0566f', cloud: '#fff6ea',
        her: '#ecc3d6', herRoof: '#9a6fb0', note: '#f2b8d0' },
      { grass: '#7ec46a', park: '#93d67c', road: '#5a5a66', line: '#fff27a', walk: '#d9d2c4', tree: '#3f9a4f', water: '#5fb4e8',
        walls: ['#fff6e8', '#ffe9c7', '#f4e4c1', '#e9f4ff'], roofs: ['#e0566f', '#4767a0', '#e0a400', '#ff6f61', '#4fa36a', '#8e5bd0'],
        glass: '#bfe3ff', home: '#e0566f', pin: '#ff6f61', cloud: '#ffffff',
        her: '#ffb3d1', herRoof: '#8e5bd0', note: '#ff6f8f' }
    ][Math.min(3, Math.max(1, this.mood))];
    if (!this.night) return c;
    const dark = v => Array.isArray(v) ? v.map(dark) : MapScene.mix(v, '#10142e', 0.55);
    return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, dark(v)]));
  }

  /** a and b as #rrggbb, f of the way from a to b. */
  static mix(a, b, f) {
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * f).toString(16).padStart(2, '0')).join('');
  }

  /** The same "random" numbers every time, so the map never changes. */
  static rng(seed = 7) {
    return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  }

  /** The blocks between the roads: [{ row, col, x, y, w, h }]. */
  get blocks() {
    const edges = (roads, end) => {
      const out = []; let from = 0;
      for (const [at, size] of roads) { out.push([from, at]); from = at + size; }
      out.push([from, end]);
      return out;
    };
    const rows = edges(MapScene.ROADS_Y, this.h), cols = edges(MapScene.ROADS_X, this.w);
    return rows.flatMap(([y0, y1], row) => cols.map(([x0, x1], col) => ({ row, col, x: x0, y: y0, w: x1 - x0, h: y1 - y0 })));
  }

  #roads(c) {
    const { ROADS_Y, ROADS_X } = MapScene, W = this.w, H = this.h;
    const road = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c.road}"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c.walk}" stroke-width="3"/>`;
    const dash = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c.line}" stroke-width="3" stroke-dasharray="16 12"/>`;
    return [
      ROADS_Y.map(([y, h]) => road(-4, y, W + 8, h)).join(''),
      ROADS_X.map(([x, w]) => road(x, -4, w, H + 8)).join(''),
      // the main roads' dashed middle lines
      dash(0, ROADS_Y[1][0] + ROADS_Y[1][1] / 2, W, ROADS_Y[1][0] + ROADS_Y[1][1] / 2),
      dash(ROADS_X[1][0] + ROADS_X[1][1] / 2, 0, ROADS_X[1][0] + ROADS_X[1][1] / 2, H)
    ].join('');
  }

  /** A little house, front on, standing on (0, 0); lit: its window glows at night. */
  #house(wall, roof, glass, { lit = false, scale = 1 } = {}) {
    const win = this.night ? (lit ? '#ffd36e' : MapScene.mix(glass, '#10142e', 0.3)) : glass;
    return `<g transform="scale(${scale})">`
      + '<ellipse cx="2" cy="1" rx="20" ry="4" fill="#00000026"/>'
      + `<rect x="-15" y="-21" width="30" height="21" fill="${wall}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M-19 -20 L0 -37 L19 -20Z" fill="${roof}" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/>`
      + `<rect x="-4" y="-11" width="8" height="11" fill="${MapScene.mix(roof, '#111111', 0.35)}" stroke="#111" stroke-width="1"/>`
      + `<rect x="6" y="-17" width="6" height="6" fill="${win}" stroke="#111" stroke-width="1"/>`
      + `<rect x="-12" y="-17" width="6" height="6" fill="${win}" stroke="#111" stroke-width="1"/>`
      + '</g>';
  }

  /** A round tree on (x, y), swaying a little. */
  #tree(x, y, c, r = 11) {
    const t = `<rect x="${x - 2}" y="${y - 8}" width="4" height="9" fill="#6b4f3e"/>`
      + `<circle cx="${x}" cy="${y - 8 - r}" r="${r}" fill="${c.tree}" stroke="#111" stroke-width="1.4"/>`
      + `<circle cx="${x - r / 3}" cy="${y - 8 - r * 1.3}" r="${r / 3}" fill="#ffffff2a"/>`;
    return this.anim('sway', t, { dur: 3 + (x % 7) / 3, delay: -(y % 5) / 2 });
  }

  #park(b, c) {
    const { x, y, w, h } = b, cx = x + w / 2;
    return [
      `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="10" fill="${c.park}" stroke="#111" stroke-width="1.6"/>`,
      // the pond
      `<ellipse cx="${x + 54}" cy="${y + h / 2 + 4}" rx="36" ry="24" fill="${c.water}" stroke="#111" stroke-width="1.6"/>`,
      `<path d="M${x + 36} ${y + h / 2} q8 -4 16 0 M${x + 56} ${y + h / 2 + 10} q8 -4 16 0" stroke="#ffffff88" stroke-width="2" fill="none"/>`,
      // the basketball court
      `<rect x="${cx + 8}" y="${y + 22}" width="84" height="72" fill="${MapScene.mix(c.roofs[0], c.walk, 0.4)}" stroke="#111" stroke-width="1.6"/>`,
      `<path d="M${cx + 50} ${y + 22} v72 M${cx + 8} ${y + 58} h84" stroke="#ffffffaa" stroke-width="2"/>`,
      `<circle cx="${cx + 50}" cy="${y + 58}" r="11" fill="none" stroke="#ffffffaa" stroke-width="2"/>`,
      `<circle cx="${cx + 18}" cy="${y + 58}" r="4" fill="none" stroke="#ff6f61" stroke-width="2"/><circle cx="${cx + 82}" cy="${y + 58}" r="4" fill="none" stroke="#ff6f61" stroke-width="2"/>`,
      // a bench, and trees round the edge
      `<rect x="${x + 92}" y="${y + h - 30}" width="26" height="7" rx="2" fill="#8a6a55" stroke="#111" stroke-width="1.2"/>`,
      [[x + 22, y + 32], [x + 100, y + 34], [x + 26, y + h - 12], [x + w - 16, y + h - 12], [x + 128, y + h - 14]].map(([tx, ty]) => this.#tree(tx, ty, c, 10)).join('')
    ].join('');
  }

  static NOTES = {
    gab: "Gab's house. Where I sit and write to you.",
    hannah: "Hannah's house ♪ Where the singing comes from.",
    house: "A neighbour's house. Nothing here yet…"
  };

  /** A house you can click: MapView reads its data. tab: reachable by Tab (only the two that matter). */
  spot(id, name, note, x, y, markup, { cls = '', tab = false, visit = '' } = {}) {
    const e = Svg.esc;
    return `<g class="map-spot ${cls}" data-house="${e(id)}" data-name="${e(name)}" data-note="${e(note)}" data-at="${x.toFixed(0)} ${y.toFixed(0)}"${visit ? ` data-visit="${e(visit)}"` : ''}`
      + ` role="button" tabindex="${tab ? 0 : -1}" aria-label="${e(name)}">${markup}</g>`;
  }

  /** Gab's house: bigger, his roof colour, a pin with a heart bobbing over it and its name under it. */
  #home(x, y, c) {
    const label = "GAB'S HOUSE", lw = 104;
    const pin = `<path d="M${x} ${y - 66} c-14 -16 -16 -22 -16 -30 a16 16 0 0 1 32 0 c0 8 -2 14 -16 30z" fill="${c.pin}" stroke="#111" stroke-width="2"/>`
      + this.text(x, y - 90, '♥', { size: 18, display: true, fill: '#fff', anchor: 'middle' });
    return this.spot('gab', "Gab's house", MapScene.NOTES.gab, x, y - 30,
      `<g transform="translate(${x} ${y})">${this.#house(c.walls[0], c.home, c.glass, { lit: true, scale: 1.45 })}</g>`
      + this.anim('bob', pin, { dur: 1.6 })
      + `<rect x="${x - lw / 2}" y="${y + 6}" width="${lw}" height="22" rx="11" fill="#fff6e8" stroke="#111" stroke-width="1.8"/>`
      + this.text(x, y + 23, label, { size: 15, display: true, fill: '#a3304b', anchor: 'middle', spacing: 1 }), { cls: 'map-home', tab: true });
  }

  /** Hannah's house: she loves singing. A pink house, a purple roof with a round window like a record,
      music notes rising from the chimney, a microphone on its stand in the yard, and its name under it. */
  #hers(x, y, c) {
    const s = 1.5, win = this.night ? '#ffd36e' : c.glass, ink = '#111';
    const house = `<g transform="translate(${x} ${y}) scale(${s})">`
      + '<ellipse cx="2" cy="1" rx="23" ry="4" fill="#00000026"/>'
      // the chimney, then the walls and the roof
      + `<rect x="8" y="-42" width="6" height="12" fill="${c.herRoof}" stroke="${ink}" stroke-width="1.2"/>`
      + `<rect x="-17" y="-23" width="34" height="23" fill="${c.her}" stroke="${ink}" stroke-width="1.4"/>`
      + `<path d="M-21 -22 L0 -41 L21 -22Z" fill="${c.herRoof}" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"/>`
      // a round window like a vinyl record in the gable
      + `<circle cx="0" cy="-29" r="5" fill="#222" stroke="${ink}" stroke-width="1"/><circle cx="0" cy="-29" r="3.2" fill="none" stroke="#555" stroke-width=".6"/>`
      + `<circle cx="0" cy="-29" r="1.6" fill="${c.note}"/>`
      // an arched door, two windows with a note on each
      + `<path d="M-4 0 v-8 a4 4 0 0 1 8 0 v8z" fill="${c.herRoof}" stroke="${ink}" stroke-width="1"/>`
      + [-11, 11].map(wx => `<rect x="${wx - 3.5}" y="-18" width="7" height="7" rx="1" fill="${win}" stroke="${ink}" stroke-width="1"/>`
        + `<text x="${wx}" y="-12.6" font-size="6" fill="${c.herRoof}" text-anchor="middle">♪</text>`).join('')
      // flower boxes under the windows
      + [-11, 11].map(wx => `<rect x="${wx - 4.5}" y="-11" width="9" height="2.5" fill="#8a6a55"/><circle cx="${wx - 2}" cy="-11.5" r="1.3" fill="${c.note}"/><circle cx="${wx + 2}" cy="-11.5" r="1.3" fill="#fff27a"/>`).join('')
      + '</g>';
    // the microphone on its stand, in the yard to her right
    const mx = x + 38;
    const mic = `<path d="M${mx} ${y} v-26" stroke="#333" stroke-width="2"/><path d="M${mx - 7} ${y} h14" stroke="#333" stroke-width="2.4" stroke-linecap="round"/>`
      + `<rect x="${mx - 3.5}" y="${y - 38}" width="7" height="12" rx="3.5" fill="#444" stroke="${ink}" stroke-width="1.2"/>`
      + `<path d="M${mx - 3.5} ${y - 33} h7" stroke="#999" stroke-width="1"/>`;
    // notes floating up from the chimney, one after another
    const notes = ['♪', '♫', '♪', '♬'].map((n, i) => this.anim('float',
      this.text(x + 17 + (i % 2 ? 9 : -2), y - 68, n, { size: 17, display: true, fill: c.note, anchor: 'middle' }), { dur: 3.2, delay: i * 0.8 })).join('');
    const label = "HANNAH'S HOUSE ♪", lw = 136;
    return this.spot('hannah', "Hannah's house", MapScene.NOTES.hannah, x + 8, y - 30, notes + house + mic
      + `<rect x="${x - lw / 2}" y="${y + 6}" width="${lw}" height="22" rx="11" fill="#fff6e8" stroke="${ink}" stroke-width="1.8"/>`
      + this.text(x, y + 23, label, { size: 15, display: true, fill: '#8e5bd0', anchor: 'middle', spacing: 1 }), { cls: 'map-hers', tab: true, visit: 'Visit her room ♪' });
  }

  /** The houses (and a few trees) along the top and bottom of a block. n: the next house number. */
  #block(b, c, rand, n) {
    const { x, y, w, h, row, col } = b, step = 46;
    const count = Math.floor((w - 16) / step), start = x + (w - (count - 1) * step) / 2;
    const home = row === MapScene.HOME[0] && col === MapScene.HOME[1];
    const hers = row === MapScene.HER[0] && col === MapScene.HER[1];
    const lines = [y + 46, y + h - 10];
    let out = '';
    lines.forEach((by, line) => {
      for (let i = 0; i < count; i++) {
        const hx = start + i * step;
        if (home && (i === 1 || i === 2)) continue;   // Gab's house and his yard
        if (hers && (line === 1 || i === 1)) continue;   // Hannah's house, its yard and the notes over it
        if (rand() < 0.14) { out += this.#tree(hx, by, c); continue; }
        const pick = a => a[Math.floor(rand() * a.length)];
        const house = this.#house(pick(c.walls), pick(c.roofs), c.glass, { lit: rand() < 0.6 });
        const d = (0.35 + (row * 2 + line) * 0.07 + i * 0.02).toFixed(2);
        out += `<g transform="translate(${hx.toFixed(1)} ${by})">${this.spot(String(n.i++), "A neighbour's house", MapScene.NOTES.house, hx, by - 18,
          `<g class="map-house" style="--d:${d}s">${house}</g>`)}</g>`;
      }
    });
    if (home) out += this.#home(start + step * 1.5, lines[1], c);
    if (hers) out += this.#hers(x + w / 2 - 12, lines[1], c);
    return out;
  }

  /** Street lamps along the main road, lit at night. */
  #lamps() {
    if (!this.night) return '';
    const [ry, rh] = MapScene.ROADS_Y[1];
    return [60, 160, 300, 400, 560, 660, 800].flatMap(x => [ry - 2, ry + rh + 2].map(y =>
      `<circle cx="${x}" cy="${y}" r="16" fill="#ffd36e" opacity=".18"/><circle cx="${x}" cy="${y}" r="3.5" fill="#fff2b0" stroke="#111" stroke-width="1"/>`)).join('');
  }

  #clouds(c) {
    // x: where it rests with motion off; drifting, it crosses the whole map
    const cloud = (x, y, s, t, d) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="map-cloud" style="--x:${(x / s).toFixed(0)}px;--t:${t}s;--d:${d}s">`
      + `<g fill="${c.cloud}" opacity="${this.night ? 0.35 : 0.75}"><ellipse cx="0" cy="0" rx="46" ry="18"/><ellipse cx="-22" cy="-10" rx="24" ry="16"/><ellipse cx="18" cy="-14" rx="26" ry="18"/></g>`
      + '</g></g>';
    return cloud(150, 70, 1.1, 60, -12) + cloud(780, 300, 0.9, 75, -50) + cloud(330, 470, 1.3, 90, -30);
  }

  draw() {
    const c = this.colors, rand = MapScene.rng(), n = { i: 1 };
    const blocks = this.blocks.map(b => b.row === MapScene.PARK[0] && b.col === MapScene.PARK[1] ? this.#park(b, c) : this.#block(b, c, rand, n));
    return [
      `<rect width="${this.w}" height="${this.h}" fill="${c.grass}"/>`,
      this.#roads(c),
      this.#lamps(),
      blocks.join(''),
      this.#clouds(c)
    ].join('');
  }
}
