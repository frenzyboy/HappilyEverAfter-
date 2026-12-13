/* Hannah's studio, the left wall: the mixing desk. A long desk with a mixing console (faders, knobs, level meters
   bouncing), two screens (her song's waveform and tracks; the lyrics, "take 3"), studio monitors at each end,
   her office chair, foam above. */
class StudioMixWall extends StudioWallScene {
  static label = 'Mixing desk';
  static focus = [190, 910];   // phones: the desk
  static alt = 'The mixing desk of her studio: a mixing console with faders and level meters, two screens with a song on them, studio speakers and a chair.';

  #screen(x, y, w, h, inner) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#1d1a24" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="3" fill="#15131c"/>`
      + inner
      + `<rect x="${x + w / 2 - 8}" y="${y + h}" width="16" height="20" fill="#1d1a24"/><rect x="${x + w / 2 - 40}" y="${y + h + 18}" width="80" height="8" rx="4" fill="#1d1a24"/>`;
  }

  /** Her song on the left screen: three tracks of waveform, a playhead. */
  #tracks(x, y, c) {
    const cols = [c.accent, '#7cd3ff', '#ffd36e'];
    return [0, 1, 2].map(t => {
      let d = `M${x + 16} ${y + 34 + t * 34}`;
      for (let i = 0; i < 34; i++) d += ` l4 ${((i * 7 + t * 3) % 9 - 4) * (i % 2 ? 2.2 : -2.2)}`;
      return `<rect x="${x + 14}" y="${y + 20 + t * 34}" width="150" height="28" rx="3" fill="${cols[t]}22"/><path d="${d}" stroke="${cols[t]}" stroke-width="1.6" fill="none"/>`;
    }).join('')
      + this.anim('blink', `<path d="M${x + 96} ${y + 16} V${y + 124}" stroke="#fff" stroke-width="2"/>`, { dur: 1.6 })
      + this.text(x + 18, y + 14, '● REC  00:42', { size: 10, fill: '#ff6f8f', weight: 700 });
  }

  #console(x, y, w, c) {
    const F = HannahWallScene.FLOOR;
    let out = `<path d="M${x} ${y + 44} L${x + 14} ${y} H${x + w - 14} L${x + w} ${y + 44}Z" fill="#2e2a36" stroke="#111" stroke-width="2"/>`;
    for (let i = 0; i < 12; i++) {
      const fx = x + 30 + i * ((w - 60) / 11);
      out += `<circle cx="${fx}" cy="${y + 8}" r="3.4" fill="${[c.accent, '#ffd36e', '#7cd3ff'][i % 3]}" stroke="#111" stroke-width=".8"/>`
        + `<path d="M${fx} ${y + 16} V${y + 40}" stroke="#111" stroke-width="2.4"/>`
        + `<rect x="${fx - 5}" y="${y + 18 + (i * 5) % 18}" width="10" height="6" rx="1" fill="#d9d6de" stroke="#111" stroke-width=".8"/>`;
    }
    // the level meters, bouncing
    const meters = [0, 1].map(m => Array.from({ length: 8 }, (_, s) => this.anim('blink',
      `<rect x="${x + w + 12 + m * 14}" y="${y + 36 - s * 7}" width="10" height="5" fill="${s > 5 ? '#ff3b4f' : s > 3 ? '#ffd36e' : '#4fd36a'}"/>`,
      { dur: 0.9 + m * 0.2, delay: s * 0.07 })).join('')).join('');
    return out + `<rect x="${x + w + 6}" y="${y - 20}" width="40" height="64" rx="4" fill="#1d1a24" stroke="#111" stroke-width="1.6"/>` + meters
      + `<path d="M${x + 20} ${y + 44} V${F - 110}" stroke="none"/>`;
  }

  #chair(x, c) {
    const F = HannahWallScene.FLOOR;
    // its back stays under the desk's top, so the console shows
    return `<rect x="${x - 44}" y="${F - 132}" width="88" height="62" rx="20" fill="${c.trim}" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x - 50}" y="${F - 80}" width="100" height="18" rx="8" fill="${c.trim}" stroke="#111" stroke-width="2"/>`
      + `<path d="M${x} ${F - 62} V${F - 16} M${x - 40} ${F} L${x} ${F - 16} L${x + 40} ${F}" stroke="#222" stroke-width="5" fill="none"/>`
      + `<circle cx="${x - 40}" cy="${F}" r="5" fill="#222"/><circle cx="${x + 40}" cy="${F}" r="5" fill="#222"/>`;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR, top = F - 140;
    return [
      this.herShell(c),
      this.foam(258, 20, 13, 2, c),
      this.#screen(260, 150, 200, 140, this.#tracks(260, 150, c)),
      this.#screen(640, 150, 200, 140, this.lines(740, 200, ['♪ take 3 ♪', 'la la la…'], { size: 16, fill: '#9cff9a', weight: 700 })),
      // the desk
      `<rect x="200" y="${top}" width="700" height="14" rx="3" fill="${c.wood}" stroke="#111" stroke-width="2"/>`,
      `<path d="M216 ${top + 14} V${F} M884 ${top + 14} V${F}" stroke="${MapScene.mix(c.wood, '#111111', 0.3)}" stroke-width="10"/>`,
      this.#console(380, top - 44, 300, c),
      this.monitorSpeaker(236, top, c),
      this.monitorSpeaker(866, top, c),
      this.#chair(530, c),
      this.nightVeil()
    ].join('');
  }
}
