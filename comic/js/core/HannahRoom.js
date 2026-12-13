/* Hannah's room: "Visit her room ♪" on the map (MapView, once her house is picked) opens it over the map,
   zooming out of her house. Plan: hannah-room-plan.md. Like Gab's room it is four walls you turn between:
   full screen, a CSS 3D box (the camera in its middle: perspective = half the screen's width, --rw), .hroom-turn
   rotated by --a, 90° a turn, with ‹ ›, the ←/→ keys, a swipe or the compass dots. At rest it lies flat
   (.settled: no 3D transforms) so whatever is drawn on the wall faced can be clicked later.
   The walls are HannahWallScene subclasses (js/scenes/apology/room/hannah/), in the room's mood, day/night and
   weather; Gab's lilies are on her desk once the surprise has been opened. Her camera on the CD shelf (data-act="camera")
   opens CameraView, her photos on its screen. ✕, Esc or a click outside goes back to the map. */
class HannahRoom extends RoomOverlay {
  static WALLS = () => [HannahStageWall, HannahDeskWall, HannahDoorWall, HannahWindowWall];   // front, left, back, right
  static LINE = "Hannah's room ♪";
  /** How Hannah is: set in Gab's computer (Settings → "Hannah is…", localStorage hannah-status). The walls draw her
      that way (healthy: on the couch with her guitar, Stage wall; sick: in bed, Window wall) and the room opens facing her. */
  static STATUSES = [
    { value: 'healthy', icon: '😊', name: 'Healthy', note: 'Home, singing with her guitar' },
    { value: 'sick', icon: '🤒', name: 'Sick', note: 'In bed with a fever' }
  ];
  static KEY = 'hannah-status';
  static get status() {
    const v = Room.pref(HannahRoom.KEY);
    return HannahRoom.STATUSES.some(s => s.value === v) ? v : HannahRoom.STATUSES[0].value;
  }
  static set status(v) { Room.pref(HannahRoom.KEY, v); }

  /** config: { camera: [{ src }] }: the photos on her camera (CD shelf, Desk wall). */
  constructor(config = {}) {
    super();
    this.camera = this.child = new CameraView(config.camera || []);
    this.face = 0;
    this.angle = 0;
  }

  get walls() { return HannahRoom.WALLS(); }

  render() {
    const esc = Svg.esc;
    const walls = this.walls.map((W, k) => `<div class="hroom-wall" data-k="${k}" style="--k:${k}"><div class="hroom-art"></div></div>`).join('');
    const dots = this.walls.map((W, k) => `<button type="button" data-face="${k}" aria-label="Face the ${esc(W.label.toLowerCase())}"><i></i><span>${esc(W.label)}</span></button>`).join('');
    return `<div class="room-overlay hroom" hidden role="dialog" aria-label="Hannah's room">
      <div class="hroom-box">
        <div class="hroom-turn">${walls}</div>
        <button class="hroom-turn-btn left" type="button" data-turn="1" aria-label="Turn left">‹</button>
        <button class="hroom-turn-btn right" type="button" data-turn="-1" aria-label="Turn right">›</button>
        <nav class="hroom-compass" aria-label="Walls of her room">${dots}</nav>
        <button type="button" class="hroom-back" data-close>‹ Back to the map</button>
        <p class="hroom-name" aria-live="polite"></p>
      </div>
    </div>${this.camera.render()}`;
  }

  bind(root, { sound, redraw } = {}) {
    this.sound = sound;
    this.redraw = redraw;
    this.attach(root.querySelector('.hroom'), { ArrowLeft: () => this.turn(1), ArrowRight: () => this.turn(-1) });
    this.box = this.el.querySelector('.hroom-box');
    this.turnEl = this.el.querySelector('.hroom-turn');
    this.line = this.el.querySelector('.hroom-name');
    this.el.querySelectorAll('[data-turn]').forEach(b => b.addEventListener('click', () => this.turn(+b.dataset.turn)));
    this.el.querySelectorAll('[data-face]').forEach(b => b.addEventListener('click', () => this.turnTo(+b.dataset.face)));
    this.turnEl.addEventListener('transitionend', e => { if (e.target === this.turnEl) this.#settle(); });
    this.#swipe();
    // things drawn on the walls that can be clicked (data-act): the camera
    this.camera.bind(root, { sound });
    const act = el => { if (el?.dataset.act === 'camera') this.camera.open(el); };
    this.box.addEventListener('click', e => act(e.target.closest('[data-act]')));
    this.box.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-act]')) { e.preventDefault(); act(e.target); }
    });
    addEventListener('resize', () => { if (this.isOpen) { this.#size(); this.#fit(); } });
  }

  /** from: her house on the map. state: { mood, night, weather }. Opens facing her stage. */
  open(from, { mood, night, weather }) {
    const args = { mood, night, weather, lilies: Room.progress >= 2, status: HannahRoom.status };
    this.el.querySelectorAll('.hroom-wall').forEach(w => {
      const W = this.walls[+w.dataset.k];
      w.querySelector('.hroom-art').innerHTML = new W(args).render(W.alt).replace('role="img"', 'role="group"');
    });
    this.redraw?.(this.el);   // her avatar
    // face the wall she is on (the couch on the stage wall, or her bed by the window)
    const k = Math.max(0, this.walls.findIndex(W => W.hasHer?.(args.status))), n = this.walls.length;
    this.face = k;
    this.angle = k === n - 1 ? 90 : -90 * k;
    // fade in, not zoom: a transform animation on the 3D box leaves the browser hit-testing a tiny, scaled-down
    // room (the camera and anything else on the walls couldn't be clicked), so the box itself never animates
    this.el.hidden = false;
    if (!this.reduce && this.el.animate) this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
    setTimeout(() => this.box.getAnimations().forEach(a => a.finish?.()), 500);
    this.#size();
    this.#fit();
    this.#place(false);
    this.sound?.play('chime');
    this.el.querySelector('[data-close]').focus({ preventScroll: true });
  }

  close(animate) {
    this.camera.close(false);
    super.close(animate);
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
    const W = this.walls[this.face], note = W.note?.(HannahRoom.status);
    this.line.textContent = `${HannahRoom.LINE} ${W.label}${note ? ` · ${note}` : ''}`;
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
