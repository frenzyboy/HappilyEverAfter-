/* Hannah's room, the front wall: her little stage. A round rug with the microphone on its stand and a ring light,
   fairy lights and a "Sing your heart out ♪" sign over it, a karaoke speaker each side (lyrics scrolling on the left one),
   pink headphones on a hook, song books, a framed record and an ON AIR light that glows when the lights are on. */
class HannahStageWall extends HannahWallScene {
  static label = 'Stage';
  static focus = [300, 820];   // phones: the mic, the ring light and the sign
  static alt = "Hannah's stage: a microphone on a stand and a ring light on a round rug, karaoke speakers, "
    + 'pink headphones, a framed record and a sign that says "Sing your heart out".';

  #onAir(x, y) {
    const on = this.lit;
    return (on ? this.softGlow(x, y, 70, 'onair', { opacity: 0.45 }) : '')
      + `<rect x="${x - 54}" y="${y - 20}" width="108" height="40" rx="8" fill="${on ? '#ff3b4f' : '#6a3a40'}" stroke="#111" stroke-width="2"/>`
      + this.text(x, y + 9, 'ON AIR', { size: 24, display: true, fill: on ? '#fff' : '#b9a0a4', anchor: 'middle', spacing: 2 });
  }

  draw() {
    const c = this.colors;
    return [
      this.herShell(c, [[330, 236, -10], [700, 200, 12], [300, 70, 8], [880, 250, -6]]),
      this.fairy(330, 870, 46),
      this.vinyl(150, 130, c),
      this.sign(560, 190, 'Sing your heart out ♪', c),
      this.#onAir(945, 120),
      this.headphones(256, 236, c),
      this.speaker(70, c),
      this.songBooks(214, c),
      this.stage(500, c),
      this.speaker(880, c, { lyrics: false }),
      this.nightVeil()
    ].join('');
  }
}
