/* One comic panel: a caption over a Scene drawing. */
class Panel {
  constructor({ scene: SceneClass, caption, alt }) {
    this.scene = new SceneClass();
    this.caption = caption;
    this.alt = alt;
  }

  render() {
    return `<figure class="panel"><figcaption>${Svg.esc(this.caption)}</figcaption>`
      + `<div class="art">${this.scene.render(this.alt)}</div></figure>`;
  }
}
