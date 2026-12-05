/* The book viewer in Gab's room: a book zooms off the shelf (or out of the computer's "Our Story" folder)
   into a big cover; ‹ › (or ← →) flip between the titled books. A readable book (open: true) has
   "Open this book →"; a locked one shows blurred, with its note. Used by Room. */
class BookViewer extends RoomOverlay {
  /** books: the titled books, in shelf order: [{ title, subtitle?, color, art?, open?, locked?, note?, lockedLine? }] */
  constructor(books) {
    super();
    this.books = books;
  }

  render() {
    const esc = Svg.esc;
    const many = this.books.length > 1;
    const items = this.books.map((b, k) => {
      const art = b.art ? `<div class="vbook-art">${new b.art().render(`Cover of ${b.title}`)}</div>` : '';
      const action = b.open
        ? `<button class="v-read" type="button" data-book="${esc(b.book || '')}">Open this book →</button>`
        : `<p class="v-locked">${esc(b.lockedLine || 'Not ready to read yet.')}</p>`;
      return `<figure class="v-item" data-i="${k}" hidden>
        <div class="vbook${b.locked ? ' blurred' : ''}" style="--c:${b.color}">
          <div class="vbook-face"><small>${esc(b.subtitle || '')}</small><strong>${esc(b.title)}</strong>${art}</div>
          ${b.locked && b.note ? `<p class="v-blur-note">${esc(b.note)}</p>` : ''}
        </div>
        ${action}
      </figure>`;
    }).join('');
    return `<div class="viewer room-overlay mood-3" role="dialog" aria-modal="true" aria-label="A book from the shelf" hidden>
      <button class="v-close" type="button" data-close>✕ Back to the room</button>
      ${many ? '<button class="v-prev" type="button" aria-label="Previous book">‹</button>' : ''}
      <div class="v-stage">${items}</div>
      ${many ? '<button class="v-next" type="button" aria-label="Next book">›</button>' : ''}
    </div>`;
  }

  /** onRead(key): open a readable book (its room book's `book` key: which book to show) and turn to its cover. */
  bind(root, onRead) {
    this.attach(root.querySelector('.viewer'), { ArrowLeft: () => this.flip(-1), ArrowRight: () => this.flip(1) });
    this.items = [...this.el.querySelectorAll('.v-item')];
    this.el.querySelector('.v-prev')?.addEventListener('click', () => this.flip(-1));
    this.el.querySelector('.v-next')?.addEventListener('click', () => this.flip(1));
    this.el.querySelectorAll('.v-read').forEach(btn => btn.addEventListener('click', () => {
      onRead(btn.dataset.book);
      setTimeout(() => this.close(false), 600);   // tidy the room once it's off screen
    }));
  }

  /** Show book k; from: the element it zooms out of (a spine on the shelf, a file icon). */
  open(k, from) {
    this.el.hidden = false;
    this.#show(k);
    const book = this.items[k].querySelector('.vbook');
    if (!this.reduce && from && book.animate) {
      const a = from.getBoundingClientRect(), b = book.getBoundingClientRect();
      const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
      book.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${a.width / b.width}, ${a.height / b.height})` },
        { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 30}px) rotate(-6deg) scale(.6)`, offset: 0.45 },
        { transform: 'none' }
      ], { duration: 850, easing: 'cubic-bezier(.5, 0, .2, 1)' });
      this.el.animate([{ backgroundColor: 'rgba(10, 8, 14, 0)' }, { backgroundColor: 'rgba(10, 8, 14, .86)' }], { duration: 500 });
    }
    this.el.querySelector('.v-close').focus({ preventScroll: true });
  }

  /** Next / previous book (wraps round). */
  flip(dir) {
    const k = (this.current + dir + this.items.length) % this.items.length;
    this.#show(k);
    const book = this.items[k];
    if (!this.reduce && book.animate) {
      book.animate([{ opacity: 0, transform: `translateX(${dir * 80}px) rotate(${dir * 4}deg)` }, { opacity: 1, transform: 'none' }],
        { duration: 420, easing: 'cubic-bezier(.2, 1, .4, 1)' });
    }
  }

  #show(k) {
    this.current = k;
    this.items.forEach((el, i) => { el.hidden = i !== k; });
  }
}
