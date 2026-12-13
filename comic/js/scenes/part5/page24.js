/* Part 5 · Caught — Page 24
   The next day, a call again. "Two years back, huh?" He owns up: her highlights, one after another. */

/** Their voice call: the phone on speaker, her name and the call timer. Page 25 extends it too. */
class CallScene extends Scene {
  static sound = 'chat';

  /** A phone on a call with Hannah, the timer running; sound waves when `waves`. */
  callPhone(x, y, w, h, { time = '00:05', waves = true } = {}) {
    const cx = x + w / 2;
    const wave = (d, delay) => this.anim('blink', `<path d="${d}"/>`, { delay, dur: 1 });
    return this.phone({ x, y, w, h, inset: 7, top: 12, bottom: 12, rx: 14, screen: 'her' })
      + `<circle cx="${cx}" cy="${y + h * 0.3}" r="${w * 0.24}" fill="#ffffff55"/>`
      + this.person('hannah', { x: cx - w * 0.2, y: y + h * 0.16, scale: w * 0.004, face: 'smile' })
      + this.text(cx, y + h * 0.6, 'Hannah', { size: w * 0.13, weight: 700, fill: '#fff', anchor: 'middle' })
      + this.text(cx, y + h * 0.71, time, { size: w * 0.1, fill: '#fff', anchor: 'middle', opacity: 0.85 })
      + `<circle cx="${cx}" cy="${y + h * 0.85}" r="${w * 0.1}" fill="#e0393e"/>`
      + (waves ? '<g fill="none" style="stroke:var(--accent)" stroke-width="3" stroke-linecap="round">'
        + wave(`M${x + w + 8} ${y + h * 0.3} q8 14 0 28`, 0) + wave(`M${x + w + 18} ${y + h * 0.26} q12 20 0 36`, 0.25) + '</g>' : '');
  }
}

class CallAgainScene extends CallScene {
  static sound = 'ring';
  draw() {
    return [
      this.bg(),
      '<rect x="250" y="20" width="110" height="70" rx="4" fill="#fff6d8" stroke="#e8c9a8" stroke-width="5"/>',
      '<rect y="226" width="400" height="34" class="floor"/>',
      this.bed(10, 196, 380, { paint: '#f7d7c4' }),
      // cross-legged on the bed, the phone on speaker in front of him
      this.person('gab', { x: 30, y: 74, scale: 1.25, face: 'wow', blush: true, anim: 'bob' }),
      this.callPhone(210, 96, 76, 136),
      this.sfx(300, 140, 'TUT… TUT…', { size: 18, color: '#a08070', rotate: -6, delay: 0.3, loop: 'blink' })
    ].join('');
  }
}

class TwoYearsBackScene extends CallScene {
  static sound = 'chat';
  draw() {
    return [
      this.bg('wall2'),
      this.callPhone(286, 120, 70, 124),
      // red to the ears, shaking
      this.person('gab', { x: 40, y: 104, scale: 1.3, face: 'wow', blush: true, anim: 'buzz' }),
      this.sfx(60, 60, '!!', { size: 30, rotate: -10, delay: 0.6 }),
      this.herSay(176, 18, 200, 'Soooo… two years back, huh? Hahaha!', { tail: [320, 120], pop: 0.4 })
    ].join('');
  }
}

class HighlightsScene extends CallScene {
  static sound = 'music';
  draw() {
    return [
      this.bg(),
      // laughing: he gives up
      this.person('gab', { x: 24, y: 112, scale: 1.25, face: 'laugh', blush: true, anim: 'laugh' }),
      this.callPhone(312, 150, 60, 104, { waves: false }),
      this.say(150, 14, 236, "Okay, okay! I'll be honest. Last night I played your covers from your Instagram highlights. One after another.", { size: 13, tail: [120, 120], pop: 0.4 }),
      this.animated('note', 'float', [{ x: 210, y: 150 }, { x: 260, y: 130, scale: 0.8 }, { x: 236, y: 190, scale: 0.7 }], { step: 0.6 })
    ].join('');
  }
}

class ReallyGoodScene extends CallScene {
  static sound = 'heart';
  static size = [260, 260];

  draw() {
    return [
      this.bg('wall2'),
      this.person('gab', { x: 50, y: 96, scale: 1.6, face: 'smile', blush: true }),
      this.say(20, 16, 220, "You're really good at that. I mean it.", { size: 15, tail: [120, 100], pop: 0.6 }),
      this.animated('spark', 'twinkle', [{ x: 30, y: 150 }, { x: 232, y: 130, scale: 0.8 }, { x: 220, y: 220, scale: 0.6 }], { step: 0.4 })
    ].join('');
  }
}
