/* The map of the neighbourhood: the round map button under the kitchen door's (Room) opens it. Plan: map-plan.md.
   The drawing is MapScene (js/scenes/apology/room/map.js), in the room's mood and day/night.
   Zoom: the wheel (round the pointer), a pinch, the + − ⟲ buttons or the + − 0 keys; drag (or the arrow keys)
   to move round once zoomed in. Zooming changes the SVG's viewBox, so the drawing stays sharp.
   Every house is a button (.map-spot): a click zooms to it, marks it (.picked) and shows its name and note.
   A house with data-visit (Hannah's) also gets a button that opens HannahRoom over the map. */
class MapView extends RoomOverlay {
  static W = 900;
  static H = 560;
  static MIN = 180;        // the narrowest view (5× zoom)
  static CLOSE = 300;      // the view's width when flying to a house
  static HINT = 'Scroll or pinch to zoom, drag to move, tap a house.';

  /** hannah: STORY.room.hannah ({ camera: [photos] }), for her room. */
  constructor(hannah = {}) {
    super();
    this.hannah = this.child = new HannahRoom(hannah);
  }

  render() {
    return `<div class="room-overlay map-view" hidden role="dialog" aria-label="The map of the neighbourhood">
      <div class="map-card">
        <div class="map-frame">
          <div class="map-art"></div>
          <div class="map-zoom">
            <button type="button" data-zoom="in" aria-label="Zoom in" title="Zoom in">+</button>
            <button type="button" data-zoom="out" aria-label="Zoom out" title="Zoom out">−</button>
            <button type="button" data-zoom="reset" aria-label="Show the whole map" title="Whole map">⟲</button>
          </div>
        </div>
        <div class="map-bar">
          <p class="map-line" aria-live="polite"></p>
          <button type="button" class="map-visit" hidden></button>
          <button type="button" class="map-close" data-close>✕ Close</button>
        </div>
      </div>
    </div>${this.hannah.render()}`;
  }

