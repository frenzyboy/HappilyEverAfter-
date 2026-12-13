/* Hannah's room, the right wall: the window (the weather in Quezon City now, or the mood's, by day or night;
   curtains moving a little), her bed with pastel covers and a plushie bunny, a nightstand with a lamp, and a rug.
   Hannah is here (hasHer) when args.status is 'sick' (HannahRoom.status, set in Gab's computer's Settings): she sits up in bed against her pillows,
   eyes shut, a cold towel on her forehead and a thermometer in her mouth, the blanket pulled up, an "achoo!" now
   and then; medicine, water, tissues and a "Get well soon ♥" card on the nightstand, used tissues on the floor.
   When she's well the bed is made, with the bunny, her phone and an alarm clock (she's at her vanity, Closet wall). */
class HannahWindowWall extends HannahWallScene {
  static label = 'Window';
  static hasHer(status) { return status === 'sick'; }
  /** A note for the wall's name pill, by her status. */
  static note(status) { return status === 'sick' ? 'Hannah is sick in bed. Get well soon ♥' : ''; }
  static focus = [40, 590];    // phones: Hannah in bed and the nightstand beside her
  static alt = "Hannah's bed under a window, with a plushie bunny, and a nightstand beside it.";

  get sick() { return this.args.status === 'sick'; }

