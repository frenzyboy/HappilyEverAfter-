/* One part of the story: its pages (each one a slide) and its full prose,
   which opens in a dialog from the button under the part's last page. */
class Part {
  /** cfg.pages: page configs (see Page). Older parts may give cfg.panels instead: one page, two panels a row. */
  /** cfg.label: how the part is named ("Part 3" by default; the apology book uses "Chapter 0").
      cfg.readLabel: text of the button that opens fullText (no button when fullText is empty).
      cfg.proseLabel / cfg.proseTitle: the heading of that text, if not the part's own. */
  constructor({ number, title, mood = 1, pages, panels, fullText = [], label, readLabel, proseLabel, proseTitle }) {
    this.number = number;
    this.label = label ?? `Part ${number}`;
    this.readLabel = readLabel ?? `Read ${this.label} in full`;
    this.proseLabel = proseLabel ?? this.label;
    this.proseTitle = proseTitle ?? title;
    this.title = title;
    this.mood = mood;
    this.pages = (pages || [{ panels }]).map(p => new Page({ mood, ...p }));
    this.fullText = fullText;
  }

  /** Slides for every page, numbered from `first`. */
  render(first) {
    return this.pages.map((page, i) =>
      page.render({ number: first + i, part: this, proseButton: this.fullText.length > 0 && i === this.pages.length - 1 })).join('');
  }

  proseHtml() {
    return `<h2><small>${Svg.esc(this.proseLabel)}</small>${Svg.esc(this.proseTitle)}</h2>`
      + this.fullText.map(t => `<p>${Svg.esc(t)}</p>`).join('');
  }
}
