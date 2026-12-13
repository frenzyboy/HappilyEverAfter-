/* Hannah's room, the back wall: her door (a "♪ Hannah ♪" name plaque, a heart; click it: it swings open on her studio), a hook with her scarf,
   a wardrobe with a hat box on top, a corkboard of concert tickets and sheet music, and a beanbag to sit and listen in. */
class HannahDoorWall extends HannahWallScene {
  static label = 'Door';
  static focus = [440, 990];   // phones: her door, the scarf, the corkboard, the beanbag
  static alt = "Hannah's door with her name on it, a wardrobe, a corkboard of concert tickets and a beanbag.";

  /** Her door, a button (data-act="door"): it swings open (.open, css/room.css) on the studio behind it, then
      HannahRoom opens StudioRoom. Behind the panel: the studio's foam walls and its red "REC" light. */
  #door(x, c) {
    const F = HannahWallScene.FLOOR, w = 170, top = F - 320;
    const foam = Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, k) =>
      `<rect x="${x + 22 + k * 44}" y="${top + 60 + r * 56}" width="38" height="50" rx="4" fill="#2c2438" stroke="#1a1522" stroke-width="2"/>`
      + `<path d="M${x + 26 + k * 44} ${top + 72 + r * 56} h30 M${x + 26 + k * 44} ${top + 85 + r * 56} h30 M${x + 26 + k * 44} ${top + 98 + r * 56} h30" stroke="#1a1522" stroke-width="2"/>`).join('')).join('');
    const inside = `<rect x="${x}" y="${top}" width="${w}" height="320" fill="#1d1826"/>` + foam
      + this.softGlow(x + w / 2, top + 30, 60, 'recglow', { opacity: 0.6, color: '#ff3b4f' })
      + `<rect x="${x + w / 2 - 30}" y="${top + 16}" width="60" height="26" rx="6" fill="#ff3b4f" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + w / 2, top + 36, '● REC', { size: 17, display: true, fill: '#fff', anchor: 'middle', spacing: 1 })
      + `<path d="M${x} ${F} l${w} 0 l-20 0z" fill="#00000055"/>`;
    const panel = `<rect x="${x}" y="${top}" width="${w}" height="320" fill="${c.cover}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 18}" y="${top + 120}" width="${w - 36}" height="80" rx="4" fill="none" stroke="${c.accent}" stroke-width="3"/>`
      + `<rect x="${x + 18}" y="${top + 220}" width="${w - 36}" height="80" rx="4" fill="none" stroke="${c.accent}" stroke-width="3"/>`
      + `<circle cx="${x + w - 20}" cy="${top + 210}" r="7" fill="#e0b440" stroke="#111" stroke-width="1.4"/>`
      // the name plaque and a heart
      + `<rect x="${x + 20}" y="${top + 30}" width="${w - 40}" height="40" rx="18" fill="#fff6e8" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + w / 2, top + 58, '♪ Hannah ♪', { size: 22, display: true, fill: c.trim, anchor: 'middle', spacing: 1 })
      + this.text(x + w / 2, top + 104, '♥', { size: 26, display: true, fill: c.accent, anchor: 'middle' });
    // a sign over the door: what's through it
    const sign = `<rect x="${x + 25}" y="${top - 52}" width="${w - 50}" height="30" rx="8" fill="#2c2438" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + w / 2, top - 31, 'STUDIO →', { size: 17, display: true, fill: '#ffd36e', anchor: 'middle', spacing: 1 });
    return `<rect x="${x - 12}" y="${top - 12}" width="${w + 24}" height="332" fill="${c.trim}" stroke="#111" stroke-width="2"/>` + sign
      + this.button('door', 'Open the door to her studio', inside + `<g class="hdoor-panel">${panel}</g>`
        + this.anim('twinkle', this.text(x + w + 26, top + 196, '✦', { size: 22, fill: '#fff27a', anchor: 'middle' }), { dur: 1.6 }), { cls: 'svg-hdoor' });
  }

  #scarf(x, y, c) {
    return `<rect x="${x - 10}" y="${y - 4}" width="20" height="8" rx="3" fill="${c.wood}" stroke="#111" stroke-width="1.2"/>`
      + this.anim('sway', [[-16, 96, -4], [2, 70, 5]].map(([dx, len, r]) => {
        const x0 = x + dx, y1 = y + len;   // one end of the scarf: a soft band, two stripes, a fringe
        return `<g transform="rotate(${r} ${x0 + 7} ${y})"><path d="M${x0} ${y + 4} q-3 ${len / 2} 1 ${len} h14 q3 -${len / 2} -1 -${len}z" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`
          + `<path d="M${x0} ${y1 - 18} h15 M${x0} ${y1 - 12} h15" stroke="#fff6e8" stroke-width="2.4"/>`
          + `<path d="M${x0 + 3} ${y1} v8 M${x0 + 7} ${y1} v9 M${x0 + 11} ${y1} v8" stroke="${c.accent}" stroke-width="2" stroke-linecap="round"/></g>`;
      }).join('') + `<ellipse cx="${x}" cy="${y + 6}" rx="16" ry="8" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`, { dur: 5 });
  }

  #wardrobe(x, c) {
    const F = HannahWallScene.FLOOR, w = 230, top = F - 290;
    return `<rect x="${x}" y="${top}" width="${w}" height="290" rx="6" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 12}" y="${top + 12}" width="${w / 2 - 16}" height="250" rx="4" fill="${MapScene.mix(c.wood, '#ffffff', 0.12)}" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${x + w / 2 + 4}" y="${top + 12}" width="${w / 2 - 16}" height="250" rx="4" fill="${MapScene.mix(c.wood, '#ffffff', 0.12)}" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${x + w / 2 - 12} ${top + 120} v40 M${x + w / 2 + 12} ${top + 120} v40" stroke="#e0b440" stroke-width="5" stroke-linecap="round"/>`
      // a little mirror on one door, the hat box on top
      + `<rect x="${x + w / 2 + 22}" y="${top + 30}" width="${w / 2 - 52}" height="76" rx="30" fill="${c.glass}" stroke="#111" stroke-width="1.4"/>`
      + `<ellipse cx="${x + 70}" cy="${top - 4}" rx="48" ry="10" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 22} ${top - 4} v-34 h96 v34" fill="${c.accent}" stroke="#111" stroke-width="1.6"/>`
      + `<ellipse cx="${x + 70}" cy="${top - 38}" rx="48" ry="10" fill="${c.cover}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M${x + 22} ${top - 20} h96" stroke="#fff6e8" stroke-width="4"/>`;
  }

  #corkboard(x, y, c) {
    const w = 240, h = 170;
    const ticket = (tx, ty, r, label, fill) => `<g transform="rotate(${r} ${tx} ${ty})">`
      + `<rect x="${tx - 42}" y="${ty - 18}" width="84" height="36" rx="3" fill="${fill}" stroke="#111" stroke-width="1.2"/>`
      + `<path d="M${tx + 22} ${ty - 18} v36" stroke="#111" stroke-width="1" stroke-dasharray="3 3"/>`
      + this.text(tx - 10, ty + 6, label, { size: 13, display: true, fill: '#fff', anchor: 'middle', spacing: 1 }) + '</g>';
    const pin = (px, py, col) => `<circle cx="${px}" cy="${py}" r="4.5" fill="${col}" stroke="#111" stroke-width="1"/>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c9a06a" stroke="${c.wood}" stroke-width="8"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="#111" stroke-width="1.6"/>`
      + ticket(x + 64, y + 40, -6, 'LIVE ♪', c.trim) + pin(x + 64, y + 26, '#ff6f61')
      + ticket(x + 170, y + 52, 5, 'ADMIT 1', '#4767a0') + pin(x + 170, y + 38, '#e0a400')
      // a page of music and a polaroid with a heart
      + `<g transform="rotate(4 ${x + 60} ${y + 118})"><rect x="${x + 22}" y="${y + 80}" width="76" height="76" fill="#fffdf6" stroke="#111" stroke-width="1.2"/>`
      + [0, 1, 2, 3, 4].map(l => `<path d="M${x + 28} ${y + 96 + l * 6} h64" stroke="#888" stroke-width="1"/>`).join('')
      + this.text(x + 60, y + 144, '♪ ♫ ♪', { size: 14, fill: '#333', anchor: 'middle' }) + '</g>' + pin(x + 60, y + 84, c.accent)
      + `<g transform="rotate(-5 ${x + 170} ${y + 122})"><rect x="${x + 136}" y="${y + 88}" width="68" height="76" fill="#fff" stroke="#111" stroke-width="1.2"/>`
      + `<rect x="${x + 142}" y="${y + 94}" width="56" height="52" fill="${c.rug}"/>`
      + this.text(x + 170, y + 130, '♥', { size: 26, display: true, fill: c.accent, anchor: 'middle' }) + '</g>' + pin(x + 170, y + 90, '#4fa36a');
  }

  #beanbag(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<ellipse cx="${x}" cy="${F + 30}" rx="90" ry="16" fill="#00000022"/>`
      + `<path d="M${x - 84} ${F + 26} q-10 -70 40 -96 q44 -20 88 6 q40 30 30 90 q-80 22 -158 0z" fill="${c.trim}" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x - 40} ${F - 50} q30 20 64 -8" stroke="#ffffff55" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }

  draw() {
    const c = this.colors;
    return [
      this.herShell(c, [[420, 110, -8], [700, 330, 10], [1000, 90, -6]]),
      this.#wardrobe(110, c),
      this.#door(465, c),
      this.#scarf(690, 190, c),
      this.#corkboard(760, 110, c),
      this.#beanbag(880, c),
      this.nightVeil()
    ].join('');
  }
}
