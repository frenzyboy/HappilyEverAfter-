/* Gab's radio: the songs (the Music folder's tracks with a src) played one after another, in a loop.
   One player for the whole room: the radio in the corner of the room and the computer's Music folder both use it.
   It starts by itself (autoplay), from a random song: browsers allow sound only after the first click or key,
   so if it may not play yet it waits for that first touch. It holds (pauses) while a book is being read and
   carries on back in the room. Fires 'change' whenever the song, play/pause or the time changes. */
class Radio extends EventTarget {
  /** tracks: [{ title, src }] (title may be { 1, 2, 3 }: resolved by pick). */
  constructor(tracks = [], pick = v => v) {
    super();
    this.tracks = tracks;
    this.pick = pick;
    this.i = Math.floor(Math.random() * Math.max(1, tracks.length));
    this.bad = new Set();      // songs whose file isn't here (e.g. the published copy)
    this.paused = true;        // what the listener wants: false once it's meant to be playing
    this.held = false;
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.volume = 0.8;
    ['play', 'pause', 'timeupdate', 'loadedmetadata'].forEach(ev => this.audio.addEventListener(ev, () => this.#changed()));
    this.audio.addEventListener('ended', () => this.next());
    this.audio.addEventListener('error', () => this.#broken());
  }

  get track() { return this.tracks[this.i]; }
  get title() { return this.track ? this.pick(this.track.title) : ''; }
  get playing() { return !this.audio.paused; }
  get time() { return this.audio.currentTime || 0; }
  get duration() { return this.audio.duration || 0; }
  /** No song can play here (none listed, or none of the files are in this copy). */
  get silent() { return !this.tracks.length || this.bad.size >= this.tracks.length; }

  static clock(s) { return isFinite(s) && s >= 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : ''; }

  /** Start playing as soon as the browser allows it. */
  autoplay() {
    if (this.silent) return;
    this.paused = false;
    this.#start();
    const wake = () => {
      ['pointerdown', 'keydown', 'touchstart'].forEach(e => document.removeEventListener(e, wake, true));
      if (!this.paused && !this.held && !this.playing) this.#start();
    };
    ['pointerdown', 'keydown', 'touchstart'].forEach(e => document.addEventListener(e, wake, { capture: true, passive: true }));
  }

  /** Play song i (or the current one). */
  play(i = this.i) {
    if (!this.tracks.length) return;
    if (i !== this.i || !this.audio.getAttribute('src')) this.#load(i);
    this.paused = false;
    this.held = false;
    this.#start();
  }

  pause() {
    this.paused = true;
    this.audio.pause();
    this.#changed();
  }

  toggle() { this.playing ? this.pause() : this.play(); }

  next() { this.#skip(1); }

  /** Back to the start of the song, or to the one before if it has only just begun. */
  prev() {
    if (this.time > 3) { this.audio.currentTime = 0; return; }
    this.#skip(-1);
  }

  /** Jump to a point in the song (0–1). */
  seek(frac) {
    if (this.duration) this.audio.currentTime = Math.min(1, Math.max(0, frac)) * this.duration;
  }

  /** Pause while away from the room (reading a book); carry on when back. */
  hold(on) {
    if (on) { this.held = true; this.audio.pause(); }
    else if (this.held) { this.held = false; if (!this.paused) this.#start(); }
  }

  #load(i) {
    this.i = (i + this.tracks.length) % this.tracks.length;
    this.audio.src = encodeURI(this.track.src);
    this.#changed();
  }

  #start() {
    if (this.silent || this.held) return this.#changed();
    if (!this.audio.getAttribute('src')) this.#load(this.i);
    this.audio.play().catch(() => {});   // not allowed yet: autoplay's first-touch listener starts it
    this.#changed();
  }

  /** dir ±1: the next good song that way. */
  #skip(dir) {
    if (this.silent) return;
    let i = this.i;
    do i = (i + dir + this.tracks.length) % this.tracks.length; while (this.bad.has(i));
    this.#load(i);
    if (!this.paused && !this.held) this.#start();
  }

  #broken() {
    if (!this.audio.getAttribute('src')) return;
    this.bad.add(this.i);
    if (this.silent) { this.audio.removeAttribute('src'); this.#changed(); return; }
    this.#skip(1);
  }

  #changed() { this.dispatchEvent(new Event('change')); }

  /* ---------- The radio in the corner of the room ---------- */

  render() {
    if (!this.tracks.length) return '';
    return `<section class="radio" aria-label="Radio">
      <i class="radio-antenna" aria-hidden="true"></i>
      <div class="radio-grille" aria-hidden="true"><span class="radio-eq"><i></i><i></i><i></i><i></i></span></div>
      <div class="radio-face">
        <div class="radio-screen"><span class="radio-title" aria-live="polite"></span></div>
        <div class="radio-bar" role="slider" aria-label="Song position" tabindex="0"><i></i></div>
        <div class="radio-row">
          <button type="button" data-radio="prev" aria-label="Previous song" title="Previous">⏮</button>
          <button type="button" data-radio="toggle" class="radio-play" aria-label="Play" title="Play / pause">▶</button>
          <button type="button" data-radio="next" aria-label="Next song" title="Next">⏭</button>
          <time class="radio-time"></time>
        </div>
      </div>
    </section>`;
  }

  /** Wire the radio found in root. */
  bind(root) {
    const el = root.querySelector('.radio');
    if (!el) return;
    this.el = el;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-radio]');
      if (b) this[b.dataset.radio]();
    });
    const bar = el.querySelector('.radio-bar');
    bar.addEventListener('click', e => { const r = bar.getBoundingClientRect(); this.seek((e.clientX - r.left) / r.width); });
    bar.addEventListener('keydown', e => {
      const d = { ArrowLeft: -5, ArrowRight: 5 }[e.key];
      if (d && this.duration) { e.preventDefault(); e.stopPropagation(); this.audio.currentTime = Math.max(0, this.time + d); }
    });
    this.addEventListener('change', () => this.#show());
    this.#show();
  }

  #show() {
    const el = this.el;
    if (!el) return;
    const title = this.silent ? 'No songs here' : this.title;
    const t = el.querySelector('.radio-title');
    if (t.textContent !== title) {   // a new song: restart the scrolling name
      t.textContent = title;
      t.classList.toggle('long', title.length > 16);
      t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
    }
    el.classList.toggle('on', this.playing);
    el.classList.toggle('silent', this.silent);
    const play = el.querySelector('.radio-play');
    play.textContent = this.playing ? '❚❚' : '▶';
    play.setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    el.querySelectorAll('button').forEach(b => { b.disabled = this.silent; });
    el.querySelector('.radio-bar i').style.width = this.duration ? `${(this.time / this.duration) * 100}%` : '0';
    el.querySelector('.radio-time').textContent = this.duration ? `${Radio.clock(this.time)} / ${Radio.clock(this.duration)}` : '';
  }
}