  /** sound: the reader's Sound. */
  bind(root, { sound, redraw } = {}) {
    this.sound = sound;
    const pan = (dx, dy) => () => this.#set({ ...this.view, x: this.view.x + dx * this.view.w / 6, y: this.view.y + dy * this.view.h / 6 });
    this.attach(root.querySelector('.map-view'), {
      '+': () => this.#zoom(1.5), '=': () => this.#zoom(1.5), '-': () => this.#zoom(1 / 1.5), '0': () => this.#fly(this.#whole()),
      ArrowLeft: pan(-1, 0), ArrowRight: pan(1, 0), ArrowUp: pan(0, -1), ArrowDown: pan(0, 1)
    });
    this.art = this.el.querySelector('.map-art');
    this.line = this.el.querySelector('.map-line');
    this.visit = this.el.querySelector('.map-visit');
    this.hannah.bind(root, { sound, redraw });
    this.visit.addEventListener('click', () => this.picked && this.hannah.open(this.picked, this.state));
    this.el.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => {
      const z = b.dataset.zoom;
      if (z === 'reset') { this.#fly(this.#whole()); this.#unpick(); } else this.#zoom(z === 'in' ? 1.6 : 1 / 1.6);
    }));
    this.art.addEventListener('wheel', e => {
      e.preventDefault(); e.stopPropagation();
      this.#zoom(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018)), this.#point(e.clientX, e.clientY));
    }, { passive: false });
    this.#pointers();
    this.art.addEventListener('click', e => {
      if (this.dragged) return;
      const s = e.target.closest('.map-spot');
      if (s) this.#pick(s);
    });
    this.art.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.map-spot')) { e.preventDefault(); this.#pick(e.target); }
    });
  }

  /** Open from the map button, drawn in the room's mood, day/night and weather now, showing the whole map. */
  open(from, { mood, night, weather }) {
    this.state = { mood, night, weather };
    this.art.innerHTML = new MapScene({ mood, night }).render(MapScene.alt);
    this.svg = this.art.querySelector('svg');
    this.picked = null;
    this.line.textContent = MapView.HINT;
    this.visit.hidden = true;
    this.#set(this.#whole());
    this.reveal(from, this.el.querySelector('.map-card'));
    this.sound?.play('rustle');
    this.el.querySelector('.map-close').focus({ preventScroll: true });
  }

  close(animate) {
    cancelAnimationFrame(this.flying);
    this.hannah.close(false);
    super.close(animate);
  }

  #whole() { return { x: 0, y: 0, w: MapView.W, h: MapView.H }; }

  /** Keep the view inside the map and between 1× and 5× (the map's own proportions). */
  #clamp({ x, y, w }) {
    const { W, H, MIN } = MapView;
    w = Math.min(W, Math.max(MIN, w));
    const h = w * H / W;
    return { x: Math.min(W - w, Math.max(0, x)), y: Math.min(H - h, Math.max(0, y)), w, h };
  }

  #set(v) {
    cancelAnimationFrame(this.flying);
    this.#show(this.#clamp(v));
  }

  #show(v) {
    this.view = v;
    this.svg?.setAttribute('viewBox', `${v.x.toFixed(2)} ${v.y.toFixed(2)} ${v.w.toFixed(2)} ${v.h.toFixed(2)}`);
    const zoomed = v.w < MapView.W - 0.5;
    this.art.classList.toggle('zoomed', zoomed);
    this.el.querySelector('[data-zoom="out"]').disabled = !zoomed;
    this.el.querySelector('[data-zoom="reset"]').disabled = !zoomed;
    this.el.querySelector('[data-zoom="in"]').disabled = v.w <= MapView.MIN + 0.5;
  }

  /** The map point (viewBox units) under a point on the screen. */
  #point(cx, cy) {
    const r = this.svg.getBoundingClientRect(), v = this.view;
    return { x: v.x + (cx - r.left) / r.width * v.w, y: v.y + (cy - r.top) / r.height * v.h };
  }

  /** Zoom by f (>1 in) keeping `at` (a map point; default the middle) where it is. */
  #zoom(f, at) {
    const v = this.view, p = at || { x: v.x + v.w / 2, y: v.y + v.h / 2 };
    const w = Math.min(MapView.W, Math.max(MapView.MIN, v.w / f)), k = w / v.w;
    const next = { x: p.x - (p.x - v.x) * k, y: p.y - (p.y - v.y) * k, w };
    if (at) this.#set(next); else this.#fly(next, 260);
  }

  /** Glide the view to `to` (no glide with reduced motion). */
  #fly(to, ms = 500) {
    const end = this.#clamp(to), from = this.view;
    cancelAnimationFrame(this.flying);
    if (this.reduce) { this.#show(end); return; }
    const t0 = performance.now(), ease = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    const step = now => {
      const t = Math.min(1, (now - t0) / ms), e = ease(t), mix = k => from[k] + (end[k] - from[k]) * e;
      this.#show({ x: mix('x'), y: mix('y'), w: mix('w'), h: mix('h') });
      if (t < 1) this.flying = requestAnimationFrame(step);
    };
    this.flying = requestAnimationFrame(step);
  }

  /** Drag to move, two fingers to pinch. A drag of more than a few pixels is not a click. */
  #pointers() {
    const down = new Map();
    let start = null;
    const spread = () => { const [a, b] = [...down.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    const mid = () => { const [a, b] = [...down.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
    this.art.addEventListener('pointerdown', e => {
      if (e.button) return;
      down.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.dragged = false;
      start = { view: this.view, x: e.clientX, y: e.clientY, spread: down.size === 2 ? spread() : 0, mid: down.size === 2 ? mid() : null };
    });
    this.art.addEventListener('pointermove', e => {
      if (!down.has(e.pointerId) || !start) return;
      down.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = this.svg.getBoundingClientRect(), v = start.view, scale = v.w / r.width;
      if (down.size === 2 && start.spread) {   // pinch round the fingers' middle
        const m = start.mid, f = spread() / start.spread, w = Math.min(MapView.W, Math.max(MapView.MIN, v.w / f)), k = w / v.w;
        const px = v.x + (m.x - r.left) * scale, py = v.y + (m.y - r.top) * scale, now = mid();
        this.dragged = true;
        this.#set({ x: px - (m.x - r.left) * scale * k - (now.x - m.x) * scale * k, y: py - (m.y - r.top) * scale * k - (now.y - m.y) * scale * k, w });
        return;
      }
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!this.dragged && Math.hypot(dx, dy) < 5) return;
      if (!this.dragged) { this.dragged = true; this.art.setPointerCapture(e.pointerId); this.art.classList.add('dragging'); }
      this.#set({ x: v.x - dx * scale, y: v.y - dy * scale, w: v.w });
    });
    const up = e => {
      down.delete(e.pointerId);
      this.art.classList.remove('dragging');
      start = down.size === 1 ? { view: this.view, ...[...down.values()][0], spread: 0 } : null;
      if (this.dragged) setTimeout(() => { this.dragged = false; });   // the click that ends a drag is not a pick
    };
    this.art.addEventListener('pointerup', up);
    this.art.addEventListener('pointercancel', up);
  }

  #unpick() {
    this.picked?.classList.remove('picked');
    this.picked = null;
    this.line.textContent = MapView.HINT;
    this.visit.hidden = true;
  }

  /** A house was clicked: fly to it, mark it, say whose it is. */
  #pick(s) {
    this.picked?.classList.remove('picked');
    this.picked = s;
    s.classList.add('picked');
    const [x, y] = s.dataset.at.split(' ').map(Number), w = Math.min(this.view.w, MapView.CLOSE), h = w * MapView.H / MapView.W;
    this.#fly({ x: x - w / 2, y: y - h / 2, w });
    this.line.innerHTML = `<b>${Svg.esc(s.dataset.name)}</b> · ${Svg.esc(s.dataset.note.replace(new RegExp(`^${s.dataset.name}[.♪ ]*`), ''))}`;
    this.visit.hidden = !s.dataset.visit;
    this.visit.textContent = s.dataset.visit || '';
    this.sound?.play(s.dataset.house === 'hannah' ? 'chime' : 'click');
  }
}
