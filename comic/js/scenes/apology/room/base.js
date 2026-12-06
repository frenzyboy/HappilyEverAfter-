/* Gab's room, the front page: four walls you turn between (Room, js/core/Room.js). Plan: room-renovation-plan.md.
   RoomWallScene is the base of every wall: the endless wall and floor, and the props more than one wall uses
   (the cat, posters, the live clock, the wall calendar). Each wall is one 1100×620 drawing.
   args: { mood, feeling, night, weather, books, label, pets, dates, today, thought } from Room. mood 1 grey (rainy night), 2 warming (dawn), 3 full colour.
   Things you can click are buttons: <g data-act="…" role="button" tabindex="0">; Room handles them all. */
class RoomWallScene extends ApologyScene {
  static size = [1100, 620];
  static split = false;
  static label = 'Wall';        // its name on the compass
  static focus = [0, 1100];     // the part kept on tall screens (phones): x from, x to
  static alt = '';

  get mood() { return this.args.mood || 1; }
  /** Gab's own mood (his face, his thought, his screen), set apart from the room's in Settings: 1 sad, 2 hopeful, 3 happy. */
  get feeling() { return this.args.feeling || this.mood; }
  get today() { return this.args.today || new Date(); }
  /** Night in Quezon City (its sun, or its clock 6 pm – 6 am): the window shows the night version of the view. */
  get night() { return !!this.args.night; }
  /** The real weather in Quezon City (clear | cloudy | rain | storm), or null when it couldn't be fetched. */
  get weather() { return this.args.weather || null; }

  /** One of room.photos ({ src, caption }) by key, or null. */
  photoOf(key) { const p = (this.args.photos || {})[key]; return p?.src ? p : null; }

  /** A real picture from room.photos[key] in the box x, y, w, h (cropped to fill it); '' if there is none.
      Draw a fallback under it: it shows if the file isn't in this copy. */
  realPhoto(key, x, y, w, h) {
    const p = this.photoOf(key);
    if (!p) return '';
    const clip = this.uid(`photo-${key}`);
    return `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`
      + `<image href="${Svg.esc(encodeURI(p.src))}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clip})"/>`;
  }

  /** The art of a photo, clickable when room.photos[key] has a picture (Room opens it in PhotoView). */
  photoButton(key, art) {
    return this.photoOf(key) ? this.button('photo', 'Look at the photo', art, { cls: 'svg-frame', data: { photo: key } }) : art;
  }

  /** A clickable thing: Room acts on data-act (and the extra data-* given). */
  button(act, label, markup, { cls = '', data = {} } = {}) {
    const extra = Object.entries(data).map(([k, v]) => ` data-${k}="${Svg.esc(v)}"`).join('');
    return `<g class="room-btn ${cls}" data-act="${act}"${extra} role="button" tabindex="0" aria-label="${Svg.esc(label)}">${markup}</g>`;
  }

  /** Wall, skirting and floor. They run far past the drawing's edges, so the wall fills any screen
      (Room clips each wall at its corners). wall2: a second wall colour for the lower half. */
  shell({ floorY = 472 } = {}) {
    return [
      `<rect x="-3000" y="-3000" width="7100" height="${3000 + floorY}" class="wall"/>`,
      `<rect x="-3000" y="${floorY - 6}" width="7100" height="8" fill="#00000055"/>`,
      `<rect x="-3000" y="${floorY}" width="7100" height="3000" class="floor"/>`,
      `<path d="M-3000 ${floorY + 48} H4100 M-3000 ${floorY + 100} H4100" stroke="#00000018" stroke-width="2"/>`
    ].join('');
  }

  /* ---------- Small mess ---------- */

  /** A crumpled ball of paper (an old printed draft). */
  paperBall(x, y, r = 11) {
    return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#eceae4" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${-r * 0.5} ${-r * 0.3} l${r * 0.45} ${r * 0.3} l${-r * 0.2} ${r * 0.5} M${r * 0.3} ${-r * 0.6} l${r * 0.2} ${r * 0.6} l${r * 0.4} ${r * 0.1}" fill="none" stroke="#999" stroke-width="1"/></g>`;
  }

