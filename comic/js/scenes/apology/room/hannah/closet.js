/* Hannah's room, the front wall: her closet and make-up corner. An open clothes rail (dresses, tops and a jacket on
   hangers, a hat box and folded sweaters on the shelf above, shoes on the rack below, shopping bags by it); her
   vanity with a mirror ringed by bulbs (lit at night or in full colour), make-up on it: lipstick, an eyeshadow
   palette, brushes in a cup, perfume; a standing mirror and a plant. When she's well (status 'healthy') Hannah sits at
   the vanity doing her make-up, a compact mirror in one hand and a lipstick in the other; else the stool is empty.
   Her music things are in her studio, through the door. */
class HannahClosetWall extends HannahWallScene {
  static label = 'Closet';
  static focus = [50, 960];    // phones: the rail, the vanity and the standing mirror
  static alt = "Hannah's closet corner: an open clothes rail with dresses and shoes, and a vanity with a lit mirror and make-up.";
  /** She's here when she's well (at her vanity); when sick she's in bed (the Window wall). */
  static hasHer(status) { return status !== 'sick'; }
  static note(status) { return status === 'sick' ? '' : 'Hannah is getting ready ♥ make-up time'; }

  get here() { return HannahClosetWall.hasHer(this.args.status); }

  /** The open clothes rail, x to x + 340. */
  #rail(x, c) {
    const F = HannahWallScene.FLOOR, w = 340, railY = 170;
    const clothes = [
      [c.accent, 'dress'], ['#4767a0', 'top'], [c.rug, 'dress'], ['#fff6e8', 'top'], ['#ffd36e', 'dress'], [c.trim, 'jacket'], ['#4fa36a', 'top']
    ].map(([fill, kind], i) => {
      const hx = x + 34 + i * 42, len = kind === 'dress' ? 150 : kind === 'jacket' ? 120 : 90;
      const hanger = `<path d="M${hx} ${railY - 2} q0 -10 6 -10 M${hx - 18} ${railY + 14} L${hx} ${railY + 2} L${hx + 18} ${railY + 14}z" stroke="#333" stroke-width="2" fill="none"/>`;
      const body = kind === 'dress'
        ? `<path d="M${hx - 12} ${railY + 12} h24 l4 30 l16 ${len - 40} h-64 l16 -${len - 40}z" fill="${fill}" stroke="#111" stroke-width="1.6"/>`
          + `<path d="M${hx - 10} ${railY + 44} h20" stroke="#ffffff70" stroke-width="3"/>`
        : kind === 'jacket'
          ? `<path d="M${hx - 20} ${railY + 12} h40 l4 ${len} h-48z" fill="${fill}" stroke="#111" stroke-width="1.6"/><path d="M${hx} ${railY + 14} V${railY + len + 10}" stroke="#111" stroke-width="1.2"/>`
            + [30, 56, 82].map(d => `<circle cx="${hx + 5}" cy="${railY + d}" r="2.4" fill="#e0b440"/>`).join('')
          : `<path d="M${hx - 20} ${railY + 12} h40 l2 ${len} h-44z" fill="${fill}" stroke="#111" stroke-width="1.6"/><path d="M${hx - 8} ${railY + 12} q8 10 16 0" stroke="#111" stroke-width="1.2" fill="none"/>`;
      return this.anim('sway', hanger + body, { dur: 5 + (i % 3), delay: -i * 0.7, origin: [hx, railY] });
    }).join('');
    const shoes = [[c.accent, 0], ['#222', 1], ['#fff6e8', 2], [c.trim, 3]].map(([fill, i]) => {
      const sx = x + 40 + i * 74;
      return [0, 22].map(d => `<path d="M${sx + d} ${F - 24} h18 q8 0 10 10 h-28z" fill="${fill}" stroke="#111" stroke-width="1.2"/>`).join('');
    }).join('');
    const sweaters = [c.cover, '#4767a0', c.rug].map((fill, i) => `<rect x="${x + 190 + (i % 2) * 6}" y="${92 - i * 14}" width="90" height="14" rx="5" fill="${fill}" stroke="#111" stroke-width="1.2"/>`).join('');
    const hatbox = `<ellipse cx="${x + 90}" cy="96" rx="44" ry="9" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 46} 96 v-30 h88 v30" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`
      + `<ellipse cx="${x + 90}" cy="66" rx="44" ry="9" fill="${c.cover}" stroke="#111" stroke-width="1.6"/><path d="M${x + 46} 80 h88" stroke="#fff6e8" stroke-width="4"/>`;
    return `<rect x="${x}" y="100" width="${w}" height="${F - 100}" fill="${MapScene.mix(c.wall, '#000000', 0.08)}"/>`
      + `<rect x="${x - 8}" y="96" width="${w + 16}" height="10" rx="3" fill="${c.wood}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x} 106 V${F} M${x + w} 106 V${F}" stroke="${c.wood}" stroke-width="10"/>`
      + `<path d="M${x + 4} ${railY} H${x + w - 4}" stroke="#9a9aa4" stroke-width="6" stroke-linecap="round"/>`
      + hatbox + sweaters + clothes
      + `<rect x="${x + 10}" y="${F - 12}" width="${w - 20}" height="8" rx="2" fill="${c.wood}" stroke="#111" stroke-width="1.2"/>` + shoes;
  }

  /** Shopping bags on the floor at x. */
  #bags(x, c) {
    const F = HannahWallScene.FLOOR;
    return [[0, c.accent, 70], [44, '#fff6e8', 56]].map(([dx, fill, h]) =>
      `<path d="M${x + dx + 10} ${F - h} q14 -26 28 0" stroke="#111" stroke-width="2" fill="none"/>`
      + `<rect x="${x + dx}" y="${F - h}" width="48" height="${h}" rx="3" fill="${fill}" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + dx + 24, F - h / 2 + 6, '♥', { size: 18, fill: fill === c.accent ? '#fff6e8' : c.accent, anchor: 'middle' })).join('');
  }

  /** The vanity, x to x + 320: a mirror ringed by bulbs, drawers, make-up on top; her stool, and Hannah if she's here. */
  #vanity(x, c) {
    const F = HannahWallScene.FLOOR, w = 320, top = F - 110, mx = x + 20, mw = 170, my = 120, mh = 200, lit = this.lit;
    const bulbs = [];
    for (let i = 0; i < 5; i++) bulbs.push([mx + 14 + i * (mw - 28) / 4, my - 2]);
    for (let i = 1; i < 5; i++) bulbs.push([mx - 2, my + i * mh / 5], [mx + mw + 2, my + i * mh / 5]);
    const mirror = (lit ? this.softGlow(mx + mw / 2, my + mh / 2, 150, 'vanity', { opacity: 0.35 }) : '')
      + `<rect x="${mx - 12}" y="${my - 12}" width="${mw + 24}" height="${mh + 24}" rx="10" fill="${c.trim}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="6" fill="${c.glass}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${mx + 24} ${my + 40} l30 -26 M${mx + 24} ${my + 70} l58 -50" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round"/>`
      + bulbs.map(([bx, by], i) => {
        const b = `<circle cx="${bx}" cy="${by}" r="7" fill="${lit ? '#fff6c4' : '#d8d6d2'}" stroke="#111" stroke-width="1.2"/>`;
        return lit ? this.anim('twinkle', b, { delay: (i % 4) * 0.4, dur: 2.4 }) : b;
      }).join('');
    const makeup = `<rect x="${x + 30}" y="${top - 28}" width="9" height="28" rx="2" fill="#222"/><rect x="${x + 31}" y="${top - 40}" width="7" height="13" rx="3" fill="#e0395a"/>`
      + `<rect x="${x + 50}" y="${top - 10}" width="56" height="10" rx="3" fill="#222" stroke="#111"/>`
      + [0, 1, 2, 3].map(i => `<circle cx="${x + 58 + i * 13}" cy="${top - 5}" r="4" fill="${['#e58aac', '#c9a6f0', '#ffd36e', '#9a6a48'][i]}"/>`).join('')
      + `<path d="M${x + 124} ${top} l4 -30 h22 l4 30z" fill="${c.cover}" stroke="#111" stroke-width="1.4"/>`
      + [[130, -54, '#9a6a48'], [139, -60, '#222'], [147, -50, c.accent]].map(([dx, dy, tip]) => `<path d="M${x + dx} ${top - 28} L${x + dx + (dx - 139) / 3} ${top + dy + 10}" stroke="#d9c9a0" stroke-width="3"/><ellipse cx="${x + dx + (dx - 139) / 3}" cy="${top + dy + 8}" rx="3.5" ry="7" fill="${tip}"/>`).join('')
      + `<rect x="${x + 166}" y="${top - 30}" width="24" height="30" rx="6" fill="#ffc2da" stroke="#111" stroke-width="1.4" opacity=".9"/><rect x="${x + 173}" y="${top - 40}" width="10" height="10" rx="2" fill="#e0b440" stroke="#111"/>`;
    const table = `<rect x="${x}" y="${top}" width="${w}" height="16" rx="4" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 8}" y="${top + 16}" width="110" height="${F - top - 16}" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + [0, 1, 2].map(i => `<rect x="${x + 16}" y="${top + 24 + i * 28}" width="94" height="22" rx="3" fill="${MapScene.mix(c.wood, '#ffffff', 0.12)}" stroke="#111" stroke-width="1"/><circle cx="${x + 63}" cy="${top + 35 + i * 28}" r="3" fill="#e0b440"/>`).join('')
      + `<path d="M${x + w - 14} ${top + 16} V${F}" stroke="${MapScene.mix(c.wood, '#111111', 0.3)}" stroke-width="8"/>`;
    const sx = x + 230, stool = `<ellipse cx="${sx}" cy="${F - 60}" rx="38" ry="12" fill="${c.cover}" stroke="#111" stroke-width="1.8"/><path d="M${sx - 26} ${F - 54} L${sx - 32} ${F} M${sx + 26} ${F - 54} L${sx + 32} ${F}" stroke="#333" stroke-width="4"/>`;
    if (!this.here) return mirror + table + makeup + stool;
    // Hannah behind the vanity's right end, doing her make-up: a compact mirror and a lipstick in her hands
    const px = x + 170, py = top - 112, s = 1.22, skin = 'style="fill:var(--skin, #f2c9a8)" stroke="#00000030"';
    const hands = `<circle cx="${x + 186}" cy="${top - 18}" r="9" ${skin}/>`
      + `<circle cx="${x + 194}" cy="${top - 34}" r="17" fill="${c.accent}" stroke="#111" stroke-width="1.6"/><circle cx="${x + 194}" cy="${top - 34}" r="11" fill="${c.glass}" stroke="#111"/>`
      + this.anim('bob', `<rect x="${x + 266}" y="${top - 74}" width="8" height="22" rx="2" fill="#222"/><rect x="${x + 267}" y="${top - 82}" width="6" height="10" rx="3" fill="#e0395a"/>`
        + `<circle cx="${x + 270}" cy="${top - 50}" r="9" ${skin}/>`, { dur: 1.6 });
    const sparkles = this.animated('spark', 'twinkle', [{ x: x + 300, y: top - 140, scale: 0.8 }, { x: x + 160, y: top - 130, scale: 0.6 }], { step: 0.6 });
    return mirror + stool + this.person('hannah', { x: px, y: py, scale: s, face: 'smile', blush: true }) + table + makeup + hands + sparkles;
  }

  /** A standing mirror, full length, at x. */
  #standMirror(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<ellipse cx="${x}" cy="${F - 150}" rx="46" ry="130" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<ellipse cx="${x}" cy="${F - 150}" rx="36" ry="118" fill="${c.glass}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${x - 16} ${F - 220} l18 -30 M${x - 18} ${F - 190} l30 -50" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round"/>`
      + `<path d="M${x - 30} ${F} L${x} ${F - 24} L${x + 30} ${F}" stroke="${c.wood}" stroke-width="7" fill="none"/>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    return [
      this.herShell(c, [[1000, 120, 8], [880, 300, -6]]),
      `<ellipse cx="620" cy="${F + 40}" rx="190" ry="26" fill="${c.rug}" stroke="#111" stroke-width="2"/>`,
      this.#rail(60, c),
      this.#bags(410, c),
      this.#vanity(520, c),
      this.#standMirror(900, c),
      this.plant(1020, c),
      this.nightVeil()
    ].join('');
  }
}
