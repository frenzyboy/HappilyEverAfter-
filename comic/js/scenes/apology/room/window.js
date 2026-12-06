/* The window wall (right of the desk): the bed under a big window. The view out of the window is the room's
   mood, by day or by night (the real clock, 6 pm – 6 am): 1 rain (a grey day / a rainy night), 2 after the
   rain (dawn / a clear night with a full moon), 3 full colour (a sunny day / stars, with fairy lights on the rod).
   With live weather (Room: Quezon City now, args.weather clear | cloudy | rain | storm) the view shows that instead,
   by day or by night (the sun in Quezon City). A Monster Hunter poster over the
   nightstand. The window is a button (data-act="window"): Room toggles .open, its two panes swing out on their
   hinges and the curtains blow in the breeze. Molly sleeps on the bed (mood 1) or sits on the windowsill watching out (mood 2); Max sits on the bed in mood 3. */
class WindowWallScene extends RoomWallScene {
  static label = 'Window';
  static focus = [280, 1030];
  static alt = 'The bed under a big window, a game poster over the nightstand. The view outside changes with the mood.';

  /** The view inside the glass (x, y, w, h): the mood's, in its day or night version (by the real clock). */
  #view(x, y, w, h) {
    const m = this.mood, night = this.night;
    const sky = (stops) => {
      const id = this.uid('sky');
      return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`
        + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`;
    };
    const town = (fill, lit) => {
      const blocks = [[0, 70, 60], [64, 110, 50], [118, 54, 70], [192, 130, 44], [240, 84, 64], [308, 120, 72]];
      return blocks.map(([bx, bh, bw]) => `<rect x="${x + bx}" y="${y + h - bh}" width="${bw}" height="${bh}" fill="${fill}"/>`
        + (lit ? [0, 1, 2].map(i => `<rect x="${x + bx + 10 + i * 14}" y="${y + h - bh + 16 + (i % 2) * 22}" width="7" height="9" fill="${lit}"/>`).join('') : '')).join('');
    };
    const moon = (r = 22, crescent = true, bg = '#1d2340') => `<circle cx="${x + w - 70}" cy="${y + 52}" r="${r}" fill="#f4f1ec"/>`
      + (crescent ? `<circle cx="${x + w - 60}" cy="${y + 44}" r="${r - 2}" fill="${bg}"/>` : `<circle cx="${x + w - 78}" cy="${y + 46}" r="4" fill="#ddd8cc"/><circle cx="${x + w - 64}" cy="${y + 60}" r="3" fill="#ddd8cc"/>`);
    const starField = (n, op) => this.stars(Array.from({ length: n }, (_, i) => [x + 20 + (i * 67) % (w - 40), y + 14 + (i * 41) % (h * 0.5), 1 + (i % 3) * 0.5]), op);
    const rain = (color) => Array.from({ length: 14 }, (_, i) => this.anim('rain', `<line x1="${x + 14 + i * 27}" y1="${y + 20 + (i % 4) * 46}" x2="${x + 8 + i * 27}" y2="${y + 44 + (i % 4) * 46}" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`, { delay: i * 0.13, dur: 0.9 })).join('');
    const drops = (c) => [[x + 40, y + 120], [x + 260, y + 90], [x + 330, y + 150], [x + 120, y + 40]].map(([dx, dy]) => `<ellipse cx="${dx}" cy="${dy}" rx="3" ry="5" fill="${c}"/>`).join('');
    const cloud = (cx, cy, s, fill, i) => this.anim('bob', `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse rx="40" ry="14" fill="${fill}"/><circle cx="-14" cy="-10" r="14" fill="${fill}"/><circle cx="10" cy="-14" r="18" fill="${fill}"/></g>`, { delay: i, dur: 5 });
    const hill = (fill) => `<path d="M${x} ${y + h - 20} Q${x + w / 2} ${y + h - 46} ${x + w} ${y + h - 20} V${y + h} H${x}Z" fill="${fill}"/>`;

