/* A real photo, zoomed up out of the thing clicked in the room (the frame on the shelf): a big framed print
   with its caption, and ‹ › (or ←/→) when there are several. Used by Room.
   open(from, photos, i, { title }): photos [{ src, caption? }]; with a title it's the photo album (the shelf's
   "Hannah's Photos"): leather covers, a cream page with photo corners, the title on top. */
class PhotoView extends RoomOverlay {
  render() {
    return `<div class="photoview room-overlay" role="dialog" aria-modal="true" aria-label="A photo" hidden>
      <figure class="pv-frame">
        <h2 class="pv-title" hidden></h2>
        <img class="pv-img" alt="">
        <figcaption class="pv-cap"></figcaption>
        <button class="pv-prev" type="button" aria-label="Previous photo">‹</button>
        <button class="pv-next" type="button" aria-label="Next photo">›</button>
      </figure>
      <button class="pv-close" type="button" data-close>✕ Back to the room</button>
    </div>`;
  }

  bind(root) {
    this.attach(root.querySelector('.photoview'), { ArrowLeft: () => this.flip(-1), ArrowRight: () => this.flip(1) });
    this.img = this.el.querySelector('.pv-img');
    this.el.querySelector('.pv-prev').addEventListener('click', () => this.flip(-1));
    this.el.querySelector('.pv-next').addEventListener('click', () => this.flip(1));
    // a file that isn't in this copy (the published one has no photos)
    this.img.addEventListener('error', () => { this.el.classList.add('missing'); this.el.querySelector('.pv-cap').textContent = 'This photo isn\'t here.'; });
  }

  open(from, photos = [], i = 0, { title = '' } = {}) {
    this.photos = photos;
    this.i = i;
    this.el.classList.toggle('album', !!title);
    const h = this.el.querySelector('.pv-title');
    h.textContent = title;
    h.hidden = !title;
    this.el.setAttribute('aria-label', title || 'A photo');
    this.#show();
    this.reveal(from, this.el.querySelector('.pv-frame'));
    this.el.querySelector('.pv-close').focus({ preventScroll: true });
  }

  flip(dir) {
    if (this.photos.length < 2) return;
    this.i = (this.i + dir + this.photos.length) % this.photos.length;
    this.#show();
  }

  #show() {
    const p = this.photos[this.i] || {}, many = this.photos.length > 1;
    this.el.classList.remove('missing');
    this.img.src = encodeURI(p.src || '');
    if (!this.reduce && this.img.animate && this.el.classList.contains('album') && !this.el.hidden)
      this.img.animate([{ opacity: 0, transform: 'rotateY(-25deg) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'ease-out' });   // a page turned
    this.img.alt = p.caption || 'Photo';
    this.el.querySelector('.pv-cap').textContent = [p.caption, many ? `${this.i + 1} / ${this.photos.length}` : ''].filter(Boolean).join('  ·  ');
    this.el.querySelectorAll('.pv-prev, .pv-next').forEach(b => { b.hidden = !many; });
  }
}
