/* The whole comic as a row of slides: (room,) book cover, every page of every part, the ending.
   Reader turns the pages; the full prose of each part opens in a dialog. */
class ComicBook {
  /** options.credit: library attribution shown on the ending; avatars: the AvatarLibrary (to redraw the room's people). */
  constructor(story, root, { credit = '', avatars = null } = {}) {
    this.story = story;
    this.root = root;
    this.credit = credit;
    this.avatars = avatars;
    this.parts = story.parts.map(p => new Part(p));
    this.cover = new BookCover({
      title: story.title,
      subtitle: story.subtitle,
      firstPart: story.parts[0]?.title,
      ...story.cover   // may override firstPart / insideKicker (e.g. the apology book)
    });
    this.room = story.room ? new Room(story.room) : null;   // optional front page before the cover
  }

  render() {
    SharedDefs.install();
    let page = 1;
    const pages = this.parts.map(part => {
      const html = part.render(page);
      page += part.pages.length;
      return html;
    }).join('');
    this.root.classList.add('reader');
    const room = this.room ? `<section class="slide room-slide mood-${this.room.mood}" id="room" data-label="Gab's room" data-lock>${this.room.render()}</section>` : '';
    this.root.innerHTML = room
      + `<section class="slide cover-slide" id="cover" data-label="Cover">${this.cover.render()}</section>`
      + pages + this.#ending();
    this.reader = new Reader(this.root);
    this.room?.bind(this.root, {
      onRead: () => this.reader.goTo('cover', false),
      sound: this.reader.sound,
      redraw: el => this.avatars?.upgrade(el),
      onSound: () => this.reader.showSound()
    });
    // the room remembers how far she got: reaching the ending (and opening the surprise) warms it up
    this.root.addEventListener('slidechange', e => {
      if (e.detail.id === 'end') Room.advance(1);
      if (e.detail.id === 'room') this.room?.refresh();
    });
    this.cover.bind(this.root, () => this.reader.goTo('page-1'));
    this.#bindProse();
    this.#bindSurprise();
    this.#bindActions();
  }

  #ending() {
    const { kicker, line } = this.story.ending;
    const credit = this.credit ? `<small class="credit">${Svg.esc(this.credit)}</small>` : '';
    return `<section class="slide ending-slide" id="end" data-label="The end… for now">`
      + `<footer class="end">${this.#surprise()}<p>${Svg.esc(kicker)}</p><h2>${Svg.esc(line)}</h2>${this.#actions()}${credit}</footer></section>`;
  }

  /** story.ending.actions: buttons to read again from the cover, or go back to the room. */
  #actions() {
    if (!this.story.ending.actions) return '';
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
    document.body.insertAdjacentHTML('beforeend',
      '<dialog class="prose"><form method="dialog"><button class="prose-close" aria-label="Close">✕</button></form><div class="prose-body"></div></dialog>');
    const dialog = document.querySelector('dialog.prose');
    const body = dialog.querySelector('.prose-body');
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    this.root.querySelectorAll('.prose-btn').forEach(btn => btn.addEventListener('click', () => {
      body.innerHTML = this.parts.find(p => p.number === +btn.dataset.part).proseHtml();
      dialog.showModal();
    }));
  }
}