    const wx = this.args.weather;
    if (wx) return this.#weatherView(wx, night, { sky, town, moon, starField, rain, drops, cloud, hill, x, y, width: w, h });
    if (m === 1 && night) return sky([[0, '#1d2340'], [1, '#262c4c']]) + starField(3, 0.6) + moon() + town('#11152a', '#e6c66a') + rain('#8e9ac0');
    if (m === 1) return sky([[0, '#8a92a3'], [1, '#bfc4cd']]) + cloud(x + 90, y + 40, 1.3, '#6b7282', 0) + cloud(x + 290, y + 60, 1.1, '#767d8c', 1)
      + town('#5d6473', '#7d8494') + rain('#e8ecf3');
    if (m === 2 && night) return sky([[0, '#1f2a55'], [1, '#3b4a7a']]) + starField(9, 0.85) + moon(24, false) + town('#1d2440', '#ffd9a0') + drops('#ffffff50');
    if (m === 2) return sky([[0, '#7f8fc4'], [0.55, '#f6a98a'], [1, '#ffd9a0']])
      + this.anim('glow', `<circle cx="${x + w * 0.62}" cy="${y + h - 50}" r="38" fill="#fff0c0"/>`, { dur: 4 })
      + town('#5d4a6e', '#ffd9a0')
      + [[x + 80, y + 50], [x + 112, y + 66], [x + 140, y + 44]].map(([bx, by], i) => this.anim('bob', `<path d="M${bx - 8} ${by} q4 -6 8 0 q4 -6 8 0" stroke="#3a2a40" stroke-width="2" fill="none"/>`, { delay: i * 0.4 })).join('')
      + drops('#ffffff70');
    if (night) return sky([[0, '#14183a'], [1, '#2b2f6a']]) + starField(16, 1) + moon(28, false) + town('#1a1d3a', '#ffcf6a') + hill('#1f3326');
    return sky([[0, '#5fb6f0'], [1, '#bfe6ff']])
      + this.anim('spin', `<g>${Array.from({ length: 8 }, (_, i) => `<line x1="${x + 80}" y1="${y + 56}" x2="${x + 80 + 44 * Math.cos(i * Math.PI / 4)}" y2="${y + 56 + 44 * Math.sin(i * Math.PI / 4)}" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`, { dur: 24 })
      + `<circle cx="${x + 80}" cy="${y + 56}" r="26" fill="#ffd34e"/>`
      + cloud(x + 220, y + 50, 1, '#fff', 0) + cloud(x + 320, y + 96, 0.8, '#fff', 1)
      + town('#7fb37a', '#ffffffa0') + hill('#5f9a52');
  }

  /** The real weather out of the window (kind: clear | cloudy | rain | storm), by day or night; d: #view's drawing helpers. */
  #weatherView(kind, night, d) {
    const { sky, town, moon, starField, rain, drops, cloud, hill, x, y, width: w, h } = d;
    const sun = () => this.anim('spin', `<g>${Array.from({ length: 8 }, (_, i) => `<line x1="${x + 80}" y1="${y + 56}" x2="${x + 80 + 44 * Math.cos(i * Math.PI / 4)}" y2="${y + 56 + 44 * Math.sin(i * Math.PI / 4)}" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`, { dur: 24 })
      + `<circle cx="${x + 80}" cy="${y + 56}" r="26" fill="#ffd34e"/>`;
    // a lightning bolt and the flash it lights the sky with (storm)
    const bolt = () => this.anim('lightning', `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" opacity=".5"/>`
      + `<path d="M${x + w * 0.58} ${y} L${x + w * 0.52} ${y + 70} L${x + w * 0.57} ${y + 70} L${x + w * 0.48} ${y + 160} L${x + w * 0.62} ${y + 58} L${x + w * 0.56} ${y + 58} L${x + w * 0.62} ${y}Z" fill="#fff7c2" stroke="#ffe27a" stroke-width="2"/>`, { dur: 5 });

    if (kind === 'clear' && night) return sky([[0, '#14183a'], [1, '#2b2f6a']]) + starField(16, 1) + moon(28, false) + town('#1a1d3a', '#ffcf6a') + hill('#1f3326');
    if (kind === 'clear') return sky([[0, '#5fb6f0'], [1, '#bfe6ff']]) + sun()
      + cloud(x + 220, y + 50, 1, '#fff', 0) + cloud(x + 320, y + 96, 0.8, '#fff', 1) + town('#7fb37a', '#ffffffa0') + hill('#5f9a52');
    if (kind === 'cloudy' && night) return sky([[0, '#1c2238'], [1, '#2a3150']]) + starField(4, 0.5) + moon(22, false, '#1c2238')
      + cloud(x + w - 90, y + 64, 1.2, '#3a4260', 0) + cloud(x + 120, y + 46, 1.3, '#353c58', 1) + town('#151a2e', '#ffd28a');
    if (kind === 'cloudy') return sky([[0, '#98abc0'], [1, '#d7dee6']])
      + cloud(x + 90, y + 44, 1.3, '#f1f3f6', 0) + cloud(x + 250, y + 70, 1.2, '#dfe4ea', 1) + cloud(x + 340, y + 36, 0.9, '#eceff3', 2)
      + town('#6f7d8a', '#9aa6b2') + hill('#6c8a68');
    const dark = kind === 'storm';
    if (night) return sky(dark ? [[0, '#10131f'], [1, '#1b2034']] : [[0, '#1d2340'], [1, '#262c4c']])
      + cloud(x + 90, y + 40, 1.4, dark ? '#262b40' : '#2e3554', 0) + cloud(x + 290, y + 56, 1.2, dark ? '#20253a' : '#2a3150', 1)
      + (dark ? bolt() : '') + town('#11152a', '#e6c66a') + rain('#8e9ac0') + drops('#ffffff30');
    return sky(dark ? [[0, '#5d6474'], [1, '#8d94a1']] : [[0, '#8a92a3'], [1, '#bfc4cd']])
      + cloud(x + 90, y + 40, 1.3, dark ? '#4d5363' : '#6b7282', 0) + cloud(x + 290, y + 60, 1.1, dark ? '#555b6b' : '#767d8c', 1)
      + (dark ? bolt() : '') + town('#5d6473', '#7d8494') + rain('#e8ecf3') + drops('#ffffff50');
  }

  /** One of the window's two panes (x, y, w, h): a frame with a cross bar and a glint on the glass. It swings out
      on its outer hinge (CSS on .pane, while the window is .open); side: 'left' | 'right'. */
  #pane(x, y, w, h, side) {
    return `<g class="pane ${side}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dff0ff" fill-opacity=".1"/>`
      + `<path d="M${x + 22} ${y + 34} l34 -20 M${x + 22} ${y + 60} l56 -34 M${x + w - 70} ${y + h - 24} l40 -24" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>`
      + `<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="none" stroke="#e9e4dc" stroke-width="8"/>`
      + `<path d="M${x} ${y + h / 2} H${x + w}" stroke="#e9e4dc" stroke-width="8"/>`
      + `<circle cx="${side === 'left' ? x + w - 14 : x + 14}" cy="${y + h / 2}" r="5" fill="#b8b0a4" stroke="#111" stroke-width="1.2"/></g>`;
  }

