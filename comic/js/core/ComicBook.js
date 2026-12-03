/* The whole comic: book cover, every part, and the ending. */
class ComicBook {
  /** options.credit: library attribution shown under the ending. */
  constructor(story, root, { credit = '' } = {}) {
    this.story = story;
    this.root = root;
    this.credit = credit;
    this.parts = story.parts.map(p => new Part(p));
    this.cover = new BookCover({
      title: story.title,
      subtitle: story.subtitle,
      firstPart: story.parts[0]?.title,
      ...story.cover
    });
  }

  render() {
    SharedDefs.install();
    this.root.innerHTML = this.cover.render() + this.parts.map(p => p.render()).join('') + this.#ending();
    this.cover.bind(this.root);
    this.#revealOnScroll();
  }

  #ending() {
    const { kicker, line } = this.story.ending;
    const credit = this.credit ? `<small class="credit">${Svg.esc(this.credit)}</small>` : '';
    return `<footer class="end"><p>${Svg.esc(kicker)}</p><h2>${Svg.esc(line)}</h2>${credit}</footer>`;
  }

  #revealOnScroll() {
    const panels = this.root.querySelectorAll('figure.panel');
    if (!('IntersectionObserver' in window)) {
      panels.forEach(p => p.classList.add('show'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('show'); observer.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    panels.forEach(p => observer.observe(p));
  }
}
