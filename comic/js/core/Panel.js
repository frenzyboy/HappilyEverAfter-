/* One comic panel: a Scene drawing plus its caption boxes.
   Captions are Gab's inner voice / narration, lettered inside the art (Scene.captions).
   Dialogue, thoughts and sound effects belong to the scene itself. */
class Panel {
  /**
   * @param {object} cfg
   * @param {Function} cfg.scene  Scene subclass; cfg.args is passed to its constructor
   * @param {string} cfg.alt      what the panel shows, for screen readers
   * @param {Array} cfg.captions  strings or { text, at, delay, x, y }
   * @param {string} cfg.at       default caption position: 'top' | 'bottom'
   * @param {number} cfg.tilt     degrees: loosened panels once Hannah arrives
   * @param {number} cfg.mood     overrides the page's mood for this panel
   * @param {boolean} cfg.burst   lettering may spill over the panel border
   * @param {string} cfg.narration legacy single caption (older parts), lettered at the bottom
   */
  constructor({ scene: SceneClass, args, alt = '', captions = [], at = 'top', tilt = 0, mood, burst = false, narration, sound }) {
    this.scene = new SceneClass(args);
    this.sound = sound || SceneClass.sound; // cfg.sound overrides the scene's own (Sound.EFFECTS name)
    this.alt = alt;
    const list = narration ? [{ text: narration, at: 'bottom', delay: 0.3 }] : captions;
    this.captions = list.map(c => typeof c === 'string' ? { text: c, at } : { at, ...c });
    this.tilt = tilt;
    this.mood = mood;
    this.burst = burst;
  }

  /** Width ÷ height of the scene's canvas. */
  get aspect() {
    return this.scene.w / this.scene.h;
  }

  /**
   * box: position on the page in percent { left, top, width, height };
   * enter: 'left' | 'right' | 'zoom'; small: shares a phone row with another small panel.
   * On phones a tall narrow panel shows a little smaller (.narrow), and an extra-wide one
   * shows as stacked slices (.split) so its lettering stays readable.
   */
  render({ box, enter = 'zoom', small = false } = {}) {
    const cls = ['panel', `enter-${enter}`];
    if (small) cls.push('small');
    else if (this.aspect < 1.1) cls.push('narrow');
    const n = this.scene.slices;
    let phone = '';
    if (n > 1) {
      cls.push('split');
      phone = `<div class="art-split">${Array.from({ length: n }, (_, i) => this.scene.renderSlice(i, n, this.captions)).join('')}</div>`;
    }
    if (this.mood) cls.push(`mood-${this.mood}`);
    if (this.burst) cls.push('burst');
    const style = Page.boxStyle(box) + (this.tilt ? `--tilt:${this.tilt}deg;` : '');
    return `<figure class="${cls.join(' ')}" style="${style}" data-sound="${Svg.esc(this.sound)}">`
      + `<div class="art">${this.scene.render(this.alt, this.captions)}</div>${phone}</figure>`;
  }
}