  #window(x, y, w, h, c) {
    const kind = this.weather || { 1: 'rain', 2: 'cloudy', 3: 'clear' }[this.mood], night = this.night, clip = this.uid('hwin');
    const sky = night ? { clear: '#1b2148', cloudy: '#22283e', rain: '#1a1f30', storm: '#14182a' }[kind]
      : { clear: '#9fd4ff', cloudy: '#c3ccd6', rain: '#8a96a8', storm: '#6f7888' }[kind];
    let view = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/>`;
    if (night && kind !== 'storm') view += [[30, 30], [80, 60], [150, 24], [120, 90], [60, 110], [190, 50]].map(([sx, sy]) => `<circle cx="${x + sx}" cy="${y + sy}" r="1.8" fill="#fff8d0"/>`).join('')
      + (kind === 'clear' ? `<circle cx="${x + w - 44}" cy="${y + 40}" r="18" fill="#fff3c4"/>` : '');
    if (!night && kind === 'clear') view += `<circle cx="${x + w - 44}" cy="${y + 42}" r="22" fill="#ffd34e"/>`;
    if (kind !== 'clear') view += `<g fill="${night ? '#3a4058' : '#eef1f5'}" opacity=".9"><ellipse cx="${x + 60}" cy="${y + 50}" rx="40" ry="14"/><ellipse cx="${x + 150}" cy="${y + 80}" rx="46" ry="16"/></g>`;
    if (kind === 'rain' || kind === 'storm') view += `<path d="${Array.from({ length: 16 }, (_, i) => `M${x + 10 + i * 14} ${y + 20 + (i % 3) * 30} l-6 18`).join(' ')}" stroke="#c9d6ea" stroke-width="2" opacity=".7"/>`;
    // rooftops of the neighbourhood
    view += `<path d="M${x} ${y + h} V${y + h - 40} l30 -22 l30 22 h20 l26 -18 l26 18 h30 l28 -20 l28 20 h10 l20 -16 l20 16 V${y + h}Z" fill="${night ? '#141830' : '#8a8fa8'}"/>`;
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
    const F = HannahWallScene.FLOOR, w = 330, sick = this.sick;
    const bx = sick ? x + 250 : x + 70, by = sick ? F - 96 : F - 92;
    const bunny = this.anim('bob', `<ellipse cx="${bx}" cy="${by}" rx="20" ry="18" fill="#fff6f0" stroke="#111" stroke-width="1.6"/>`
      + `<circle cx="${bx}" cy="${by - 24}" r="15" fill="#fff6f0" stroke="#111" stroke-width="1.6"/>`
      + `<ellipse cx="${bx - 7}" cy="${by - 48}" rx="5" ry="14" fill="#fff6f0" stroke="#111" stroke-width="1.4"/><ellipse cx="${bx + 7}" cy="${by - 48}" rx="5" ry="14" fill="#fff6f0" stroke="#111" stroke-width="1.4"/>`
      + `<ellipse cx="${bx - 7}" cy="${by - 47}" rx="2" ry="8" fill="${c.cover}"/><ellipse cx="${bx + 7}" cy="${by - 47}" rx="2" ry="8" fill="${c.cover}"/>`
      + `<circle cx="${bx - 5}" cy="${by - 25}" r="1.8" fill="#111"/><circle cx="${bx + 5}" cy="${by - 25}" r="1.8" fill="#111"/>`
      + `<path d="M${bx - 3} ${by - 19} q3 3 6 0" stroke="#111" stroke-width="1.2" fill="none"/>`
      + `<circle cx="${bx - 10}" cy="${by - 20}" r="3" fill="#ffb3c6" opacity=".8"/><circle cx="${bx + 10}" cy="${by - 20}" r="3" fill="#ffb3c6" opacity=".8"/>`, { dur: 3 });
    return `<rect x="${x}" y="${F - 170}" width="24" height="170" rx="6" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 6}" y="${F - 86}" width="${w}" height="56" rx="10" fill="#fff6f0" stroke="#111" stroke-width="1.8"/>`
      + (sick ? this.#her(x, c)
        : `<rect x="${x + 26}" y="${F - 112}" width="90" height="32" rx="14" fill="#fff" stroke="#111" stroke-width="1.6"/>`
          + `<path d="M${x + 110} ${F - 90} H${x + w + 6} V${F - 34} H${x + 100} q-10 -26 10 -56z" fill="${c.cover}" stroke="#111" stroke-width="1.8"/>`)
      + [[140, -74], [190, -60], [240, -76], [290, -62], [160, -50], [260, -48]].map(([dx, dy]) => `<path d="M${x + dx} ${F + dy} h18" stroke="#ffffffaa" stroke-width="4" stroke-linecap="round"/>`).join('')
      + `<rect x="${x}" y="${F - 34}" width="${w + 12}" height="26" rx="4" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 10} ${F - 8} V${F} M${x + w} ${F - 8} V${F}" stroke="#111" stroke-width="6"/>`
      + bunny;
  }

  /** Hannah sick in bed at the bed's head (x): propped on two pillows, the blanket up to her chest. */
  #her(x, c) {
    const F = HannahWallScene.FLOOR, px = x + 22, py = F - 240, s = 1.28;
    const pillows = `<rect x="${x + 20}" y="${F - 196}" width="140" height="82" rx="30" fill="#fff" stroke="#111" stroke-width="1.6" transform="rotate(-8 ${x + 90} ${F - 155})"/>`
      + `<rect x="${x + 26}" y="${F - 138}" width="146" height="56" rx="22" fill="#fff6f0" stroke="#111" stroke-width="1.6"/>`;
    // over her face, in the bust's own units (100×120): a cold towel on the forehead, a thermometer in the mouth
    const extras = `<g transform="translate(${px} ${py}) scale(${s})">`
      + `<rect x="27" y="17" width="46" height="13" rx="5" fill="#e9f6ff" stroke="#111" stroke-width="1.4" transform="rotate(-4 50 23)"/>`
      + `<path d="M33 21 h34 M33 26 h34" stroke="#bcd9ee" stroke-width="1.4" transform="rotate(-4 50 23)"/>`
      + `<path d="M54 63 L80 74" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M54 63 L80 74" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
      + `<circle cx="80" cy="74" r="2.6" fill="#e0566f"/>`
      + '</g>';
    const achoo = this.anim('float', this.text(px + 170, py + 40, 'achoo!', { size: 20, display: true, fill: c.trim, anchor: 'middle' }), { dur: 4.5, delay: 1.2 });
    const blanket = `<path d="M${x + 22} ${F - 96} q60 -14 120 -4 H${x + 336} V${F - 34} H${x + 16} q-6 -34 6 -62z" fill="${c.cover}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 22} ${F - 96} q60 -14 120 -4 H${x + 336}" fill="none" stroke="#fff6f0" stroke-width="8"/>`
      + `<path d="M${x + 22} ${F - 96} q60 -14 120 -4 H${x + 336}" fill="none" stroke="#111" stroke-width="1.4"/>`;
    return pillows + this.person('hannah', { x: px, y: py, scale: s, face: 'sick', anim: 'sigh' }) + extras + achoo + blanket;
  }

  /** The nightstand: a lamp; her phone and an alarm clock, or (sick) medicine, water, tissues and a get-well card. */
  #nightstand(x, c) {
    const F = HannahWallScene.FLOOR, top = F - 110, w = 110;
    return `<rect x="${x}" y="${top}" width="${w}" height="110" rx="4" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 10}" y="${top + 20}" width="${w - 20}" height="36" rx="3" fill="${MapScene.mix(c.wood, '#ffffff', 0.12)}" stroke="#111" stroke-width="1.2"/>`
      + `<rect x="${x + 10}" y="${top + 64}" width="${w - 20}" height="36" rx="3" fill="${MapScene.mix(c.wood, '#ffffff', 0.12)}" stroke="#111" stroke-width="1.2"/>`
      + `<circle cx="${x + w / 2}" cy="${top + 38}" r="3" fill="#e0b440"/><circle cx="${x + w / 2}" cy="${top + 82}" r="3" fill="#e0b440"/>`
      + this.tableLamp(x + 22, top, c, 'nslamp')
      + (this.sick ? this.#sickThings(x, top, c)
        : `<rect x="${x + 56}" y="${top - 5}" width="26" height="5" rx="2" fill="#222"/>`
          + `<circle cx="${x + 92}" cy="${top - 13}" r="12" fill="#fff6e8" stroke="${c.trim}" stroke-width="3"/>`
          + `<path d="M${x + 92} ${top - 13} v-7 M${x + 92} ${top - 13} h5" stroke="#111" stroke-width="1.6" stroke-linecap="round"/>`);
  }

  /** On the nightstand while she's sick: a medicine bottle, a glass of water, a box of tissues, a get-well card. */
  #sickThings(x, top, c) {
    return `<rect x="${x + 44}" y="${top - 34}" width="18" height="34" rx="4" fill="#ff9a6b" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${x + 43}" y="${top - 42}" width="20" height="9" rx="2" fill="#fff" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${x + 49} ${top - 20} h8 M${x + 53} ${top - 24} v8" stroke="#fff" stroke-width="2.4"/>`
      + `<path d="M${x + 68} ${top - 30} h18 l-2 30 h-14z" fill="#d9f0ff" stroke="#111" stroke-width="1.3" opacity=".9"/>`
      + `<path d="M${x + 69} ${top - 18} h16" stroke="#8fc6ea" stroke-width="2"/>`
      + `<rect x="${x + 88}" y="${top - 20}" width="34" height="20" rx="3" fill="${c.rug}" stroke="#111" stroke-width="1.3"/>`
      + `<path d="M${x + 98} ${top - 20} q7 -16 14 0" fill="#fff" stroke="#111" stroke-width="1.2"/>`
      // a get-well card on the wall above, pinned
      + `<g transform="rotate(-6 ${x + 70} ${top - 110})"><rect x="${x + 22}" y="${top - 140}" width="96" height="60" rx="4" fill="#fff6e8" stroke="#111" stroke-width="1.4"/>`
      + this.text(x + 70, top - 116, 'Get well', { size: 16, display: true, fill: c.trim, anchor: 'middle', spacing: 1 })
      + this.text(x + 70, top - 96, 'soon ♥', { size: 16, display: true, fill: c.accent, anchor: 'middle', spacing: 1 }) + '</g>'
      + `<circle cx="${x + 64}" cy="${top - 140}" r="4" fill="#ff6f61" stroke="#111" stroke-width="1"/>`;
  }

  /** Used tissues on the floor by the bed. */
  #tissues() {
    const F = HannahWallScene.FLOOR;
    return [[400, F + 24, 1], [450, F + 44, 0.8], [600, F + 30, 0.9]].map(([x, y, k]) =>
      `<path d="M${x - 12 * k} ${y} q-4 -12 6 -16 q8 -8 16 0 q10 2 6 14 q-4 8 -14 6 q-10 4 -14 -4z" fill="#fff" stroke="#111" stroke-width="1.3"/>`
      + `<path d="M${x - 4 * k} ${y - 8} q4 4 8 -2" stroke="#bbb" stroke-width="1.2" fill="none"/>`).join('');
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    return [
      this.herShell(c, [[120, 110, -8], [860, 100, 10], [960, 260, -4]]),
      this.#window(660, 70, 220, 200, c),
      `<ellipse cx="640" cy="${F + 46}" rx="200" ry="30" fill="${c.rug}" stroke="#111" stroke-width="2"/>`,
      this.#bed(60, c),
      this.#nightstand(450, c),
      this.sick ? this.#tissues() : '',
      this.plant(1000, c),
      this.nightVeil()
    ].join('');
  }
}