  /** Fairy lights along the curtain rod, twinkling (full colour, at night). */
  #fairyLights(x0, x1, y) {
    const colors = ['#ffd34e', '#ff6f8f', '#7cd3ff', '#9cff9a'];
    let wire = `M${x0} ${y}`, bulbs = '';
    for (let i = 0, n = 16; i <= n; i++) {
      const bx = x0 + (x1 - x0) * i / n, by = y + 14 * Math.sin(Math.PI * ((i % 4) / 4));
      wire += ` L${bx.toFixed(1)} ${by.toFixed(1)}`;
      bulbs += this.anim('twinkle', `<circle cx="${bx.toFixed(1)}" cy="${(by + 5).toFixed(1)}" r="4.5" fill="${colors[i % 4]}"/>`, { delay: (i % 5) * 0.3, dur: 1.6 });
    }
    return `<path d="${wire}" stroke="#333" stroke-width="1.4" fill="none"/>${bulbs}`;
  }

  draw() {
    const m = this.mood;
    const x = 360, y = 60, w = 380, h = 250, clip = this.uid('glass');
    // a curtain hanging from the rod at its outer edge ex; side -1 left, 1 right; open: gathered back
    const curtain = (ex, side, open) => {
      const cw = open ? 54 : 116, s = -side, top = y - 24, bottom = y + h + 30;
      return `<path d="M${ex} ${top} H${ex + s * cw} Q${ex + s * cw * 0.5} ${y + h * 0.55} ${ex + s * cw * 0.72} ${bottom} H${ex}Z" fill="${m === 3 ? '#e0566f' : '#8a6a8a'}" stroke="#111" stroke-width="1.8" opacity=".95"/>`
        + `<path d="M${ex + s * cw * 0.3} ${top + 6} V${bottom - 10} M${ex + s * cw * 0.55} ${top + 6} Q${ex + s * cw * 0.4} ${y + h * 0.5} ${ex + s * cw * 0.55} ${bottom - 10}" stroke="#00000025" stroke-width="3" fill="none"/>`;
    };
    return [
      this.shell(),
      // the window and its view
      `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`,
      this.button('window', 'Open the window', [
        `<g class="window-view" clip-path="url(#${clip})">${this.#view(x, y, w, h)}</g>`,
        this.#pane(x, y, w / 2, h, 'left'), this.#pane(x + w / 2, y, w / 2, h, 'right'),
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#e9e4dc" stroke-width="12"/>`,
        `<rect x="${x - 16}" y="${y + h + 2}" width="${w + 32}" height="14" rx="3" fill="#d8d2c8" stroke="#111" stroke-width="1.6"/>`,
        `<rect x="${x - 40}" y="${y - 30}" width="${w + 80}" height="8" rx="4" fill="#6b4f3e"/>`,
        `<g class="curtain left">${curtain(x - 40, -1, m > 1)}</g>`, `<g class="curtain right">${curtain(x + w + 40, 1, m > 1)}</g>`
      ].join(''), { cls: 'svg-window' }),
      // the bed under it, unmade at night, made by day
      '<rect x="300" y="380" width="520" height="116" rx="12" fill="#4a4f66" stroke="#111" stroke-width="2"/>',
      '<rect x="286" y="320" width="26" height="196" rx="6" fill="#6b4f3e" stroke="#111" stroke-width="2"/>',
      '<rect x="808" y="372" width="22" height="144" rx="6" fill="#6b4f3e" stroke="#111" stroke-width="2"/>',
      '<ellipse cx="370" cy="372" rx="52" ry="22" fill="#d9dbe0" stroke="#111" stroke-width="1.6"/>',
      m === 1 ? '<path d="M340 404 Q470 366 640 396 Q770 410 812 424 V478 H316 Q300 436 340 404Z" fill="#8e99a8" stroke="#111" stroke-width="1.6"/><path d="M380 428 q80 -20 160 -4 M420 452 q100 -14 220 0" stroke="#00000030" stroke-width="3" fill="none"/>'
        : `<path d="M420 398 H812 V478 H420Z" style="fill:${m === 3 ? '#ffc4d0' : '#8e99a8'}" stroke="#111" stroke-width="1.6"/><path d="M420 398 h392 v14 H420Z" fill="#fff" opacity=".6"/>`,
      // the nightstand: a lamp and the quiet phone, the poster above
      this.poster(870, 70, 'hunter', { w: 160, h: 224, rotate: 3 }),
      '<rect x="860" y="400" width="110" height="74" rx="4" fill="#8a6a55" stroke="#111" stroke-width="2"/><path d="M866 436 h98" stroke="#6b4f3e" stroke-width="2"/><circle cx="915" cy="420" r="3" fill="#3a2a24"/><circle cx="915" cy="456" r="3" fill="#3a2a24"/>',
      '<rect x="934" y="392" width="28" height="8" rx="2" fill="#16181d"/>',
      '<path d="M884 400 v-40 M870 360 h28 l-6 -26 h-16z" stroke="#333" stroke-width="3" fill="#f4e4c1"/>',
      m === 1 || this.night ? this.softGlow(884, 350, 70, 'nightlamp', { opacity: 0.45 }) : '',
      m === 3 && this.night ? this.#fairyLights(x - 40, x + w + 40, y - 22) : '',
      // the cat: asleep on the bed at night, watching out of the window at dawn
      m === 1 ? this.pet(0, 600, 402, { pose: 'sleep' }) : '',
      m === 2 ? this.pet(0, 470, y + h + 4, { pose: 'sit', scale: 0.95 }) : '',
      m === 3 ? this.pet(1, 640, 404, { pose: 'sit' }) : '',
      // slippers
      '<ellipse cx="560" cy="560" rx="26" ry="10" fill="#e0566f" stroke="#111" stroke-width="1.4"/><ellipse cx="610" cy="566" rx="26" ry="10" fill="#e0566f" stroke="#111" stroke-width="1.4"/>'
    ].join('');
  }
}
