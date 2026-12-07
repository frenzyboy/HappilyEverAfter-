/* Hannah's room, the front wall: her little stage. A round rug with the microphone on its stand and a ring light,
   fairy lights and a "Sing your heart out ♪" sign over it, a karaoke speaker each side (lyrics scrolling on the left one),
   pink headphones on a hook, song books, a framed record and an ON AIR light that glows when the lights are on. */
class HannahStageWall extends HannahWallScene {
  static label = 'Stage';
  static focus = [225, 875];   // phones: the whole stage, speakers to ON AIR, as on a computer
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
    // the whole stage sits between x 225 and 875 (its phone view), the speakers close in at the rug's sides;
    // plants and the song books fill the wide (desktop) sides
    return [
      this.herShell(c, [[110, 120, 8], [430, 250, -10], [690, 250, 12], [990, 130, -6]]),
      this.fairy(250, 850, 46),
      this.vinyl(318, 128, c),
      this.sign(550, 190, 'Sing your heart out ♪', c),
      this.#onAir(782, 128),
      this.headphones(178, 236, c),
      this.songBooks(120, c),
      this.plant(70, c),
      this.speaker(250, c),
      this.stage(510, c),
      this.speaker(720, c, { lyrics: false }),
      this.plant(1010, c),
      this.nightVeil()
    ].join('');
  }
}
