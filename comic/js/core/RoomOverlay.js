/* Base for the things in Gab's room that zoom up over it: the book viewer, the calendar, the computer's desktop.
   A subclass renders its markup (an element with class room-overlay, hidden) and calls attach(el, keys) in bind().
   open: zoom(from, target) grows `target` out of the clicked thing; Esc, ✕ or a click on the backdrop closes it. */
class RoomOverlay {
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
