/* The whole comic as a row of slides: (room,) book cover, every page of every part, the ending.
   Reader turns the pages; the full prose of each part opens in a dialog.
   With a room, several books share the reader: the room stays the first slide, and picking a book on the shelf
   (room book { open: true, book: key }) swaps in that book's cover, pages and ending (openBook). */
class ComicBook {
  /**
   * story: the home book (the one with the room, shown first).
   * options.credit: library attribution shown on the ending; avatars: the AvatarLibrary (to redraw people);
   * library: { key: book } for the room's other books (e.g. { story: STORY }).
   */
  constructor(story, root, { credit = '', avatars = null, library = {} } = {}) {
    this.home = story;
    this.library = library;
    this.root = root;
    this.credit = credit;
    this.avatars = avatars;
    this.room = story.room ? new Room(story.room) : null;   // optional front page before the cover
    this.#use(story);
  }

  /** Make `story` the book on the slides after the room. */
  #use(story) {
    this.story = story;
    this.parts = story.parts.map(p => new Part(p));
    this.cover = new BookCover({
      title: story.title,
      subtitle: story.subtitle,
      firstPart: story.parts[0]?.title,
      ...story.cover   // may override firstPart / insideKicker (e.g. the apology book)
    });
  }

  /** The current book's slides: cover, its pages, the ending. */
  #bookSlides() {
    let page = 1;
    this.starts = [];   // each part's first page number
    const pages = this.parts.map(part => {
      this.starts.push(page);
      const html = part.render(page);
      page += part.pages.length;
      return html;
    }).join('');
    return `<section class="slide cover-slide" id="cover" data-label="Cover">${this.cover.render()}</section>` + pages + this.#ending();
  }

  render() {
    SharedDefs.install();
    this.root.classList.add('reader');
    const room = this.room ? `<section class="slide room-slide mood-${this.room.mood}" id="room" data-label="Gab's room" data-lock>${this.room.render()}</section>` : '';
    this.root.innerHTML = room + this.#bookSlides();
    this.reader = new Reader(this.root);
    this.room?.bind(this.root, {
      onRead: key => this.openBook(key),
      sound: this.reader.sound,
      redraw: el => this.avatars?.upgrade(el),
      onSound: () => this.reader.showSound()
    });
    // the room remembers how far she got in the apology book: reaching its ending (and opening the surprise) warms it up
    this.root.addEventListener('slidechange', e => {
      if (e.detail.id === 'end' && this.story === this.home) Room.advance(1);
      if (e.detail.id === 'room') this.room?.refresh();
    });
    this.#closeButton();
    this.#bindBook();
  }

  /** With a room: a ✕ in the corner of every book slide, to stop reading and go back to the room from any page. */
  #closeButton() {
    if (!this.room) return;
    document.body.insertAdjacentHTML('beforeend',
      '<button class="book-close" type="button" aria-label="Close the book" title="Close the book">✕</button>');
    document.querySelector('.book-close').addEventListener('click', () => {
      this.cover.close();
      this.reader.goTo('room', false);   // a jump, not a scroll back past every page
    });
  }

  #bindBook() {
    this.cover.bind(this.root, () => this.reader.goTo('page-1'));
    this.reader.setContents(this.#contents());
    this.#bindProse();
    this.#bindSurprise();
    this.#bindActions();
  }

  /** The list behind the reader's "Parts" button (story.contents: true): cover, every part, the ending. */
  #contents() {
    if (!this.story.contents) return [];
    return [
      { id: 'cover', label: 'Cover', title: this.story.title },
      ...this.parts.map((p, i) => ({ id: `page-${this.starts[i]}`, label: p.label, title: p.title })),
      { id: 'end', label: 'The end', title: this.story.ending.kicker }
    ];
  }

  /** Open a book from the room: key names one in the library (none: the home book). Lands on its closed cover. */
  openBook(key) {
    const story = (key && this.library[key]) || this.home;
    if (story !== this.story) {
      this.#use(story);
      this.root.querySelectorAll('.slide:not(#room)').forEach(s => s.remove());
      this.root.insertAdjacentHTML('beforeend', this.#bookSlides());
      this.reader.reload();
      this.#bindBook();
      this.avatars?.upgrade(this.root);
    }
    this.cover.close();
    this.reader.goTo('cover', false);
  }

  #ending() {
    const { kicker, line } = this.story.ending;
    const credit = this.credit ? `<small class="credit">${Svg.esc(this.credit)}</small>` : '';
    return `<section class="slide ending-slide" id="end" data-label="The end… for now">`
      + `<footer class="end">${this.#surprise()}<p>${Svg.esc(kicker)}</p><h2>${Svg.esc(line)}</h2>${this.#actions()}${credit}</footer></section>`;
  }

  /** Buttons to read again from the cover, or go back to the room (story.ending.actions, or always with a room). */
  #actions() {
    if (!this.story.ending.actions && !this.room) return '';
    const room = this.room ? '<button type="button" data-go="room">Back to the room</button>' : '';
    return `<nav class="end-actions" aria-label="What next"><button type="button" class="primary" data-go="cover">Read from the start</button>${room}</nav>`;
  }

  #bindActions() {
    this.root.querySelectorAll('.end-actions [data-go]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.dataset.go === 'cover') this.cover.close();
      this.reader.goTo(btn.dataset.go);
    }));
  }

  /** story.ending.surprise { button, note, message, wish: [lines], art, alt }: a gift above the ending that opens on a click. */
  #surprise() {
    const s = this.story.ending.surprise;
    if (!s) return '';
    const esc = Svg.esc;
    const art = s.art ? new s.art().render(s.alt || s.message || '') : '';
    return `<div class="surprise">
      <button class="gift-btn" type="button" aria-expanded="false"><span class="box" aria-hidden="true">🎁</span>${esc(s.button || 'A surprise for you')}</button>
      <div class="gift-open" hidden>
        <div class="gift-art">${s.note ? `<aside class="gift-note" role="note">${esc(s.note)}</aside>` : ''}${art}</div>
        ${s.message ? `<p class="gift-message">${esc(s.message)}</p>` : ''}
        ${s.wish ? `<p class="gift-wish">${s.wish.map(esc).join('<br>')}</p>` : ''}
      </div>
    </div>`;
  }

  /** Opening the gift: hide the button, show the note and bouquet (their animations start now). */
  #bindSurprise() {
    const btn = this.root.querySelector('.gift-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', 'true');
      btn.hidden = true;
      btn.nextElementSibling.hidden = false;
      Room.advance(2);
      this.reader.sound.play('sparkle');
    });
  }

  #bindProse() {
    let dialog = document.querySelector('dialog.prose');
    if (!dialog) {   // made once; the buttons are bound for each book
      document.body.insertAdjacentHTML('beforeend',
        '<dialog class="prose"><form method="dialog"><button class="prose-close" aria-label="Close">✕</button></form><div class="prose-body"></div></dialog>');
      dialog = document.querySelector('dialog.prose');
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    }
    const body = dialog.querySelector('.prose-body');
    this.root.querySelectorAll('.prose-btn').forEach(btn => btn.addEventListener('click', () => {
      body.innerHTML = this.parts.find(p => p.number === +btn.dataset.part).proseHtml();
      dialog.showModal();
    }));
  }
}
