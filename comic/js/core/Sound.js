/* Sound effects for panels, made in the browser with the Web Audio API (no sound files).
   Each Scene names its sound (`static sound = 'type'`), a panel config can override it
   (`sound: 'ding'`, or 'none'), and Reader plays it as the panel appears.
   Browsers only allow sound after the reader has clicked, tapped or pressed a key, so it
   stays silent until then (opening the book is such a click). The mute button in the nav
   bar turns it off; the choice is remembered.

   To add a sound: add a method to EFFECTS below; keep it short (under ~1 s) and quiet. */
class Sound {
  static VOLUME = 0.5; // master level; each effect is mixed below this

  /** name → (s, t, k): s is this Sound, t the start time, k the panel's place on its page. */
  static EFFECTS = {
    // soft "pop" chime; the note climbs through the page
    chime: (s, t, k) => {
      const f = [523, 587, 659, 784, 880, 1047][k % 6];
      s.tone(f, t, 0.35, 0.22, { from: f * 0.92 });
      s.tone(f * 2, t, 0.18, 0.06);
    },
    tick: (s, t) => s.noise(t, 0.03, 0.25, { freq: 3000, type: 'highpass' }),
    click: (s, t) => { s.noise(t, 0.025, 0.4, { freq: 2500, type: 'bandpass' }); s.tone(1800, t, 0.03, 0.08, { type: 'square' }); },
    // keyboard: a run of uneven clicks
    type: (s, t) => { for (let i = 0; i < 7; i++) s.noise(t + i * 0.075 + Math.random() * 0.03, 0.02, 0.3, { freq: 2200 + Math.random() * 1500, type: 'bandpass' }); },
    // game: little "pew pew" lasers
    game: (s, t) => { for (let i = 0; i < 3; i++) s.tone(1400, t + i * 0.13, 0.12, 0.1, { to: 300, type: 'square' }); },
    victory: (s, t) => {
      [523, 659, 784].forEach((f, i) => s.tone(f, t + i * 0.1, 0.16, 0.16, { type: 'triangle' }));
      s.tone(1047, t + 0.3, 0.55, 0.2, { type: 'triangle' });
      s.tone(784, t + 0.3, 0.55, 0.1, { type: 'triangle' });
    },
    sad: (s, t) => { s.tone(392, t, 0.4, 0.15, { type: 'triangle' }); s.tone(330, t + 0.35, 0.7, 0.15, { type: 'triangle', to: 300 }); },
    hum: (s, t) => { s.tone(110, t, 1.2, 0.16, { attack: 0.3 }); s.tone(165, t, 1.2, 0.06, { attack: 0.4 }); },
    thud: (s, t) => { s.tone(150, t, 0.25, 0.5, { to: 45 }); s.noise(t, 0.06, 0.2, { freq: 400 }); },
    alarm: (s, t) => { for (let i = 0; i < 4; i++) s.tone(1320, t + i * 0.14, 0.08, 0.1, { type: 'square' }); },
    whoosh: (s, t) => s.noise(t, 0.7, 0.35, { freq: 300, to: 3000, type: 'bandpass', attack: 0.3 }),
    swipe: (s, t) => s.noise(t, 0.18, 0.25, { freq: 1200, to: 4000, type: 'bandpass', attack: 0.06 }),
    off: (s, t) => { s.tone(880, t, 0.5, 0.15, { to: 60, type: 'sawtooth' }); s.noise(t, 0.05, 0.2, { freq: 1500 }); },
    ding: (s, t) => { s.tone(1318, t, 0.5, 0.2); s.tone(1760, t + 0.12, 0.7, 0.18); },
    // chat bubble blip
    chat: (s, t) => s.tone(700, t, 0.1, 0.2, { from: 500, to: 900 }),
    clock: (s, t) => { for (let i = 0; i < 4; i++) s.noise(t + i * 0.16, 0.025, 0.35, { freq: i % 2 ? 1800 : 2600, type: 'bandpass' }); },
    poof: (s, t) => s.noise(t, 0.35, 0.35, { freq: 2500, to: 300, type: 'lowpass' }),
    // Hannah: a quick glittering run up high
    sparkle: (s, t) => [1568, 1976, 2349, 3136, 2637].forEach((f, i) => s.tone(f, t + i * 0.06, 0.3, 0.07)),
    laugh: (s, t) => [620, 560, 640, 570, 660].forEach((f, i) => s.tone(f, t + i * 0.11, 0.08, 0.12, { type: 'triangle', to: f * 0.8 })),
    buzz: (s, t) => { for (let i = 0; i < 3; i++) s.tone(95, t + i * 0.22, 0.15, 0.3, { type: 'square' }); },
    ring: (s, t) => { for (let i = 0; i < 8; i++) s.tone(i % 2 ? 1046 : 1318, t + i * 0.05, 0.05, 0.08); },
    heart: (s, t) => { s.tone(80, t, 0.15, 0.5, { to: 50 }); s.tone(80, t + 0.2, 0.15, 0.4, { to: 50 }); },
    // a little tune, for her songs and Gab's wish to sing
    music: (s, t) => [659, 784, 880, 784, 1047].forEach((f, i) => s.tone(f, t + i * 0.16, 0.3, 0.13, { type: 'triangle' })),
    // the room's cat: a rising-falling "mrrow", then a low rumbling purr
    meow: (s, t) => { s.tone(520, t, 0.42, 0.14, { type: 'triangle', from: 420, to: 380, attack: 0.05 }); s.tone(1040, t, 0.3, 0.03, { from: 840, to: 760, attack: 0.05 }); },
    purr: (s, t) => { for (let i = 0; i < 10; i++) s.noise(t + i * 0.07, 0.05, 0.18, { freq: 160, type: 'lowpass', attack: 0.015 }); },
    // cat food shaken out of the bag: a quick rattle of dry kibble
    kibble: (s, t) => { for (let i = 0; i < 14; i++) s.noise(t + i * 0.045 + (i % 3) * 0.01, 0.03, 0.22, { freq: 3200 - (i % 4) * 400, type: 'bandpass' }); },
    // the window: a latch, then the air outside rushing in (open) / just the latch shutting (close)
    latch: (s, t) => { s.noise(t, 0.04, 0.4, { freq: 2400, type: 'bandpass' }); s.tone(900, t + 0.03, 0.06, 0.08, { type: 'square', to: 600 }); },
    breeze: (s, t) => { s.noise(t, 0.04, 0.35, { freq: 2400, type: 'bandpass' }); s.noise(t + 0.08, 1.1, 0.16, { freq: 500, to: 1400, type: 'lowpass', attack: 0.3 }); },
    // a door swinging on old hinges
    creak: (s, t) => { s.tone(180, t, 0.55, 0.08, { type: 'sawtooth', from: 140, to: 260, attack: 0.08 }); s.noise(t + 0.45, 0.08, 0.2, { freq: 300 }); },
    // a paper map unfolding: a few soft crinkles
    rustle: (s, t) => { for (let i = 0; i < 6; i++) s.noise(t + i * 0.07 + (i % 2) * 0.02, 0.07, 0.14, { freq: 1600 + (i % 3) * 500, type: 'bandpass', attack: 0.01 }); },
    // a camera shutter: a sharp click and its echo
    shutter: (s, t) => { s.noise(t, 0.025, 0.45, { freq: 3500, type: 'bandpass' }); s.noise(t + 0.07, 0.03, 0.3, { freq: 2200, type: 'bandpass' }); },
    none: () => {}
  };

