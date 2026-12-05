/* The kitchen door in Gab's room: the round door button under the room's › opens it (Room), and you feed the cats.
   The drawing is FeedingScene (js/scenes/apology/room/feeding.js); this overlay plays it by classes:
   "Feed" → .feeding (the bag tips, kibble falls, the door opens, the cats run to their bowls)
   → .eating (nom nom, hearts, a purr) → "Feed them again" starts over. Clicking a cat pets it. */
class CatFeeder extends RoomOverlay {
  /** pets: [{ name, coat }] */
  constructor(pets = []) {
    super();
    this.pets = pets;
    this.timers = [];
  }

  get names() { return this.pets.map(p => p.name).join(' & ') || 'the cats'; }

  render() {
    return `<div class="room-overlay feeder" hidden role="dialog" aria-label="The kitchen door: feed ${Svg.esc(this.names)}">
      <div class="feed-card">
        <div class="feed-art"></div>
        <p class="feed-line" aria-live="polite"></p>
        <div class="feed-bar">
          <button type="button" class="feed-go"></button>
          <button type="button" class="feed-close" data-close>✕ Close</button>
        </div>
      </div>
    </div>`;
  }

  /** sound: the reader's Sound. */
  bind(root, { sound } = {}) {
    this.sound = sound;
    this.attach(root.querySelector('.feeder'));
    this.art = this.el.querySelector('.feed-art');
    this.line = this.el.querySelector('.feed-line');
    this.go = this.el.querySelector('.feed-go');
    this.go.addEventListener('click', () => this.feed());
    this.art.addEventListener('click', e => this.#pet(e.target.closest('[data-act="cat"]')));
    this.art.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-act="cat"]')) { e.preventDefault(); this.#pet(e.target); }
    });
  }

  /** Open from the door button, drawn in the room's mood and day/night now. */
  open(from, { mood, night }) {
    this.art.innerHTML = new FeedingScene({ mood, night, pets: this.pets }).render(FeedingScene.alt);
    this.#reset();
    this.reveal(from, this.el.querySelector('.feed-card'));
    this.go.focus({ preventScroll: true });
  }

  feed() {
    const later = (ms, fn) => this.timers.push(setTimeout(fn, this.reduce ? 0 : ms));
    if (this.el.classList.contains('feeding')) { this.#reset(); later(500, () => this.feed()); return; }   // "Feed them again"

    this.el.classList.add('feeding');
    this.go.disabled = true;
    this.line.textContent = 'Shake, shake…';
    this.sound?.play('kibble');
    later(700, () => this.sound?.play('creak'));
    later(1300, () => { this.sound?.play('meow'); this.line.textContent = `Here come ${this.names}!`; });
    later(2600, () => {
      this.el.classList.add('eating');
      this.sound?.play('purr');
      this.line.textContent = `${this.names} are eating. Happy cats ♥`;
      this.go.textContent = 'Feed them again';
      this.go.disabled = false;
    });
  }

  close(animate) {
    super.close(animate);
    this.#clear();
  }

  #clear() { this.timers.forEach(clearTimeout); this.timers = []; }

  #reset() {
    this.#clear();
    this.el.classList.remove('feeding', 'eating');
    this.go.disabled = false;
    this.go.textContent = `Feed ${this.names} 🐟`;
    this.line.textContent = `${this.names} are waiting behind the kitchen door.`;
  }

  #pet(el) {
    if (!el || el.classList.contains('awake')) return;
    el.classList.add('awake');
    this.sound?.play('meow');
    setTimeout(() => this.sound?.play('purr'), 650);
    setTimeout(() => el.classList.remove('awake'), 2200);
  }
}
