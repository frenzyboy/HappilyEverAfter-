/* Part 1 · The Loop — Page 5
   Seasons pass with Gab in the same chair. VICTORY means nothing now.
   From far above: a tiny figure in a dark room, the monitor the only light. */

class TimeLapseScene extends Scene {
  static sound = 'whoosh';
  static size = [800, 220];

  /** One season through the window, Gab in the same chair. */
  season(i, weather) {
    const x = i * 200;
    const clip = this.uid('season');
    return `<clipPath id="${clip}"><rect x="${x}" width="200" height="220"/></clipPath><g clip-path="url(#${clip})">`
      + `<rect x="${x}" width="200" height="220" class="wall"/>`
      + `<rect x="${x + 96}" y="24" width="88" height="96" fill="#20242d" stroke="#2c303a" stroke-width="5"/>`
      + weather(x + 96, 24)
      + `<path d="M${x + 140} 24 V120 M${x + 96} 72 H${x + 184}" stroke="#2c303a" stroke-width="4"/>`
      + `<rect x="${x}" y="186" width="200" height="34" class="floor"/>`
      + `<rect x="${x + 24}" y="96" width="70" height="96" rx="14" fill="#22252c"/>`
      + this.person('gab', { x: x + 18, y: 104, scale: 0.8, face: 'neutral', phones: true })
      + '</g>';
  }

  rain(x, y, delay = 0) {
    const drops = [10, 30, 50, 70, 20, 60].map((dx, k) =>
      `<line x1="${x + dx}" y1="${y + 10 + (k % 3) * 26}" x2="${x + dx - 4}" y2="${y + 24 + (k % 3) * 26}" stroke="#8fa6c0" stroke-width="2"/>`).join('');
    return this.anim('rain', `<g>${drops}</g>`, { delay });
  }

  draw() {
    const lights = (x, y) => [0, 1, 2, 3, 4, 5, 6].map(k =>
      this.anim('blink', `<circle cx="${x + 8 + k * 12}" cy="${y + 40 + (k % 2) * 6}" r="3" fill="${['#e7c46a', '#d98b8b', '#8bb8d9'][k % 3]}"/>`, { delay: k * 0.2 })).join('')
      + `<rect x="${x + 6}" y="${y + 52}" width="76" height="44" fill="#2a2e38"/>`;
    return [
      this.season(0, (x, y) => this.rain(x, y)),
      this.season(1, (x, y) => `<rect x="${x}" y="${y}" width="88" height="96" fill="#8ea3b8"/>`
        + this.anim('pulse', `<circle cx="${x + 60}" cy="${y + 30}" r="14" fill="#efe9c9"/>`, { dur: 3 })),
      this.season(2, lights),
      this.season(3, (x, y) => this.rain(x, y, 0.3)),
      '<path d="M200 0 V220 M400 0 V220 M600 0 V220" stroke="#111" stroke-width="5"/>'
    ].join('');
  }
}

class VictoryAgainScene extends Scene {
  static sound = 'victory';
  draw() {
    return [
      this.bg('var(--night)'),
      this.clock(40, 36, 18),
      this.monitor({ x: 170, y: 30, w: 214, h: 140, pad: 10, rx: 8, screen: '#1f2738', neck: [20, 22], base: 90 }),
      this.screenWord(277, 112, 'VICTORY', { size: 40 }),
      this.animated('spark', 'twinkle', [{ x: 200, y: 60 }, { x: 352, y: 66 }, { x: 330, y: 146, scale: 0.7 }], { step: 0.4 }),
      '<rect x="20" y="110" width="120" height="150" rx="18" fill="#22252c"/>',
      this.person('gab', { x: 16, y: 120, scale: 1.25, face: 'neutral', phones: true, anim: 'breathe' }),
      '<rect y="226" width="400" height="34" fill="#1d2027"/>'
    ].join('');
  }
}

class HandOnMouseScene extends Scene {
  static sound = 'click';
  draw() {
    return [
      this.bg('#262a33'),
      this.anim('flicker', '<rect width="400" height="260" style="fill:var(--glow)" opacity=".12"/>', { dur: 2.2 }),
      '<rect x="40" y="150" width="330" height="120" rx="16" fill="#1a1c22"/>',
      // the mouse
      '<path d="M190 130 Q190 96 230 96 Q270 96 270 130 L270 190 Q270 222 230 222 Q190 222 190 190 Z" fill="#3e434e"/>',
      '<path d="M230 96 V140" stroke="#2a2d35" stroke-width="3"/>',
      // his hand resting on it, still; the sleeve
      '<path d="M0 260 L0 196 Q60 174 120 176 L184 164 Q200 160 214 168 L264 154 Q280 152 280 166 Q280 178 266 182 L240 190 L262 188 Q276 190 274 202 Q270 212 256 212 L214 214 Q170 226 140 226 L0 260Z" style="fill:var(--skin)"/>',
      '<path d="M0 260 L0 186 Q46 172 96 176 L112 236 Q60 246 0 260Z" style="fill:var(--shirt)"/>',
      '<path d="M214 168 L262 156 M240 190 L262 188" stroke="#00000030" stroke-width="2" fill="none"/>'
    ].join('');
  }
}

class TopDownRoomScene extends Scene {
  static sound = 'hum';
  static size = [400, 300];

  draw() {
    const cone = this.uid('cone');
    return [
      `<defs><radialGradient id="${cone}" cx="88%" cy="12%" r="80%"><stop offset="0" style="stop-color:var(--glow)" stop-opacity=".55"/>`
        + `<stop offset=".5" style="stop-color:var(--glow)" stop-opacity=".12"/><stop offset="1" style="stop-color:var(--glow)" stop-opacity="0"/></radialGradient></defs>`,
      this.bg('#0e0f13'),
      '<rect x="30" y="24" width="340" height="252" fill="#14161c" stroke="#1d2027" stroke-width="8"/>',
      // the monitor's light: the only colour on the page
      this.anim('glow', `<path d="M352 40 L120 300 L400 300 L400 20 Z" fill="url(#${cone})"/>`, { dur: 3.5 }),
      // desk and monitor in the corner, seen from above
      '<rect x="292" y="32" width="70" height="40" fill="#1f2229"/>',
      '<rect x="306" y="40" width="44" height="6" style="fill:var(--glow)"/>',
      // tiny Gab in his chair: shoulders and the top of his head
      '<circle cx="312" cy="104" r="16" fill="#1f2229"/>',
      '<ellipse cx="312" cy="100" rx="12" ry="7" style="fill:var(--shirt)" opacity=".8"/>',
      '<circle cx="312" cy="98" r="6" style="fill:var(--hair)"/>'
    ].join('');
  }
}
