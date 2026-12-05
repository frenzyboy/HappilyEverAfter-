/* The first page: a closed book with a sticky note on it.
   Clicking "Open the book" (or the cover) swings the cover open, then turns to the first page. */
class BookCover {
  /**
   * @param {object} cfg
   * @param {string} cfg.title, cfg.subtitle, cfg.byline
   * @param {string} cfg.note        the sticky note's text
   * @param {Function} cfg.art       Scene class drawn on the cover
   * @param {string} cfg.firstPart   title of Part 1, shown on the first inside page
   * @param {string} cfg.insideKicker small label above it (default "Part 1")
   * @param {string} cfg.theme       optional cover colour theme: adds .cover-<theme> (css/cover.css)
   */
  constructor({ title, subtitle, byline = '', note = '', art, firstPart = '', insideKicker = 'Part 1', theme = '' }) {
    this.title = title;
    this.subtitle = subtitle;
    this.byline = byline;
    this.note = note;
    this.art = art ? new art() : null;
    this.firstPart = firstPart;
    this.insideKicker = insideKicker;
    this.theme = theme;
  }

  render() {
    const esc = Svg.esc;
    const art = this.art ? `<div class="cover-art">${this.art.render(`Cover: ${this.title}`)}</div>` : '';
    const note = this.note ? `<aside class="sticky-note" role="note">${esc(this.note)}</aside>` : '';
    return `<header class="cover-page mood-3${this.theme ? ` cover-${this.theme}` : ''}">
      <div class="book-wrap">
        <div class="book" id="book">
          <div class="book-pages" aria-hidden="true">
            <small>${esc(this.insideKicker)}</small><strong>${esc(this.firstPart)}</strong><span>→</span>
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
      <p class="cover-hint">or swipe / use the → key</p>
    </header>`;
  }

  /** Wire up the open interaction after the markup is in the page. onOpen: turn to the first page. */
  bind(root, onOpen) {
    const book = root.querySelector('#book');
    const button = root.querySelector('.open-book');
    if (!book || !button) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const open = () => {
      const wasOpen = book.classList.contains('open');
      book.classList.add('open');
      button.textContent = 'Start reading →';
      setTimeout(onOpen, wasOpen || reduce ? 0 : 1000);
    };
    button.addEventListener('click', open);
    book.querySelector('.book-cover').addEventListener('click', open);
    this.close = () => { book.classList.remove('open'); button.textContent = 'Open the book'; };
  }

  /** Shut the book again (replaced in bind once the markup exists). */
  close() {}
}
