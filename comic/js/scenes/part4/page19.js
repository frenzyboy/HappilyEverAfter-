/* Part 4 · Her Voice — Page 19
   Night: her Instagram, and her face for the first time. A video of her singing. Tap. Her voice pours out. */

/** Hannah's photos: one tile w wide at (x, y), clipped to h tall (square by default). kind: friends, mic, guitar, sunset. */
class InstaScene extends NightBedroomScene {
  static sound = 'swipe';

  tile(x, y, w, kind, h = w) {
    const clip = this.uid('tile');
    const s = w / 150;   // her bust fills the tile
    const her = (face, dx = 0) => this.person('hannah', { x: x + w * 0.17 + dx * s, y: y + w * 0.1, scale: s, face });
    const inner = {
      friends: `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="#9fd0c4"/>`
        + `<circle cx="${x + w * 0.12}" cy="${y + w * 0.5}" r="${w * 0.16}" fill="#7a8fa8"/><circle cx="${x + w * 0.9}" cy="${y + w * 0.48}" r="${w * 0.15}" fill="#c98a6b"/>`
        + `<rect x="${x - w * 0.05}" y="${y + w * 0.68}" width="${w * 0.34}" height="${w * 0.4}" rx="${w * 0.1}" fill="#7a8fa8"/><rect x="${x + w * 0.74}" y="${y + w * 0.66}" width="${w * 0.34}" height="${w * 0.4}" rx="${w * 0.1}" fill="#c98a6b"/>`
        + her('laugh'),
      mic: `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="#6b4f8a"/>`
        + `<path d="M${x + w * 0.5} ${y} L${x + w * 0.2} ${y + w} L${x + w * 0.8} ${y + w}Z" fill="#fff" opacity=".12"/>`
        + her('calm')
        + `<line x1="${x + w * 0.72}" y1="${y + w}" x2="${x + w * 0.58}" y2="${y + w * 0.64}" stroke="#333" stroke-width="${w * 0.06}" stroke-linecap="round"/>`
        + `<circle cx="${x + w * 0.56}" cy="${y + w * 0.6}" r="${w * 0.07}" fill="#444"/>`,
      guitar: `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="#e9b97a"/>`
        + her('smile')
        + `<g transform="translate(${x + w * 0.5},${y + w * 0.9}) rotate(-24)"><ellipse rx="${w * 0.26}" ry="${w * 0.17}" fill="#a0522d" stroke="#5a2e14" stroke-width="1.5"/>`
        + `<circle r="${w * 0.06}" fill="#3a1e0c"/><rect x="${w * 0.2}" y="${-w * 0.03}" width="${w * 0.42}" height="${w * 0.06}" fill="#5a2e14"/></g>`,
      sunset: `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="#ffb07a"/>`
        + `<circle cx="${x + w * 0.6}" cy="${y + w * 0.5}" r="${w * 0.14}" fill="#ffe2a6"/>`
        + `<rect x="${x}" y="${y + w * 0.62}" width="${w}" height="${w * 0.38}" fill="#e98a6b"/>`
    }[kind];
    return `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${clip})">${inner}</g>`;
  }
}

class InstaGridScene extends InstaScene {
  draw() {
    const T = 74;
    return [
      this.room(),
      this.lying('smile'),
      this.anim('glow', '<ellipse cx="96" cy="190" rx="70" ry="42" style="fill:var(--gold)" opacity=".22"/>'),
      // her profile, filling the phone
      this.phone({ x: 210, y: 6, w: 180, h: 260, inset: 9, top: 16, bottom: 16, rx: 20, screen: '#fff' }),
      '<circle cx="238" cy="42" r="13" fill="#ffc94d" stroke="#b9800f" stroke-width="2"/>',
      this.text(258, 40, 'hannah.sings', { size: 13, weight: 700, fill: '#333' }),
      this.text(258, 54, '♪ song covers', { size: 10, fill: '#888' }),
      this.anim('fade', this.tile(223, 66, T, 'friends'), { delay: 0.2, once: true }),
      this.anim('fade', this.tile(301, 66, T, 'mic'), { delay: 0.5, once: true }),
      this.anim('fade', this.tile(223, 144, T, 'guitar'), { delay: 0.8, once: true }),
      this.anim('fade', this.tile(301, 144, T, 'sunset'), { delay: 1.1, once: true }),
      '<path d="M190 196 L210 150 M190 196 L210 220" style="stroke:var(--gold)" stroke-width="2" opacity=".4"/>'
    ].join('');
  }
}

