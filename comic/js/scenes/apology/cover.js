/* Apology book cover: Gab, head down, holding out a heart with a plaster on it. */

class ApologyCoverScene extends Scene {
  static sound = 'none';
  draw() {
    return [
      this.person('gab', { x: 40, y: 96, scale: 1.3, rotate: -4, face: 'sad', anim: 'sigh' }),
      // the heart he's offering, mended with a plaster
      this.anim('float', this.mendedHeart(280, 100, 3.6), { dur: 3 }),
      this.animated('spark', 'twinkle', [
        { x: 236, y: 70, scale: 0.5 }, { x: 330, y: 84, scale: 0.6 }, { x: 318, y: 186, scale: 0.45 }
      ], { step: 0.6 })
    ].join('');
  }
}
