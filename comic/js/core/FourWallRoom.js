/* A room you stand in the middle of and turn round: four walls, full screen, like Gab's room. Base of HannahRoom
   (her bedroom) and StudioRoom (her recording studio, through her bedroom door).
   A CSS 3D box (.hroom-box, the camera in its middle: perspective = half the screen's width, --rw), .hroom-turn
   rotated by --a, 90° a turn, with ‹ ›, the ←/→ keys, a swipe or the compass dots. At rest it lies flat
   (.settled: no 3D transforms) so whatever is drawn on the wall faced can be clicked: browsers don't hit-test
   reliably inside 3D. The box never zooms in either (it fades): a running transform makes clicks miss.
   A subclass sets static WALLS (a function: the wall classes, front, left, back, right), LINE (the name pill),
   CLS (a class unique to its overlay), BACK (the back button's words), LABEL (aria), and may override
   args(state), startFace(args), extra() (markup after the overlay), onBind() and act(el) (a [data-act] clicked).
   The light switch (a bulb button, .hroom-light-btn): flips the lights from how they are (on by day, off at night)
   and redraws the walls with args.lights 'on' | 'off' (HannahWallScene reads it); state.lights carries it in.
   Esc, ✕ or a click outside goes back to what it was opened over. */
class FourWallRoom extends RoomOverlay {
  static WALLS = () => [];
  static LINE = 'Room';
  static CLS = 'hroom-x';
  static BACK = '‹ Back';
  static LABEL = 'A room';

  constructor() {
    super();
    this.face = 0;
    this.angle = 0;
  }

  get walls() { return this.constructor.WALLS(); }

  render() {
    const esc = Svg.esc, K = this.constructor;
    const walls = this.walls.map((W, k) => `<div class="hroom-wall" data-k="${k}" style="--k:${k}"><div class="hroom-art"></div></div>`).join('');
    const dots = this.walls.map((W, k) => `<button type="button" data-face="${k}" aria-label="Face the ${esc(W.label.toLowerCase())}"><i></i><span>${esc(W.label)}</span></button>`).join('');
    return `<div class="room-overlay hroom ${K.CLS}" hidden role="dialog" aria-label="${esc(K.LABEL)}">
      <div class="hroom-box">
        <div class="hroom-turn">${walls}</div>
        <button class="hroom-turn-btn left" type="button" data-turn="1" aria-label="Turn left">‹</button>
        <button class="hroom-turn-btn right" type="button" data-turn="-1" aria-label="Turn right">›</button>
        <button class="hroom-light-btn" type="button" data-lights aria-pressed="false" aria-label="Lights">${RoomOverlay.BULB}</button>
        <nav class="hroom-compass" aria-label="Walls of the room">${dots}</nav>
        <button type="button" class="hroom-back" data-close>${esc(K.BACK)}</button>
        <p class="hroom-name" aria-live="polite"></p>
      </div>
    </div>${this.extra()}`;
  }

  /** Markup that goes after the room (overlays opened from it). */
  extra() { return ''; }