  /** An energy-drink can standing at (x, y = its bottom); down: lying on its side. */
  can(x, y, { down = false, color = '#4fa36a' } = {}) {
    const c = '<rect x="-7" y="-26" width="14" height="26" rx="3" fill="' + color + '" stroke="#111" stroke-width="1.4"/>'
      + '<rect x="-7" y="-22" width="14" height="4" fill="#111" opacity=".5"/><path d="M-3 -14 l4 -4 l-1 4 l4 -1" stroke="#fff" stroke-width="1.4" fill="none"/>';
    return `<g transform="translate(${x} ${y})${down ? ' rotate(90 0 -7)' : ''}">${c}</g>`;
  }

  /* ---------- The cat ---------- */

  /** Cat coats: fur, stripes, white patches, eyes. A cat keeps its own colours in every mood. */
  static COATS = {
    grey: { fur: '#9aa0a8', dark: '#6f757e', white: '#f4f1ec', eyes: '#3b4a2a' },
    orange: { fur: '#e8913a', dark: '#b8621c', white: '#fbe9d0', eyes: '#7a5a10' }
  };

  /** Pet number i of args.pets ({ name, coat }) at (x, y), if there is one. */
  pet(i, x, y, opts = {}) {
    const p = (this.args.pets || [])[i];
    return p ? this.cat(x, y, { ...opts, name: p.name, coat: p.coat }) : '';
  }

