/* One part of the story: heading, panel grid, and the full prose in a <details>. */
class Part {
  constructor({ number, title, mood, panels, fullText }) {
    this.number = number;
    this.title = title;
    this.mood = mood;
    this.panels = panels.map(p => new Panel(p));
    this.fullText = fullText;
  }

  /** Panels slide in from alternating sides; a lone last panel zooms in. */
  static enterFor(i, count) {
    if (i === count - 1 && count % 2 === 1) return 'zoom';
    return i % 2 === 0 ? 'left' : 'right';
  }

  render() {
    const esc = Svg.esc;
    return `<section class="part mood-${this.mood}" id="part-${this.number}">`
      + `<h2><small>Part ${this.number}</small>${esc(this.title)}</h2>`
      + `<div class="grid">${this.panels.map((p, i) => p.render(Part.enterFor(i, this.panels.length))).join('')}</div>`
      + `<details class="full"><summary>Read Part ${this.number} in full</summary>`
      + this.fullText.map(t => `<p>${esc(t)}</p>`).join('')
      + '</details></section>';
  }
}
