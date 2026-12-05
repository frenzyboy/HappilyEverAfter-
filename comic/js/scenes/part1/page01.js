/* Part 1 · The Loop — Page 1 (title page)
   Night. One lit window among dozens of dark ones: a silhouette in a gaming chair. */

class CityNightTitleScene extends Scene {
  static sound = 'hum';
  static size = [480, 320];

  /** The apartment block: a grid of dark windows, one of them lit blue by a monitor. */
  building() {
    let out = '<rect x="110" y="150" width="270" height="170" fill="#272b35"/>'
      + '<rect x="104" y="142" width="282" height="12" fill="#30343f"/>';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 9; c++) {
        if (r === 1 && c === 6) continue;
        out += `<rect x="${126 + c * 28}" y="${168 + r * 29}" width="18" height="21" fill="#191c23"/>`;
      }
    }
    const [x, y] = [126 + 6 * 28, 168 + 29];
    // light spilling out, the window, and him in his chair
    out += this.anim('glow', `<ellipse cx="${x + 9}" cy="${y + 10}" rx="34" ry="28" style="fill:var(--glow)" opacity=".22"/>`, { dur: 3 });
    out += `<rect x="${x}" y="${y}" width="18" height="21" style="fill:var(--glow)"/>`
      + `<rect x="${x + 3}" y="${y + 9}" width="9" height="12" rx="3" fill="#1d2230"/>`
      + `<circle cx="${x + 9}" cy="${y + 8}" r="3.6" fill="#1d2230"/>`;
    return out;
  }

  draw() {
    const { title = '', subtitle = '' } = this.args;
    return [
      this.bg('var(--night)'),
      this.stars([[40, 40], [120, 24, 1.2], [200, 50], [300, 30, 1], [350, 70, 1.3], [460, 44], [70, 110, 1], [440, 150, 1]], 0.8),
      '<circle cx="420" cy="118" r="16" fill="#e9e6d6" opacity=".9"/>',
      // other buildings, all dark
      '<path d="M0 320 V220 H40 V190 H84 V320 Z M392 320 V200 H430 V178 H480 V320 Z" fill="#15171d"/>',
      '<path d="M0 230 h16 v6 h-16z M56 200 h12 v8 h-12z M440 190 h10 v8 h-10z" fill="#1f222a"/>',
      this.building(),
      '<rect y="306" width="480" height="14" fill="#101116"/>',
      this.anim('drop', `<text x="240" y="66" font-size="46" class="display sfx" fill="#fff" text-anchor="middle" style="stroke:#111;letter-spacing:2px">${Svg.esc(title)}</text>`, { delay: 0.3, once: true }),
      this.anim('fade', this.text(240, 94, subtitle, { size: 17, weight: 700, fill: '#c9ced8', anchor: 'middle', spacing: 2 }), { delay: 1, once: true })
    ].join('');
  }
}
