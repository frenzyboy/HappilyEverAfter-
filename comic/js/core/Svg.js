/* Small static helpers for building SVG markup strings. */
class Svg {
  static BEZEL = '#16181d';

  /** Escape text before it goes into markup. */
  static esc(value) {
    return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /** translate → rotate → scale, skipping parts that do nothing. */
  static transform({ x = 0, y = 0, rotate = 0, scale = 1 } = {}) {
    let t = `translate(${x},${y})`;
    if (rotate) t += ` rotate(${rotate})`;
    if (scale !== 1) t += ` scale(${scale})`;
    return t;
  }

  /** A paint value is either a colour ('#fff', 'rgb(..)') or one of the mood classes in comic.css ('wall', 'accent'…). */
  static paint(value) {
    return /^(#|rgb|none)/.test(value) ? `fill="${value}"` : `class="${value}"`;
  }
}
