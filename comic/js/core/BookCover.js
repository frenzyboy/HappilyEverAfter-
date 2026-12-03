/* The first page: a closed book with a sticky note on it.
   Clicking "Open the book" (or the cover) swings the cover open, then scrolls to Part 1. */
class BookCover {
  /**
   * @param {object} cfg
   * @param {string} cfg.title, cfg.subtitle, cfg.byline
   * @param {string} cfg.note        the sticky note's text
   * @param {Function} cfg.art       Scene class drawn on the cover
   * @param {string} cfg.firstPart   title of Part 1, shown on the first inside page
   */
  constructor({ title, subtitle, byline = '', note = '', art, firstPart = '' }) {
    this.title = title;
    this.subtitle = subtitle;
    this.byline = byline;
    this.note = note;
    this.art = art ? new art() : null;
    this.firstPart = firstPart;
  }

  render() {
    const esc = Svg.esc;
    const art = this.art ? `<div class="cover-art">${this.art.render(`Cover: ${this.title}`)}</div>` : '';
    const note = this.note ? `<aside class="sticky-note" role="note">${esc(this.note)}</aside>` : '';
    return `<header class="cover-page mood-3">
      <div class="book-wrap">
        <div class="book" id="book">
          <div class="book-pages" aria-hidden="true">
            <small>Part 1</small><strong>${esc(this.firstPart)}</strong><span>↓</span>
          </div>
          <div class="book-cover" role="button" tabindex="-1" aria-label="Open the book">
            <small class="cover-kicker">${esc(this.subtitle)}</small>
            <h1>${esc(this.title)}</h1>
            ${art}
            <p class="cover-byline">${esc(this.byline)}</p>
          </div>
        </div>
        ${note}
      </div>
      <button class="open-book" type="button">Open the book</button>
      <p class="cover-hint">or just scroll ↓</p>
    </header>`;
  }

  /** Wire up the open interaction after the markup is in the page. */
  bind(root) {
    const book = root.querySelector('#book');
    const button = root.querySelector('.open-book');
    if (!book || !button) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const open = () => {
      const wasOpen = book.classList.contains('open');
      book.classList.add('open');
      button.textContent = 'Start reading ↓';
      const first = document.getElementById('part-1');
      if (first) setTimeout(() => first.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), wasOpen || reduce ? 0 : 1000);
    };
    button.addEventListener('click', open);
    book.querySelector('.book-cover').addEventListener('click', open);
  }
}
