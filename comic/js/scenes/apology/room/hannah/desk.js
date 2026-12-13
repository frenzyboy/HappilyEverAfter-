/* Hannah's room, the left wall: her desk (a lamp, a lyrics notebook, a clock with photo strips, and Gab's white
   lilies once she has opened the surprise), a tall shelf of CDs and song books with a little trophy and her camera on top
   (a button: data-act="camera", HannahRoom opens CameraView),
   a framed page of sheet music and a plant. */
class HannahDeskWall extends HannahWallScene {
  static label = 'Desk';
  static focus = [80, 650];    // phones: the shelf and the desk
  static alt = "Hannah's desk with a lamp, a notebook of lyrics and a clock with photo strips, a shelf of CDs and a framed page of music.";

  #desk(x, c) {
    const F = HannahWallScene.FLOOR, top = F - 84, w = 190;
    const book = `<path d="M${x + 66} ${top - 2} l28 -6 l28 6 v-2 l-28 -6 l-28 6z" fill="#111"/>`
      + `<path d="M${x + 66} ${top - 4} l28 -6 v-30 l-28 6z M${x + 122} ${top - 4} l-28 -6 v-30 l28 6z" fill="#fff6e8" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${x + 72} ${top - 18} l16 -3 M${x + 72} ${top - 26} l16 -3 M${x + 100} ${top - 21} l16 3 M${x + 100} ${top - 29} l16 3" stroke="${c.trim}" stroke-width="1.4"/>`
      + this.text(x + 108, top - 34, '♪', { size: 12, fill: c.accent, anchor: 'middle' });
    // a round wall clock over the desk, a photo strip taped each side (her vanity mirror is in the closet corner)
    const mx = x + 90, my = top - 150;
    const clock = `<circle cx="${mx}" cy="${my}" r="46" fill="${c.accent}" stroke="#111" stroke-width="2"/>`
      + `<circle cx="${mx}" cy="${my}" r="37" fill="#fffdf6" stroke="#111" stroke-width="1.2"/>`
      + [0, 1, 2, 3].map(k => { const a = k * Math.PI / 2; return `<circle cx="${(mx + Math.sin(a) * 30).toFixed(1)}" cy="${(my - Math.cos(a) * 30).toFixed(1)}" r="2.6" fill="${c.trim}"/>`; }).join('')
      + this.text(mx, my - 12, '♪', { size: 12, fill: c.trim, anchor: 'middle' })
      + `<path d="M${mx} ${my} L${mx - 14} ${my - 12} M${mx} ${my} L${mx + 6} ${my - 26}" stroke="#111" stroke-width="3" stroke-linecap="round"/><circle cx="${mx}" cy="${my}" r="3" fill="#111"/>`
      + [[mx + 58, my - 26, 10], [mx - 76, my - 20, -8]].map(([px, py, r]) => `<g transform="rotate(${r} ${px} ${py})">`
        + `<rect x="${px}" y="${py}" width="18" height="52" fill="#fff" stroke="#111" stroke-width="1.2"/>`
        + `<rect x="${px + 2}" y="${py - 5}" width="14" height="8" fill="#fff6c4" opacity=".8"/>`
        + [0, 1, 2].map(k => `<rect x="${px + 3}" y="${py + 3 + k * 16}" width="12" height="13" fill="${[c.cover, c.rug, c.accent][k]}"/>`).join('') + '</g>').join('');
    const vx = x + w - 28;
    const lilies = this.args.lilies
      ? this.lily(vx - 14, top - 62, { scale: 0.42, rotate: -20, delay: 0.2 }) + this.lily(vx + 4, top - 76, { scale: 0.46, delay: 0.4 }) + this.lily(vx + 20, top - 58, { scale: 0.4, rotate: 22, delay: 0.6 })
        + `<path d="M${vx - 12} ${top - 52} Q${vx - 4} ${top - 40} ${vx} ${top - 30} M${vx + 4} ${top - 64} V${top - 30} M${vx + 18} ${top - 50} Q${vx + 10} ${top - 40} ${vx + 6} ${top - 30}" stroke="#5f9a52" stroke-width="2.4" fill="none"/>`
        + `<path d="M${vx - 10} ${top - 32} h22 l-3 32 h-16z" fill="#cfe6f2" stroke="#111" stroke-width="1.4" opacity=".92"/>`
      : '';
    // her chair, tucked in
    const chair = `<rect x="${x + 60}" y="${top - 30}" width="70" height="60" rx="10" fill="${c.cover}" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${x + 52}" y="${top + 26}" width="86" height="14" rx="6" fill="${c.cover}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 62} ${top + 40} V${F} M${x + 128} ${top + 40} V${F}" stroke="#333" stroke-width="5"/>`;
    return clock + chair
      + `<rect x="${x}" y="${top}" width="${w}" height="12" rx="3" fill="${c.wood}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x + 12} ${top + 12} V${F} M${x + w - 12} ${top + 12} V${F}" stroke="${MapScene.mix(c.wood, '#111111', 0.3)}" stroke-width="8"/>`
      + this.tableLamp(x + 30, top, c) + book + lilies;
  }

  /** A tall shelf of CDs and song books, a small trophy with a star on top. */
  #shelf(x, c) {
    const F = HannahWallScene.FLOOR, w = 190, top = F - 300, rows = [top + 20, top + 90, top + 160, top + 230];
    const spines = ['#4767a0', c.accent, '#e0a400', c.trim, '#4fa36a', '#ff6f61', c.cover];
    let out = `<rect x="${x}" y="${top}" width="${w}" height="300" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 10}" y="${top + 10}" width="${w - 20}" height="280" fill="${MapScene.mix(c.wood, '#111111', 0.35)}"/>`;
    rows.forEach((ry, r) => {
      out += `<rect x="${x + 6}" y="${ry + 60}" width="${w - 12}" height="8" fill="${c.wood}" stroke="#111" stroke-width="1.2"/>`;
      const n = r % 2 ? 8 : 12, sw = r % 2 ? 14 : 9, hh = r % 2 ? 54 : 46;   // song books, then CD cases
      for (let i = 0; i < n; i++) {
        const sx = x + 16 + i * (sw + 3);
        if (sx + sw > x + w - 14) break;
        out += `<rect x="${sx}" y="${ry + 60 - hh + (i % 3) * 2}" width="${sw}" height="${hh - (i % 3) * 2}" fill="${spines[(i + r * 2) % spines.length]}" stroke="#111" stroke-width="1"/>`;
      }
    });
    // the trophy on top, at the left end, well clear of the camera at the right end
    const tx = x + 40, ty = top;
    out += `<path d="M${tx - 16} ${ty - 44} h32 q0 26 -16 30 q-16 -4 -16 -30z" fill="#e0b440" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="${tx - 4}" y="${ty - 14}" width="8" height="8" fill="#e0b440" stroke="#111" stroke-width="1.2"/>`
      + `<rect x="${tx - 14}" y="${ty - 7}" width="28" height="7" fill="${c.trim}" stroke="#111" stroke-width="1.2"/>`
      + this.text(tx, ty - 26, '★', { size: 14, fill: '#fff6c4', anchor: 'middle' });
    return out + this.#camera(x + w - 44, top, c);
  }

  /** Her camera, standing on the shelf (its bottom at y) beside the trophy: click it to see her photos. */
  #camera(cx, y, c) {
    const art = `<rect x="${cx - 30}" y="${y - 40}" width="60" height="40" rx="7" fill="#2f2b36" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${cx - 30}" y="${y - 30}" width="60" height="18" fill="${c.cover}" stroke="#111" stroke-width="1.2"/>`
      + `<rect x="${cx - 24}" y="${y - 47}" width="16" height="8" rx="2" fill="#2f2b36" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${cx + 14}" y="${y - 45}" width="10" height="6" rx="2" fill="#ff6f61" stroke="#111" stroke-width="1.2"/>`
      + `<circle cx="${cx}" cy="${y - 20}" r="15" fill="#3b3646" stroke="#111" stroke-width="1.8"/>`
      + `<circle cx="${cx}" cy="${y - 20}" r="9" fill="#1b1922" stroke="#666" stroke-width="1.4"/>`
      + `<circle cx="${cx - 3}" cy="${y - 23}" r="3" fill="#9fd4ff" opacity=".8"/>`
      + `<rect x="${cx + 18}" y="${y - 37}" width="8" height="5" rx="1" fill="#fff6c4" stroke="#111" stroke-width=".8"/>`;
    // a big see-through tap area round it (the camera itself is small on phones), and a twinkle so it reads as clickable
    const hit = `<rect x="${cx - 46}" y="${y - 92}" width="92" height="122" fill="#fff" fill-opacity="0"/>`;
    const spark = this.anim('twinkle', this.text(cx + 36, y - 50, '✦', { size: 20, fill: '#fff27a', anchor: 'middle' }), { dur: 1.6 });
    return this.button('camera', "Look at Hannah's camera", hit + art + spark, { cls: 'svg-camera' });
  }

  /** A framed page of sheet music. */
  #music(x, y, c) {
    const staff = [0, 1].map(s => [0, 1, 2, 3, 4].map(l => `<path d="M${x - 62} ${y - 36 + s * 46 + l * 6} h124" stroke="#555" stroke-width="1"/>`).join('')).join('');
    const notes = [[-44, -26], [-24, -20], [-4, -30], [16, -14], [36, -24], [-38, 22], [-14, 16], [10, 26], [32, 12]].map(([dx, dy]) =>
      `<ellipse cx="${x + dx}" cy="${y + dy}" rx="4" ry="3" fill="#222" transform="rotate(-20 ${x + dx} ${y + dy})"/><path d="M${x + dx + 3.5} ${y + dy} v-18" stroke="#222" stroke-width="1.4"/>`).join('');
    return `<rect x="${x - 78}" y="${y - 66}" width="156" height="132" fill="#fffdf6" stroke="${c.trim}" stroke-width="8"/>`
      + `<rect x="${x - 78}" y="${y - 66}" width="156" height="132" fill="none" stroke="#111" stroke-width="1.6"/>`
      + staff + notes;
  }

  draw() {
    const c = this.colors;
    return [
      this.herShell(c, [[350, 120, -8], [700, 90, 10], [1020, 320, 6]]),
      this.#shelf(90, c),
      this.#music(870, 190, c),
      this.#desk(440, c),
      this.plant(760, c),
      this.nightVeil()
    ].join('');
  }
}
