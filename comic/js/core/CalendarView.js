/* The calendar on Gab's desk wall, zoomed up: a month on the real date (today marked), ‹ › to flip months,
   and the special dates circled with their note and a countdown ("19 days to go"). Used by Room.
   dates: [{ month: 12, day: 24, note: 'Date with Hannah ♥' }] (month 1–12, every year); a note can be { 1, 2, 3 } by mood. */
class CalendarView extends RoomOverlay {
  static DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  constructor({ dates = [] } = {}) {
    super();
    this.dates = dates;
  }

  render() {
    return `<div class="calview room-overlay" role="dialog" aria-modal="true" aria-label="The calendar" hidden>
      <div class="cal-page">
        <div class="cal-rings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <header class="cal-head">
          <button class="cal-prev" type="button" aria-label="Previous month">‹</button>
          <h2 class="cal-title" aria-live="polite"></h2>
          <button class="cal-next" type="button" aria-label="Next month">›</button>
        </header>
        <div class="cal-grid" role="grid"></div>
        <div class="cal-notes"></div>
        <button class="cal-close" type="button" data-close>✕ Back to the room</button>
      </div>
    </div>`;
  }

  bind(root) {
    this.attach(root.querySelector('.calview'), { ArrowLeft: () => this.flip(-1), ArrowRight: () => this.flip(1) });
    this.el.querySelector('.cal-prev').addEventListener('click', () => this.flip(-1));
    this.el.querySelector('.cal-next').addEventListener('click', () => this.flip(1));
  }

  /** Open on this month; from: the calendar on the wall; mood: the room's (picks each note's wording). */
  open(from, mood = 1) {
    this.mood = mood;
    const t = new Date();
    this.year = t.getFullYear();
    this.month = t.getMonth();
    this.#draw();
    this.reveal(from, this.el.querySelector('.cal-page'));
    this.el.querySelector('.cal-close').focus({ preventScroll: true });
  }

  flip(dir) {
    this.month += dir;
    if (this.month < 0) { this.month = 11; this.year--; }
    if (this.month > 11) { this.month = 0; this.year++; }
    this.#draw();
  }

  /** Whole days from today to a date (0 = today). */
  static daysUntil(date) {
    const t = new Date(), today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.round((date - today) / 864e5);
  }

  /** The next time a yearly date comes round (today counts). */
  static next({ month, day }) {
    const t = new Date();
    let d = new Date(t.getFullYear(), month - 1, day);
    if (CalendarView.daysUntil(d) < 0) d = new Date(t.getFullYear() + 1, month - 1, day);
    return d;
  }

  static countdown(n) {
    return n === 0 ? 'Today! ♥' : n === 1 ? 'Tomorrow!' : `${n} days to go`;
  }

  #draw() {
    const esc = Svg.esc, t = new Date();
    const first = new Date(this.year, this.month, 1).getDay(), days = new Date(this.year, this.month + 1, 0).getDate();
    this.el.querySelector('.cal-title').textContent = new Date(this.year, this.month, 1).toLocaleString('en', { month: 'long', year: 'numeric' });
    let cells = CalendarView.DAYS.map(d => `<span class="cal-dow" role="columnheader">${d}</span>`).join('');
    cells += '<span class="cal-blank"></span>'.repeat(first);
    for (let d = 1; d <= days; d++) {
      const today = d === t.getDate() && this.month === t.getMonth() && this.year === t.getFullYear();
      const mark = this.dates.find(x => x.month === this.month + 1 && x.day === d);
      const label = new Date(this.year, this.month, d).toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })
        + (today ? ', today' : '') + (mark ? `: ${Room.pick(mark.note, this.mood)}` : '');
      cells += `<span class="cal-day${today ? ' today' : ''}${mark ? ' marked' : ''}" role="gridcell" aria-label="${esc(label)}">${d}`
        + (mark ? `<em>${esc(mark.short || '♥')}</em>` : '') + '</span>';
    }
    this.el.querySelector('.cal-grid').innerHTML = cells;
    // the special dates, always shown with how long until they come round
    this.el.querySelector('.cal-notes').innerHTML = this.dates.map(x => {
      const when = CalendarView.next(x);
      const date = when.toLocaleDateString('en', { month: 'short', day: 'numeric' });
      return `<p class="cal-note"><b>${esc(date)}</b> ${esc(Room.pick(x.note, this.mood))} <span>${esc(CalendarView.countdown(CalendarView.daysUntil(when)))}</span></p>`;
    }).join('');
  }
}
