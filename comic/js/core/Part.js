/* One part of the story: heading, panel grid, and the full prose in a <details>. */
class Part {
  constructor({ number, title, mood, panels, fullText }) {
    this.number = number;
    this.title = title;
    this.mood = mood;
    this.panels = panels.map(p => new Panel(p));
    this.fullText = fullText;
  }

  render() {
    const esc = Svg.esc;
    return `<section class="part mood-${this.mood}" id="part-${this.number}">`
      + `<h2><small>Part ${this.number}</small>${esc(this.title)}</h2>`
      + `<div class="grid">${this.panels.map(p => p.render()).join('')}</div>`
      + `<details class="full"><summary>Read Part ${this.number} in full</summary>`
      + this.fullText.map(t => `<p>${esc(t)}</p>`).join('')
      + '</details></section>';
  }
}
