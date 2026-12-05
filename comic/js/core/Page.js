/* One comic page: rows of panels laid out like a printed page, shown as one slide.
   Panels in a row share a height and keep their scene's proportions, so a row's
   widths follow its scenes' canvas sizes. A row can also be a caption band
   ({ band: ['Work.', 'Play.'] }: one column per string) running across the page.
   On phones the page reflows into a column (reader.css). */
class Page {
  static W = 1000;       // page width in layout units
  static GAP = 14;       // gutter between panels
  static MARGIN = 18;    // paper margin
  static MAX_ROW = 360;  // a lone panel stops growing at this height (title pages don't)
  static BAND = 54;      // caption band height

  /**
   * @param {object} cfg
   * @param {string} cfg.layout  'rows' (default) or 'title' (one big opening panel)
   * @param {Array}  cfg.rows    [[panelCfg, …], { band }, …]
   * @param {Array}  cfg.panels  shorthand: panels two to a row
   * @param {number} cfg.mood    colour mood for the whole page
   * @param {number} cfg.step    ms between panels appearing on this page (default Reader.STEP); busy montages go faster
   */
  constructor({ layout = 'rows', rows, panels = [], mood = 1, step }) {
    this.layout = layout;
    this.mood = mood;
    this.step = step;
    if (!rows) rows = layout === 'title' ? [panels] : Page.#pairs(panels);
    this.rows = rows.map(r => Array.isArray(r) ? r.map(p => new Panel(p)) : r);
  }

  static #pairs(list) {
    const rows = [];
    for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));
    return rows;
  }

  static boxStyle(box) {
    if (!box) return '';
    const pct = v => `${(+v).toFixed(3)}%`;
    return `left:${pct(box.left)};top:${pct(box.top)};width:${pct(box.width)};height:${pct(box.height)};`;
  }

  /** Positions of every row item in layout units, and the page height. */
  #measure() {
    const { W, GAP, MARGIN, MAX_ROW, BAND } = Page;
    const items = [];
    let y = MARGIN;
    for (const row of this.rows) {
      if (!Array.isArray(row)) {
        items.push({ band: row.band, x: MARGIN, y, w: W - 2 * MARGIN, h: BAND });
        y += BAND + GAP;
        continue;
      }
      const inner = W - 2 * MARGIN - GAP * (row.length - 1);
      const sum = row.reduce((s, p) => s + p.aspect, 0);
      let h = inner / sum;
      if (this.layout !== 'title') h = Math.min(h, MAX_ROW);
      let x = (W - (sum * h + GAP * (row.length - 1))) / 2;
      // on phones, narrow panels of a busy row pair up two abreast — only with a narrow neighbour
      const narrow = i => row[i] && row[i].aspect < 1.3;
      row.forEach((panel, i) => {
        const small = row.length >= 3 && narrow(i) && (narrow(i - 1) || narrow(i + 1));
        items.push({ panel, x, y, w: panel.aspect * h, h, small });
        x += panel.aspect * h + GAP;
      });
      y += h + GAP;
    }
    return { items, H: y - GAP + MARGIN };
  }

  /** Panels slide in from alternating sides; a lone last panel zooms in. */
  static enterFor(i, count) {
    if (i === count - 1 && count % 2 === 1) return 'zoom';
    return i % 2 === 0 ? 'left' : 'right';
  }

  /** The page as a reader slide. */
  render({ number, part, proseButton = false }) {
    const { W } = Page;
    const { items, H } = this.#measure();
    const panels = items.filter(it => it.panel).length;
    let k = 0;
    const html = items.map(it => {
      const box = { left: it.x / W * 100, top: it.y / H * 100, width: it.w / W * 100, height: it.h / H * 100 };
      if (it.band) {
        const cols = [].concat(it.band);
        return `<p class="band" data-sound="tick" style="${Page.boxStyle(box)}--n:${cols.length}">${cols.map(t => `<span>${Svg.esc(t)}</span>`).join('')}</p>`;
      }
      return it.panel.render({ box, enter: Page.enterFor(k++, panels), small: it.small });
    }).join('');
    const prose = proseButton
      ? `<button class="prose-btn" type="button" data-part="${part.number}">${Svg.esc(part.readLabel)}</button>` : '';
    return `<section class="slide page mood-${this.mood}${this.layout === 'title' ? ' title-page' : ''}" id="page-${number}" aria-label="Page ${number}"${this.step ? ` data-step="${+this.step}"` : ''}>`
      + `<header class="slide-head"><span>${Svg.esc(part.label)} · ${Svg.esc(part.title)}</span><span>Page ${number}</span></header>`
      + `<div class="sheet" style="--ar:${(W / H).toFixed(4)}">${html}</div>${prose}</section>`;
  }
}