  constructor() {
    this.ctx = null;
    this.muted = Sound.#load();
    const wake = () => this.#unlock();
    ['pointerdown', 'keydown', 'touchstart'].forEach(e => document.addEventListener(e, wake, { passive: true }));
  }

  get ready() { return !this.muted && this.ctx && this.ctx.state === 'running'; }

  toggle() {
    this.muted = !this.muted;
    try { localStorage.setItem('comic-muted', this.muted ? '1' : '0'); } catch { /* not important */ }
    if (!this.muted) { this.#unlock(); setTimeout(() => this.play('chime', 2), 50); }
    return this.muted;
  }

  /** Play a named effect (unknown names fall back to the chime). */
  play(name = 'chime', k = 0) {
    if (!this.ready) return;
    (Sound.EFFECTS[name] || Sound.EFFECTS.chime)(this, this.ctx.currentTime + 0.01, k);
  }

  /** A note: wave `type`, sliding from `from` to `freq` at the start and to `to` by the end. */
  tone(freq, t, len, vol, { type = 'sine', from, to, attack = 0.012 } = {}) {
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from || freq, t);
    if (from) osc.frequency.exponentialRampToValueAtTime(freq, t + 0.04);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + len);
    this.#play(osc, t, len, vol, attack);
  }

  /** A burst of filtered noise (clicks, whooshes, poofs); the filter can sweep to `to`. */
  noise(t, len, vol, { freq = 1000, to, type = 'lowpass', attack = 0.004 } = {}) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.#noiseBuffer();
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, t);
    if (to) filter.frequency.exponentialRampToValueAtTime(to, t + len);
    src.connect(filter);
    this.#play(src, t, len, vol, attack, filter);
  }

  #play(node, t, len, vol, attack, out = node) {
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol * Sound.VOLUME, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(len, attack + 0.01));
    out.connect(gain).connect(this.ctx.destination);
    node.start(t);
    node.stop(t + len + 0.05);
  }

  #noiseBuffer() {
    if (!this.buffer) {
      const n = this.ctx.sampleRate;
      this.buffer = this.ctx.createBuffer(1, n, n);
      const data = this.buffer.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
    }
    return this.buffer;
  }

  #unlock() {
    if (this.muted) return;
    try {
      this.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch { this.ctx = null; } // no audio here: stay silent
  }

  static #load() {
    try { return localStorage.getItem('comic-muted') === '1'; } catch { return false; }
  }
}
