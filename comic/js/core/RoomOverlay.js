/* Base for the things in Gab's room that zoom up over it: the book viewer, the calendar, the computer's desktop.
   A subclass renders its markup (an element with class room-overlay, hidden) and calls attach(el, keys) in bind().
   open: zoom(from, target) grows `target` out of the clicked thing; Esc, ✕ or a click on the backdrop closes it. */
class RoomOverlay {
  /** The light switch's icon (Gab's room, Hannah's rooms): a bulb, lit by css when its button is aria-pressed. */
  static BULB = '<svg viewBox="0 0 40 40" aria-hidden="true"><g class="bulb-rays" stroke="#e0a400" stroke-width="2.6" stroke-linecap="round">'
    + '<path d="M20 2 v4 M6 8 l3 3 M34 8 l-3 3 M2 20 h4 M34 20 h4"/></g>'
    + '<path class="bulb-glass" d="M20 8 a10 10 0 0 0 -6 18 c1.6 1.4 2 3 2 5 h8 c0 -2 .4 -3.6 2 -5 a10 10 0 0 0 -6 -18z" stroke="#111" stroke-width="2"/>'
    + '<path d="M16 33 h8 M16.5 36 h7" stroke="#111" stroke-width="2.4" stroke-linecap="round"/></svg>';

  constructor() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  get isOpen() { return !!this.el && !this.el.hidden; }

  /** keys: extra { key: fn } while open (Escape always closes). */
  attach(el, keys = {}) {
    this.el = el;
    el.addEventListener('click', e => { if (e.target === el) this.close(); });
    el.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => this.close()));
    document.addEventListener('keydown', e => {
      if (!this.isOpen || this.child?.isOpen) return;   // one opened over this one takes the keys
      const fn = { Escape: () => this.close(), ...keys }[e.key];
      if (fn && !(e.target.matches?.('input, textarea') && e.key !== 'Escape')) { e.preventDefault(); e.stopImmediatePropagation(); fn(); }
    });
  }

  /** Show the overlay; target grows out of `from` (an element in the room). */
  reveal(from, target = this.el.firstElementChild) {
    this.el.hidden = false;
    if (this.reduce || !from || !target?.animate) return;
    const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
    const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
    const zoom = target.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${Math.max(0.05, a.width / b.width)}, ${Math.max(0.05, a.height / b.height)})`, opacity: 0.4 },
      { transform: 'none', opacity: 1 }
    ], { duration: 650, easing: 'cubic-bezier(.5, 0, .2, 1)' });
    const fade = this.el.animate([{ backgroundColor: 'rgba(10, 8, 14, 0)' }, { backgroundColor: getComputedStyle(this.el).backgroundColor }], { duration: 450 });
    // make sure the zoom ends: while it runs the browser hit-tests the scaled-down card, so clicks inside it miss
    setTimeout(() => { zoom.finish(); fade.finish(); }, 700);
  }

  close(animate = true) {
    if (!this.isOpen) return;
    const done = () => { this.el.hidden = true; this.onClose?.(); };
    if (animate && !this.reduce && this.el.animate) {
      this.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250 }).onfinish = done;
    } else done();
  }
}