  bind(root, { sound, redraw } = {}) {
    this.sound = sound;
    this.redraw = redraw;
    this.attach(root.querySelector(`.${this.constructor.CLS}`), { ArrowLeft: () => this.turn(1), ArrowRight: () => this.turn(-1) });
    this.box = this.el.querySelector('.hroom-box');
    this.turnEl = this.el.querySelector('.hroom-turn');
    this.line = this.el.querySelector('.hroom-name');
    this.el.querySelectorAll('[data-turn]').forEach(b => b.addEventListener('click', () => this.turn(+b.dataset.turn)));
    this.el.querySelectorAll('[data-face]').forEach(b => b.addEventListener('click', () => this.turnTo(+b.dataset.face)));
    this.turnEl.addEventListener('transitionend', e => { if (e.target === this.turnEl) this.#settle(); });
    this.lightBtn = this.el.querySelector('[data-lights]');
    this.lightBtn.addEventListener('click', () => {
      this.lights = this.bright ? 'off' : 'on';
      this.sound?.play('click');
      this.#paint();
    });
    this.#swipe();
    // things drawn on the walls that can be clicked ([data-act])
    this.box.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el) this.act(el); });
    this.box.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-act]')) { e.preventDefault(); this.act(e.target); }
    });
    addEventListener('resize', () => { if (this.isOpen) { this.#size(); this.#fit(); } });
    this.onBind(root, { sound, redraw });
  }

  onBind() {}
  act() {}

  /** The walls' args from the state it was opened with ({ mood, night, weather }). */
  args(state) { return { ...state }; }
  /** The wall faced on opening. */
  startFace() { return 0; }

  /** Are the lights on? As switched, else on by day and off at night. */
  get bright() { return this.lights ? this.lights === 'on' : !this.state?.night; }

  /** Draw the walls (in the light as it is) and set the switch. */
  #paint() {
    const args = { ...this.args(this.state), lights: this.lights || undefined };
    this.status = args.status;
    this.el.querySelectorAll('.hroom-wall').forEach(w => {
      const W = this.walls[+w.dataset.k];
      w.querySelector('.hroom-art').innerHTML = new W(args).render(W.alt).replace('role="img"', 'role="group"');
    });
    this.redraw?.(this.el);   // avatars
    if (this.box) this.#fit();
    const on = this.bright;
    this.lightBtn.setAttribute('aria-pressed', String(on));
    this.lightBtn.setAttribute('aria-label', on ? 'Turn the lights off' : 'Turn the lights on');
    this.lightBtn.title = on ? 'Lights off' : 'Lights on';
    return args;
  }

  /** Open over `from`; state: { mood, night, weather, lights? }. */
  open(from, state) {
    this.state = state;
    this.lights = state.lights || null;
    const args = this.#paint();
    const k = this.startFace(args), n = this.walls.length;
    this.face = k;
    this.angle = k === n - 1 ? 90 : -90 * k;
    this.el.hidden = false;
    if (!this.reduce && this.el.animate) this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
    setTimeout(() => this.box.getAnimations().forEach(a => a.finish?.()), 500);
    this.#size();
    this.#fit();
    this.#place(false);
    this.sound?.play('chime');
    this.el.querySelector('[data-close]').focus({ preventScroll: true });
  }

  /** dir 1: turn left (the wall on your left comes round), -1: turn right. */
  turn(dir) {
    const n = this.walls.length;
    this.face = (this.face + dir + 4 * n) % n;
    this.angle -= 90 * dir;
    this.#place(true);
  }

  turnTo(k) {
    const n = this.walls.length, d = (k - this.face + n) % n;
    if (d) this.turn(d === n - 1 ? -1 : d === 1 ? 1 : 2);
  }

  #size() { this.box.style.setProperty('--rw', `${this.box.clientWidth}px`); }

  /** Each wall shown whole (meet); on tall screens (phones) only its focus range, so things stay big enough. */
  #fit() {
    const tall = innerWidth / innerHeight < 1.25;
    this.el.querySelectorAll('.hroom-wall').forEach(wall => {
      const svg = wall.querySelector('svg'), W = this.walls[+wall.dataset.k];
      if (!svg) return;
      const [w, h] = W.size, [x0, x1] = W.focus;
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('viewBox', tall ? `${x0} 0 ${x1 - x0} ${h}` : `0 0 ${w} ${h}`);
    });
  }

  #place(animate) {
    this.el.querySelectorAll('.hroom-wall').forEach(w => {
      const on = +w.dataset.k === this.face;
      if (on || animate) w.classList.add('seen');   // the wall we leave stays on screen while it turns away
      w.classList.toggle('facing', on);
      w.setAttribute('aria-hidden', String(!on));
    });
    if (!animate || this.reduce) {
      this.turnEl.style.setProperty('--a', this.angle);
      this.#settle();
    } else {
      if (this.box.classList.contains('settled')) {   // back into 3D at the angle we stand at, then turn
        this.turnEl.classList.add('no-anim');
        this.box.classList.remove('settled');
        void this.turnEl.offsetWidth;
        this.turnEl.classList.remove('no-anim');
      }
      this.turnEl.style.setProperty('--a', this.angle);
      this.sound?.play('swipe');
      clearTimeout(this.settleTimer);
      this.settleTimer = setTimeout(() => this.#settle(), 1000);
    }
    this.el.querySelectorAll('[data-face]').forEach(b => b.setAttribute('aria-current', String(+b.dataset.face === this.face)));
    const W = this.walls[this.face], note = W.note?.(this.status);
    this.line.textContent = `${this.constructor.LINE} ${W.label}${note ? ` · ${note}` : ''}`;
  }

  /** After a turn only the wall faced stays drawn, and it lies flat (browsers don't hit-test well inside 3D). */
  #settle() {
    clearTimeout(this.settleTimer);
    this.el.querySelectorAll('.hroom-wall').forEach(w => w.classList.toggle('seen', +w.dataset.k === this.face));
    this.box.classList.add('settled');
  }

  #swipe() {
    let x0 = null, y0 = 0;
    this.box.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; }, { passive: true });
    this.box.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) this.turn(dx > 0 ? 1 : -1);
    });
  }
}
