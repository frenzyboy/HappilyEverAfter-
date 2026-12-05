/* Cover art: Gab and Hannah facing each other, a question hanging between them. */

class CoverScene extends Scene {
  static sound = 'none';
  draw() {
    return [
      this.person('gab', { x: 34, y: 96, scale: 1.3, face: 'smile', blush: true, anim: 'bob' }),
      this.person('hannah', { x: 236, y: 96, scale: 1.3, face: 'smile', blush: true, anim: 'bob', animDelay: 0.6 }),
      // a heart with a question mark: is it love?
      this.anim('pulse', this.use('heart', { x: 200, y: 92, scale: 3.4 }), { dur: 1.4 }),
      this.text(200, 132, '?', { size: 30, display: true, fill: '#fff', anchor: 'middle' }),
      this.animated('spark', 'twinkle', [
        { x: 150, y: 60, scale: 0.7 }, { x: 252, y: 54, scale: 0.6 }, { x: 196, y: 30, scale: 0.8 }, { x: 140, y: 170, scale: 0.5 }
      ], { step: 0.45 })
    ].join('');
  }
}