  /** A cat at (x, y) = the middle of where it sits; pose: sleep | sit | loaf; coat: a COATS key. A button: clicking it
      wakes it ("mrrp ♥"). */
  cat(x, y, { pose = 'sit', scale = 1, name = 'the cat', coat = 'grey' } = {}) {
    const { fur, dark, white, eyes } = RoomWallScene.COATS[coat] || RoomWallScene.COATS.grey, line = 'stroke="#111" stroke-width="1.8" stroke-linejoin="round"';
    const ear = (ex, ey, flip = 1) => `<path d="M${ex - 9 * flip} ${ey + 4} L${ex - 4 * flip} ${ey - 14} L${ex + 6 * flip} ${ey}Z" fill="${fur}" ${line}/>`
      + `<path d="M${ex - 6 * flip} ${ey + 1} L${ex - 4 * flip} ${ey - 8} L${ex + 2 * flip} ${ey}Z" fill="#e8a6b2"/>`;
    const whiskers = (wx, wy) => `<path d="M${wx - 6} ${wy} h-16 M${wx - 6} ${wy + 4} l-15 4 M${wx + 6} ${wy} h16 M${wx + 6} ${wy + 4} l15 4" stroke="#333" stroke-width="1"/>`;
    const eyesShut = (ex, ey) => `<path d="M${ex - 10} ${ey} q4 4 8 0 M${ex + 2} ${ey} q4 4 8 0" fill="none" stroke="#222" stroke-width="1.8" stroke-linecap="round"/>`;
    const eyesOpen = (ex, ey) => this.anim('blink', `<ellipse cx="${ex - 6}" cy="${ey}" rx="3" ry="4" fill="${eyes}"/><ellipse cx="${ex + 6}" cy="${ey}" rx="3" ry="4" fill="${eyes}"/>`, { dur: 5 });
    const nose = (nx, ny) => `<path d="M${nx - 3} ${ny} h6 l-3 3z" fill="#e0566f"/>`;
    let body;
    if (pose === 'sleep') {
      body = [
        this.anim('breathe', `<ellipse cx="0" cy="-20" rx="44" ry="22" fill="${fur}" ${line}/><path d="M-20 -6 q20 8 46 -4" fill="none" stroke="${white}" stroke-width="7" stroke-linecap="round"/>`
          + `<path d="M-6 -38 q6 -4 12 0 M8 -40 q6 -4 12 0" stroke="${dark}" stroke-width="3" fill="none"/>`, { dur: 3.6 }),
        this.anim('tail', `<path d="M40 -10 Q56 6 18 6 Q-12 8 -30 0" fill="none" stroke="${fur}" stroke-width="10" stroke-linecap="round"/>`
          + `<path d="M40 -10 Q56 6 18 6 Q-12 8 -30 0" fill="none" stroke="#111" stroke-width="1.6" stroke-dasharray="2 200" />`, { dur: 4 }),
        `<circle cx="-32" cy="-22" r="17" fill="${fur}" ${line}/>`, ear(-40, -34), ear(-22, -36, -1),
        `<ellipse cx="-34" cy="-14" rx="9" ry="6" fill="${white}"/>`, eyesShut(-32, -24), nose(-34, -17),
        this.anim('float', this.text(-6, -48, 'z', { size: 16, display: true, fill: '#c9cdd6' }), { dur: 3 }),
        this.anim('float', this.text(6, -58, 'z', { size: 12, display: true, fill: '#c9cdd6' }), { dur: 3, delay: 1.4 })
      ].join('');
    } else if (pose === 'loaf') {
      body = [
        this.anim('tail', `<path d="M30 -6 Q52 -10 50 -30" fill="none" stroke="${fur}" stroke-width="9" stroke-linecap="round"/>`, { dur: 2.6 }),
        this.anim('breathe', `<ellipse cx="4" cy="-18" rx="36" ry="19" fill="${fur}" ${line}/><path d="M-12 -2 q14 4 30 0" stroke="${white}" stroke-width="6" stroke-linecap="round" fill="none"/>`, { dur: 3.2 }),
        `<circle cx="-24" cy="-32" r="17" fill="${fur}" ${line}/>`, ear(-32, -44), ear(-14, -46, -1),
        `<ellipse cx="-24" cy="-24" rx="9" ry="6" fill="${white}"/>`,
        `<path d="M-35 -34 q4 -4 8 0 M-21 -34 q4 -4 8 0" fill="none" stroke="#222" stroke-width="1.8" stroke-linecap="round"/>`,
        nose(-24, -28), whiskers(-24, -25)
      ].join('');
    } else {   // sit, facing us
      body = [
        this.anim('tail', `<path d="M18 -4 Q48 -2 46 -26" fill="none" stroke="${fur}" stroke-width="9" stroke-linecap="round"/>`, { dur: 2.2 }),
        this.anim('breathe', `<path d="M-24 0 Q-30 -40 -12 -54 H12 Q30 -40 24 0Z" fill="${fur}" ${line}/>`
          + `<path d="M-10 -2 Q-12 -30 0 -44 Q12 -30 10 -2Z" fill="${white}"/>`
          + `<ellipse cx="-11" cy="-2" rx="9" ry="5" fill="${white}" ${line}/><ellipse cx="11" cy="-2" rx="9" ry="5" fill="${white}" ${line}/>`, { dur: 3.4 }),
        `<circle cx="0" cy="-66" r="19" fill="${fur}" ${line}/>`, ear(-10, -80), ear(10, -80, -1),
        `<path d="M-8 -80 l3 6 M0 -82 v7 M8 -80 l-3 6" stroke="${dark}" stroke-width="2.4"/>`,
        `<ellipse cx="0" cy="-57" rx="10" ry="6" fill="${white}"/>`, eyesOpen(0, -68), nose(0, -60), whiskers(0, -57)
      ].join('');
    }
    // what it says when woken (shown by CSS while Room marks it .awake)
    const say = `<g class="cat-say">${this.say(-6, pose === 'sit' ? -150 : -110, 92, 'mrrp ♥', { size: 15, tail: pose === 'sit' ? [6, -90] : [-20, -54] })}</g>`;
    return `<g transform="translate(${x} ${y}) scale(${scale})">`
      + this.button('cat', `Pet ${name}`, `<rect x="-60" y="-100" width="120" height="104" fill="transparent"/><g class="cat-body">${body}</g>${say}`, { cls: 'svg-cat' })
      + '</g>';
  }

  /* ---------- Posters ---------- */

