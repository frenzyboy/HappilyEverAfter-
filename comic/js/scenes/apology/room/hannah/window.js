/* Hannah's room, the right wall: the window (the weather in Quezon City now, or the mood's, by day or night;
   curtains moving a little), her bed with pastel covers and a plushie bunny, a nightstand with a lamp, her phone
   and an alarm clock, and a rug. */
class HannahWindowWall extends HannahWallScene {
  static label = 'Window';
  static focus = [60, 700];
  static alt = "Hannah's bed with a plushie bunny under a window, a nightstand with a lamp.";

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
    const F = HannahWallScene.FLOOR, w = 330;
    const bx = x + 70, by = F - 92;
    const bunny = this.anim('bob', `<ellipse cx="${bx}" cy="${by}" rx="20" ry="18" fill="#fff6f0" stroke="#111" stroke-width="1.6"/>`
      + `<circle cx="${bx}" cy="${by - 24}" r="15" fill="#fff6f0" stroke="#111" stroke-width="1.6"/>`
      + `<ellipse cx="${bx - 7}" cy="${by - 48}" rx="5" ry="14" fill="#fff6f0" stroke="#111" stroke-width="1.4"/><ellipse cx="${bx + 7}" cy="${by - 48}" rx="5" ry="14" fill="#fff6f0" stroke="#111" stroke-width="1.4"/>`
      + `<ellipse cx="${bx - 7}" cy="${by - 47}" rx="2" ry="8" fill="${c.cover}"/><ellipse cx="${bx + 7}" cy="${by - 47}" rx="2" ry="8" fill="${c.cover}"/>`
      + `<circle cx="${bx - 5}" cy="${by - 25}" r="1.8" fill="#111"/><circle cx="${bx + 5}" cy="${by - 25}" r="1.8" fill="#111"/>`
      + `<path d="M${bx - 3} ${by - 19} q3 3 6 0" stroke="#111" stroke-width="1.2" fill="none"/>`
      + `<circle cx="${bx - 10}" cy="${by - 20}" r="3" fill="#ffb3c6" opacity=".8"/><circle cx="${bx + 10}" cy="${by - 20}" r="3" fill="#ffb3c6" opacity=".8"/>`, { dur: 3 });
    return `<rect x="${x}" y="${F - 170}" width="24" height="170" rx="6" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 6}" y="${F - 86}" width="${w}" height="56" rx="10" fill="#fff6f0" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 26}" y="${F - 112}" width="90" height="32" rx="14" fill="#fff" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 110} ${F - 90} H${x + w + 6} V${F - 34} H${x + 100} q-10 -26 10 -56z" fill="${c.cover}" stroke="#111" stroke-width="1.8"/>`
      + [[140, -74], [190, -60], [240, -76], [290, -62], [160, -50], [260, -48]].map(([dx, dy]) => `<path d="M${x + dx} ${F + dy} h18" stroke="#ffffffaa" stroke-width="4" stroke-linecap="round"/>`).join('')
      + `<rect x="${x}" y="${F - 34}" width="${w + 12}" height="26" rx="4" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 10} ${F - 8} V${F} M${x + w} ${F - 8} V${F}" stroke="#111" stroke-width="6"/>`
      + bunny;
  }

  /** The nightstand: a lamp, her phone, an alarm clock. */
  #nightstand(x, c) {
    const F = HannahWallScene.FLOOR, top = F - 110, w = 110;
    return `<rect x="${x}" y="${top}" width="${w}" height="110" rx="4" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 10}" y="${top + 20}" width="${w - 20}" height="36" rx="3" fill="${MapScene.mix(c.wood, '#ffffff', 0.12)}" stroke="#111" stroke-width="1.2"/>`
      + `<rect x="${x + 10}" y="${top + 64}" width="${w - 20}" height="36" rx="3" fill="${MapScene.mix(c.wood, '#ffffff', 0.12)}" stroke="#111" stroke-width="1.2"/>`
      + `<circle cx="${x + w / 2}" cy="${top + 38}" r="3" fill="#e0b440"/><circle cx="${x + w / 2}" cy="${top + 82}" r="3" fill="#e0b440"/>`
      + this.tableLamp(x + 30, top, c, 'nslamp')
      + `<rect x="${x + 56}" y="${top - 5}" width="26" height="5" rx="2" fill="#222"/>`
      + `<circle cx="${x + 92}" cy="${top - 13}" r="12" fill="#fff6e8" stroke="${c.trim}" stroke-width="3"/>`
      + `<path d="M${x + 92} ${top - 13} v-7 M${x + 92} ${top - 13} h5" stroke="#111" stroke-width="1.6" stroke-linecap="round"/>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    return [
      this.herShell(c, [[120, 110, -8], [860, 100, 10], [960, 260, -4]]),
      this.#window(440, 70, 220, 200, c),
      `<ellipse cx="560" cy="${F + 46}" rx="190" ry="30" fill="${c.rug}" stroke="#111" stroke-width="2"/>`,
      this.#bed(80, c),
      this.#nightstand(760, c),
      this.plant(960, c),
      this.nightVeil()
    ].join('');
  }
}