class VideoThumbScene extends InstaScene {
  static sound = 'chime';
  static size = [260, 260];

  draw() {
    return [
      this.bg('var(--night)'),
      // one post: a video of her singing
      '<rect x="14" y="76" width="232" height="176" rx="8" fill="#fff"/>',
      this.tile(22, 84, 216, 'mic', 160),
      this.anim('pulse', '<circle cx="196" cy="200" r="22" fill="#000" opacity=".45"/><path d="M188 188 L188 212 L208 200Z" fill="#fff"/>', { dur: 1.4 }),
      this.text(30, 238, '▶ 0:00 / 3:24', { size: 11, weight: 700, fill: '#fff' }),
      this.think(8, 4, 244, 'Wait. She sings?', { size: 16, delay: 0.5 })
    ].join('');
  }
}

class TapPlayScene extends InstaScene {
  static sound = 'click';
  static size = [220, 260];

  draw() {
    return [
      this.bg('#6b4f8a'),
      '<path d="M110 0 L40 260 L180 260Z" fill="#fff" opacity=".1"/>',
      // close on the play button; a ripple where his thumb lands
      '<circle cx="110" cy="110" r="48" fill="#000" opacity=".45"/><path d="M94 84 L94 136 L138 110Z" fill="#fff"/>',
      this.anim('pop', '<circle cx="110" cy="110" r="64" fill="none" style="stroke:var(--gold)" stroke-width="5"/>', { delay: 0.6, once: true }),
      this.anim('drop', '<path d="M92 300 L84 150 Q84 124 110 124 Q136 124 136 150 L146 300Z" style="fill:var(--skin)" stroke="#00000035" stroke-width="2"/>', { delay: 0, once: true }),
      this.sfx(150, 52, 'TAP.', { size: 30, color: '#ffc94d', rotate: 10, delay: 0.6 })
    ].join('');
  }
}

class RibbonsScene extends Scene {
  static sound = 'music';
  static size = [600, 260];

  /** One golden ribbon of her voice, flowing out along path d. */
  ribbon(d, width, delay) {
    return this.anim('flow', `<path d="${d}" fill="none" style="stroke:var(--gold)" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="70 18" opacity=".85"/>`, { delay });
  }

  draw() {
    const fade = this.uid('grey');
    return [
      this.bg(),
      // the grey apartment from Part 1, fading behind him
      `<linearGradient id="${fade}" x1="0" x2="1"><stop offset="0" stop-color="#3a3f4b" stop-opacity=".95"/><stop offset=".7" stop-color="#3a3f4b" stop-opacity="0"/></linearGradient>`,
      this.anim('dim', `<rect width="600" height="260" fill="url(#${fade})"/>`, { delay: 0.6, dur: 2.4, once: true, vars: { to: 0.2 } }),
      this.anim('glow', '<circle cx="372" cy="150" r="150" style="fill:var(--gold)" opacity=".25"/>'),
      // her voice wraps around him
      this.ribbon('M366 150 C300 40 140 30 110 110 C90 170 160 240 250 220', 9, 0),
      this.ribbon('M370 140 C330 70 240 10 170 40 C110 64 60 120 80 200', 6, 0.4),
      this.ribbon('M372 160 C320 250 160 260 120 200 C96 160 130 100 200 96', 5, 0.8),
      this.ribbon('M380 150 C450 80 520 90 560 40', 6, 0.2),
      this.ribbon('M380 160 C460 200 520 230 590 210', 5, 0.6),
      // Gab, sitting up in bed, eyes wide; the phone held out in front of him
      this.person('gab', { x: 124, y: 98, scale: 1.3, face: 'wow', blush: true, anim: 'sway' }),
      this.arm(250, 262, 344, 178, { width: 17 }),
      '<rect x="344" y="126" width="34" height="56" rx="6" fill="#16181d"/><rect x="348" y="132" width="26" height="42" rx="3" fill="#ffe7a8"/>',
      this.animated('note', 'float', [{ x: 300, y: 70 }, { x: 440, y: 120, scale: 0.8 }, { x: 70, y: 70, scale: 0.9 }, { x: 520, y: 180, scale: 0.7 }, { x: 230, y: 40, scale: 0.7 }], { step: 0.5 }),
      this.animated('spark', 'twinkle', [{ x: 60, y: 200 }, { x: 260, y: 30, scale: 0.8 }, { x: 480, y: 60 }, { x: 560, y: 120, scale: 0.6 }], { step: 0.4 })
    ].join('');
  }
}
