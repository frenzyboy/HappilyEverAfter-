/* Hannah's camera: the little camera on her CD shelf (Desk wall, data-act="camera") zooms up into a big camera,
   her photos on its screen. ‹ ›, the ←/→ keys, a swipe on the screen or the shutter button step through them
   (a white flash and a click each time). photos: [{ src, caption? }] from STORY.room.hannah.camera.
   A photo whose file is missing (the published copy has no pictures) shows a note instead. */
class CameraView extends RoomOverlay {
  constructor(photos = []) {
    super();
    this.photos = photos.filter(p => p?.src);
    this.at = 0;
  }

  render() {
    return `<div class="room-overlay camview" hidden role="dialog" aria-label="Hannah's camera">
      <div class="cam">
        <div class="cam-top">
          <span class="cam-dial" aria-hidden="true"></span>
          <span class="cam-flashlamp" aria-hidden="true"></span>
          <button type="button" class="cam-shutter" aria-label="Next photo" title="Click!"></button>
        </div>
        <div class="cam-back">
          <div class="cam-screen">
            <img class="cam-photo" alt="">
            <p class="cam-empty" hidden>No photos in this copy</p>
            <span class="cam-hud" aria-hidden="true">▶ <b class="cam-num"></b></span>
            <div class="cam-flash" aria-hidden="true"></div>
          </div>
          <div class="cam-pad">
            <span class="cam-brand">HANNAH ♪</span>
            <div class="cam-dpad">
              <button type="button" data-step="-1" aria-label="Previous photo">‹</button>
              <button type="button" data-step="1" aria-label="Next photo">›</button>
            </div>
            <p class="cam-count" aria-live="polite"></p>
            <button type="button" class="cam-close" data-close>✕ Close</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  bind(root, { sound } = {}) {
    this.sound = sound;
    this.attach(root.querySelector('.camview'), { ArrowLeft: () => this.step(-1), ArrowRight: () => this.step(1) });
    this.img = this.el.querySelector('.cam-photo');
    this.empty = this.el.querySelector('.cam-empty');
    this.img.addEventListener('error', () => { this.img.hidden = true; this.empty.hidden = false; });
    this.img.addEventListener('load', () => { this.img.hidden = false; this.empty.hidden = true; });
    this.el.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => this.step(+b.dataset.step)));
    this.el.querySelector('.cam-shutter').addEventListener('click', () => this.step(1));
    const screen = this.el.querySelector('.cam-screen');
    let x0 = null;
    screen.addEventListener('pointerdown', e => { x0 = e.clientX; });
    screen.addEventListener('pointerup', e => {
      if (x0 !== null && Math.abs(e.clientX - x0) > 40) this.step(e.clientX < x0 ? 1 : -1);
      x0 = null;
    });
  }

  /** from: the camera drawn on the shelf. */
  open(from) {
    this.at = 0;
    this.#show(false);
    this.reveal(from, this.el.querySelector('.cam'));
    this.sound?.play('shutter');
    this.el.querySelector('[data-step="1"]').focus({ preventScroll: true });
  }

  step(d) {
    if (this.photos.length < 2) return;
    this.at = (this.at + d + this.photos.length) % this.photos.length;
    this.#show(true);
    this.sound?.play('shutter');
  }

  #show(flash) {
    const n = this.photos.length, p = this.photos[this.at];
    this.el.querySelector('.cam-count').textContent = n ? `${this.at + 1} / ${n}` : '0 / 0';
    this.el.querySelector('.cam-num').textContent = n ? `${this.at + 1}/${n}` : '';
    if (!p) { this.img.hidden = true; this.empty.hidden = false; return; }
    this.img.src = encodeURI(p.src);
    this.img.alt = p.caption || `Photo ${this.at + 1} of Hannah`;
    if (flash && !this.reduce) {
      const f = this.el.querySelector('.cam-flash');
      f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
    }
  }
}