  /** A game poster taped to the wall, drawn in the comic's own style (fan-made, not a copy of the official art).
      kind: 'dota' | 'hunter'. Greyed out by CSS in mood 1. */
  poster(x, y, kind, { w = 150, h = 210, rotate = 0 } = {}) {
    const cx = w / 2, tape = (tx, r) => `<rect x="${tx - 16}" y="-8" width="32" height="14" fill="#fff6e8" opacity=".75" transform="rotate(${r} ${tx} 0)"/>`;
    let art;
    if (kind === 'dota') {
      const g = this.uid('dota');
      art = `<defs><radialGradient id="${g}" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#7a1414"/><stop offset="1" stop-color="#160707"/></radialGradient></defs>`
        + `<rect width="${w}" height="${h}" fill="url(#${g})"/>`
        // an emblem in the spirit of the game's: a rounded red shield cut by a diagonal river, a notch at two corners
        + `<g transform="translate(${cx} ${h * 0.4})">`
        + '<path d="M-38 -42 H30 L42 -30 V38 L34 44 H-32 L-42 34 V-34Z" fill="#c22a20" stroke="#ff9a6a" stroke-width="2.5"/>'
        + '<path d="M-42 20 L18 -44 H38 L-30 44 H-42Z" fill="#160707"/>'
        + '<path d="M-24 -26 h12 v8 h-12z M14 18 h12 v8 h-12z" fill="#160707"/></g>'
        + this.text(cx, h * 0.78, 'DOTA 2', { size: 34, display: true, fill: '#f3e3d0', anchor: 'middle', spacing: 2 })
        + this.text(cx, h * 0.9, 'DEFEND THE ANCIENT', { size: 9, weight: 700, fill: '#d98a6a', anchor: 'middle', spacing: 1.5 });
    } else {
      const g = this.uid('mh');
      art = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b35a"/><stop offset=".6" stop-color="#c8502e"/><stop offset="1" stop-color="#3a1a14"/></linearGradient></defs>`
        + `<rect width="${w}" height="${h}" fill="url(#${g})"/>`
        + `<circle cx="${cx + 26}" cy="${h * 0.26}" r="24" fill="#fff0c8" opacity=".85"/>`
        // a wyvern roaring on a cliff, a hunter facing it with a great sword
        + `<g transform="translate(${cx} ${h * 0.6})" fill="#1c0f0c">`
        + '<path d="M-70 40 L-30 4 L10 22 L70 -6 V40Z"/>'
        + '<path d="M-6 6 Q-4 -22 18 -34 L30 -56 L34 -36 Q52 -40 62 -30 L46 -24 Q40 -6 26 2 L34 18 L20 10 L8 20Z"/>'
        + '<path d="M18 -30 Q-20 -70 -56 -46 Q-30 -46 -16 -30 Q-40 -40 -60 -24 Q-30 -24 4 -14Z"/>'
        + '<path d="M-44 10 l4 -18 l5 0 l2 18z M-38 -10 l-10 -24 l3 -1 l10 24z"/></g>'
        + this.text(cx, h * 0.84, 'MONSTER', { size: 26, display: true, fill: '#ffe2a8', anchor: 'middle', spacing: 2 })
        + this.text(cx, h * 0.95, 'HUNTER', { size: 20, display: true, fill: '#ffe2a8', anchor: 'middle', spacing: 6 });
    }
    return `<g class="poster" transform="translate(${x} ${y}) rotate(${rotate} ${cx} ${h / 2})">`
      + `<rect x="4" y="6" width="${w}" height="${h}" fill="#00000040"/>`
      + `<g>${art}</g><rect width="${w}" height="${h}" fill="none" stroke="#111" stroke-width="2"/>`
      + `<path d="M${w} ${h - 22} L${w - 22} ${h} L${w} ${h}Z" fill="#00000030"/>`
      + tape(14, -20) + tape(w - 14, 22) + '</g>';
  }

  /* ---------- Clock and calendar: both on the real date ---------- */

