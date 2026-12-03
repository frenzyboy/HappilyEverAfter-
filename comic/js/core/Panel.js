/* One comic panel: an optional short narration box over a Scene drawing.
   Keep narration to scene-setting ("That night…", "3 hours later…"):
   the characters tell the story through the scene itself. */
class Panel {
  constructor({ scene: SceneClass, narration = '', alt }) {
    this.scene = new SceneClass();
    this.narration = narration;
    this.alt = alt;
  }

  /** enter: 'left' | 'right' | 'zoom' — how the panel slides in when scrolled to. */
  render(enter = 'zoom') {
    const box = this.narration ? `<figcaption>${Svg.esc(this.narration)}</figcaption>` : '';
    return `<figure class="panel enter-${enter}">${box}<div class="art">${this.scene.render(this.alt)}</div></figure>`;
  }
}
