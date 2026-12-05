/* Side-scrolling reader: every slide (cover, comic pages, ending) is one screen wide
   and they sit in a row. Turn pages with the arrow buttons, ← / → keys, the mouse wheel,
   or by swiping; a book with contents gets a "Parts" button (☰) to jump straight to any part. A page that is taller than the screen scrolls down first, then turns.
   Panels on the page in view appear one after another; leaving a page resets it,
   so its scenes play again (and nothing animates off screen). */
class Reader {
  static STEP = 850;        // ms between panels appearing, one at a time (a page may set its own: Page step)
  static FIRST = 400;       // ms before the first panel, after the page turns
  static WHEEL_QUIET = 300; // ms of no wheel events before the wheel may turn another page

  constructor(root) {
    this.root = root;
    this.sound = new Sound();
    this.slides = [...root.querySelectorAll('.slide')];
    this.index = -1;
    this.timers = [];
    this.lastWheel = 0;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.#buildNav();
    this.#bind();
    const start = this.#fromHash();
    requestAnimationFrame(() => { this.go(start, false); this.#activate(start); });
  }

  get count() { return this.slides.length; }

  go(i, smooth = !this.reduce) {
    i = Math.max(0, Math.min(this.count - 1, i));
    this.root.scrollTo({ left: i * this.root.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  }

  /** Go to the slide with this id (e.g. 'cover', 'page-1', 'room'). */
  goTo(id, smooth = !this.reduce) {
    const i = this.slides.findIndex(s => s.id === id);
    if (i >= 0) this.go(i, smooth);
  }

  /** The slides changed (another book was swapped in after the room): count them again. */
  reload() {
    this.slides = [...this.root.querySelectorAll('.slide')];
    this.index = Math.min(this.index, this.count - 1);
  }

  /** The "Parts" button's list: [{ id, label, title }] (slide ids to jump to); empty hides the button. */
  setContents(items = []) {
    this.contents = items;
    this.nav.parts.hidden = !items.length;
    this.nav.menu.querySelector('ul').innerHTML = items.map(it =>
      `<li><button type="button" data-goto="${Svg.esc(it.id)}"><small>${Svg.esc(it.label)}</small><span>${Svg.esc(it.title || '')}</span></button></li>`).join('');
    this.toggleParts(false);
    if (this.slides[this.index]) this.#updateNav(this.slides[this.index]);
  }

  toggleParts(open = this.nav.menu.hidden) {
    this.nav.menu.hidden = !open;
    this.nav.parts.setAttribute('aria-expanded', String(open));
    if (open) (this.nav.menu.querySelector('.here') || this.nav.menu.querySelector('button'))?.focus({ preventScroll: true });
  }

  next() { this.go(this.index + 1); }
  prev() { this.go(this.index - 1); }

  #buildNav() {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="reader-progress" aria-hidden="true"><span></span></div>
      <div class="reader-parts" id="reader-parts" hidden><p>Go to</p><ul></ul></div>
      <nav class="reader-nav" aria-label="Pages">
        <button class="nav-parts" type="button" hidden aria-haspopup="true" aria-expanded="false" aria-controls="reader-parts" aria-label="Go to a part" title="Go to a part">☰</button>
        <button class="nav-prev" type="button" aria-label="Previous page">‹</button>
        <span class="nav-label" aria-live="polite"></span>
        <button class="nav-next" type="button" aria-label="Next page">›</button>
        <button class="nav-sound" type="button"></button>
      </nav>`);
    this.nav = {
      sound: document.querySelector('.nav-sound'),
      prev: document.querySelector('.nav-prev'),
      next: document.querySelector('.nav-next'),
      label: document.querySelector('.nav-label'),
      parts: document.querySelector('.nav-parts'),
      menu: document.querySelector('.reader-parts'),
      bar: document.querySelector('.reader-progress span')
    };
  }

  #bind() {
    this.nav.parts.addEventListener('click', () => this.toggleParts());
    this.nav.menu.addEventListener('click', e => {
      const b = e.target.closest('[data-goto]');
      if (b) { this.toggleParts(false); this.goTo(b.dataset.goto); }
    });
    document.addEventListener('click', e => {
      if (!this.nav.menu.hidden && !e.target.closest('.reader-parts, .nav-parts')) this.toggleParts(false);
    });
    this.nav.prev.addEventListener('click', () => this.prev());
    this.nav.next.addEventListener('click', () => this.next());
    this.showSound();
    this.nav.sound.addEventListener('click', () => { this.sound.toggle(); this.showSound(); });
    let frame = 0;
    this.root.addEventListener('scroll', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const i = Math.round(this.root.scrollLeft / this.root.clientWidth);
        if (i !== this.index) this.#activate(i);
      });
    }, { passive: true });
    this.root.addEventListener('wheel', e => this.#onWheel(e), { passive: false });
    document.addEventListener('keydown', e => this.#onKey(e));
    window.addEventListener('resize', () => this.go(this.index, false));
  }

  /** A slide with data-lock (the room) can only be left by its own controls: no nav, keys, wheel or swipe. */
  get locked() { return !!this.slides[this.index]?.hasAttribute('data-lock'); }

  #onKey(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || this.locked || document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape' && !this.nav.menu.hidden) { this.toggleParts(false); this.nav.parts.focus(); return; }
    const keys = { ArrowRight: () => this.next(), PageDown: () => this.next(), ArrowLeft: () => this.prev(),
                   PageUp: () => this.prev(), Home: () => this.go(0), End: () => this.go(this.count - 1) };
    if (keys[e.key]) { e.preventDefault(); keys[e.key](); }
  }

  /** Vertical wheel turns pages, unless the page itself still has room to scroll that way. */
  #onWheel(e) {
    if (e.ctrlKey || this.locked || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // pinch zoom, locked slide, sideways trackpad swipe
    const slide = this.slides[this.index];
    const down = e.deltaY > 0;
    const room = down ? slide.scrollTop + slide.clientHeight < slide.scrollHeight - 2 : slide.scrollTop > 0;
    if (room) return;
    e.preventDefault();
    const now = performance.now();
    const quiet = now - this.lastWheel > Reader.WHEEL_QUIET;
    this.lastWheel = now;
    if (quiet) down ? this.next() : this.prev();
  }

  #activate(i) {
    i = Math.max(0, Math.min(this.count - 1, i));
    const old = this.slides[this.index];
    if (old) this.#reset(old);
    const forward = i > this.index;
    this.index = i;
    const slide = this.slides[i];
    if (forward) slide.scrollTop = 0;
    this.#reveal(slide);
    this.#updateNav(slide);
    this.root.dispatchEvent(new CustomEvent('slidechange', { detail: { id: slide.id, index: i } }));
    // locked slide: hide the nav and stop swiping (programmatic goTo still works)
    this.root.classList.toggle('locked', this.locked);
    if (this.locked) this.toggleParts(false);
    document.body.classList.toggle('reader-locked', this.locked);
  }

  #items(slide) {
    return slide.querySelectorAll('.sheet > *');
  }

  #reset(slide) {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.#items(slide).forEach(el => { el.classList.remove('show'); el.classList.add('reset'); });
  }

  #reveal(slide) {
    const items = [...this.#items(slide)];
    items.forEach(el => el.classList.remove('reset'));
    void slide.offsetWidth; // restart the one-shot animations from their first frame
    if (this.reduce) { items.forEach(el => el.classList.add('show')); return; }
    const step = +slide.dataset.step || Reader.STEP;
    items.forEach((el, k) => this.timers.push(setTimeout(() => {
      el.classList.add('show');
      this.sound.play(el.dataset.sound, k);
    }, Reader.FIRST + k * step)));
  }

  /** Show the mute button's state (also after the room's computer changes it). */
  showSound() {
    const muted = this.sound.muted;
    this.nav.sound.textContent = muted ? '🔇' : '🔊';
    this.nav.sound.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
    this.nav.sound.setAttribute('aria-pressed', String(!muted));
  }

  #updateNav(slide) {
    const page = slide.id.startsWith('page-') ? slide.id.slice(5) : null;
    const pages = this.slides.filter(s => s.id.startsWith('page-')).length;
    this.nav.label.textContent = page ? `Page ${page} / ${pages}` : slide.dataset.label || '';
    this.nav.prev.disabled = this.index === 0;
    this.nav.next.disabled = this.index === this.count - 1;
    // the "Parts" list marks the part you're in (the last entry that starts at or before this slide)
    let here = null;
    for (const it of this.contents || []) { if (this.slides.findIndex(s => s.id === it.id) <= this.index) here = it.id; }
    this.nav.menu.querySelectorAll('[data-goto]').forEach(b => {
      b.classList.toggle('here', b.dataset.goto === here);
      if (b.dataset.goto === here) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    this.nav.bar.style.width = `${(this.index / (this.count - 1)) * 100}%`;
    try { // remember the page in the address (#page-3); sandboxed frames may refuse
      history.replaceState(null, '', this.index === 0 ? location.pathname + location.search : `#${slide.id}`);
    } catch { /* not important */ }
  }

  #fromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const i = this.slides.findIndex(s => s.id === id);
    return i < 0 ? 0 : i;
  }
}