  /** A wall clock showing the time now; Room turns the hands every second (g.clock-hand[data-hand]). */
  liveClock(cx, cy, r) {
    const t = this.today;
    const deg = { h: (t.getHours() % 12 + t.getMinutes() / 60) * 30, m: (t.getMinutes() + t.getSeconds() / 60) * 6, s: t.getSeconds() * 6 };
    const hand = (k, len, wdt, color) => `<g class="clock-hand" data-hand="${k}" data-cx="${cx}" data-cy="${cy}" transform="rotate(${deg[k].toFixed(1)} ${cx} ${cy})">`
      + `<line x1="${cx}" y1="${cy + len * 0.18}" x2="${cx}" y2="${cy - len}" stroke="${color}" stroke-width="${wdt}" stroke-linecap="round"/></g>`;
    const ticks = Array.from({ length: 12 }, (_, i) => {
      const a = i * Math.PI / 6, r1 = r * (i % 3 ? 0.84 : 0.76);
      return `<line x1="${(cx + r1 * Math.sin(a)).toFixed(1)}" y1="${(cy - r1 * Math.cos(a)).toFixed(1)}" x2="${(cx + r * 0.9 * Math.sin(a)).toFixed(1)}" y2="${(cy - r * 0.9 * Math.cos(a)).toFixed(1)}" stroke="#444" stroke-width="${i % 3 ? 1.5 : 3}"/>`;
    }).join('');
    return `<g class="live-clock" role="img" aria-label="A wall clock">`
      + `<circle cx="${cx + 3}" cy="${cy + 4}" r="${r}" fill="#00000040"/>`
      + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eceae4" stroke="#222" stroke-width="${r * 0.12}"/>` + ticks
      + hand('h', r * 0.5, r * 0.12, '#222') + hand('m', r * 0.75, r * 0.08, '#222') + hand('s', r * 0.82, r * 0.035, '#e0566f')
      + `<circle cx="${cx}" cy="${cy}" r="${r * 0.08}" fill="#222"/></g>`;
  }

  /** The wall calendar, on this month: a little month grid with today in yellow and the special dates
      (args.dates: [{ month, day }]) circled in red. A button: Room zooms it into CalendarView. */
  wallCalendar(x, y, { w = 96 } = {}) {
    const t = this.today, year = t.getFullYear(), month = t.getMonth();
    const first = new Date(year, month, 1).getDay(), days = new Date(year, month + 1, 0).getDate();
    const h = w * 1.18, cell = (w - 12) / 7, top = y + h * 0.36;
    const name = t.toLocaleString('en', { month: 'long' }).toUpperCase();
    const marks = (this.args.dates || []).filter(d => d.month === month + 1).map(d => d.day);
    let grid = '';
    for (let d = 1; d <= days; d++) {
      const i = first + d - 1, cx = x + 6 + cell * (i % 7) + cell / 2, cy = top + cell * Math.floor(i / 7) + cell * 0.7;
      if (d === t.getDate()) grid += `<rect x="${cx - cell / 2}" y="${cy - cell * 0.75}" width="${cell}" height="${cell}" fill="#fff27a"/>`;
      grid += `<text x="${cx}" y="${cy}" font-size="${cell * 0.62}" text-anchor="middle" fill="#333" font-weight="700">${d}</text>`;
      if (marks.includes(d)) grid += `<circle cx="${cx}" cy="${cy - cell * 0.22}" r="${cell * 0.62}" fill="none" stroke="#e0566f" stroke-width="2"/>`;
    }
    const body = `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="#00000040"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#f4f1ec" stroke="#222" stroke-width="1.6"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="${h * 0.24}" rx="3" fill="#e0566f"/>`
      + `<circle cx="${x + w * 0.3}" cy="${y}" r="3.5" fill="#333"/><circle cx="${x + w * 0.7}" cy="${y}" r="3.5" fill="#333"/>`
      + this.text(x + w / 2, y + h * 0.17, name, { size: w * 0.13, display: true, fill: '#fff', anchor: 'middle', spacing: 1 }) + grid;
    return this.button('calendar', 'Look at the calendar', body, { cls: 'svg-calendar' });
  }
}
