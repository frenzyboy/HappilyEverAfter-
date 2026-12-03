/* Base class for a DiceBear avatar style.
   A subclass names its npm package, maps the comic's face names to the style's
   own options, and turns a Character's look into DiceBear options.
   To try another style: write a subclass and pass it to AvatarLibrary in main.js. */
class AvatarStyle {
  /**
   * @param {object} cfg
   * @param {string} cfg.id         key into Character.looks
   * @param {string} cfg.pkg        npm package under @dicebear/
   * @param {string} cfg.credit     shown in the page footer
   * @param {object} cfg.placement  where the avatar sits in the 100×120 bust box: { x, y, size }
   * @param {string} cfg.extras     transform that lines blush/headphones up with this style's face
   */
  constructor({ id, pkg, credit, placement, extras = '' }) {
    this.id = id;
    this.pkg = pkg;
    this.credit = credit;
    this.placement = placement;
    this.extras = extras;
  }

  /** face name ('neutral', 'smile', …) → style options. */
  expression(face) {
    throw new Error(`${this.constructor.name} must implement expression()`);
  }

  /** Full DiceBear options for one character, face and mood. color(cssVar) returns hex without '#'. */
  options(character, face, color) {
    throw new Error(`${this.constructor.name} must implement options()`);
  }
}
