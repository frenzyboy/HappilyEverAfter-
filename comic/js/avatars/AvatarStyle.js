/* Base class for a DiceBear avatar style.
   A subclass names its npm package, maps the comic's face names to the style's
   own options, and turns a Character's look into DiceBear options.
   To try another style: write a subclass and pass it to AvatarLibrary in main.js. */
class AvatarStyle {
  /**
   * @param {object} cfg
   * @param {string} cfg.id          key into Character.looks
   * @param {string} cfg.pkg         npm package under @dicebear/
   * @param {string} cfg.credit      shown in the page footer (required for CC BY styles)
   * @param {object} cfg.placement   where the avatar sits in the 100×120 bust box: { x, y, size }
   * @param {string} cfg.extras      transform that lines headphones/blush up with this style's face
   * @param {boolean} cfg.torso      style draws a head only: put the hand-drawn torso (#torso-<who>) under it
   * @param {boolean} cfg.nativeBlush style has its own blush: use it instead of the #blush overlay
   */
  constructor({ id, pkg, credit, placement, extras = '', torso = false, nativeBlush = false }) {
    this.id = id;
    this.pkg = pkg;
    this.credit = credit;
    this.placement = placement;
    this.extras = extras;
    this.torso = torso;
    this.nativeBlush = nativeBlush;
  }

  /** face name ('neutral', 'smile', …) → style options. */
  expression(face) {
    throw new Error(`${this.constructor.name} must implement expression()`);
  }

  /**
   * Full DiceBear options for one character, face and mood.
   * color(cssVar) returns hex without '#'. flags: { blush }.
   */
  options(character, face, color, flags) {
    throw new Error(`${this.constructor.name} must implement options()`);
  }
}
