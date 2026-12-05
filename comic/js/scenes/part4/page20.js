/* Part 4 · Her Voice — Page 20
   REPLAY, REPLAY, REPLAY while the clock runs past 2 AM. A memory he kept to himself. A whisper to the ceiling. */

/** One replay strip: the wall clock and its time above the phone; her video ends, his thumb taps REPLAY. */
class ReplayScene extends InstaScene {
  static sound = 'click';
  static size = [160, 260];

  draw() {
    const { h = 12, m = 5, cover = 'mic', tap = false } = this.args;
    const time = `${h}:${String(m).padStart(2, '0')} AM`;
    return [
      this.bg('var(--night)'),
      this.clock(30, 30, 18, { h, m }),
      this.text(56, 36, time, { size: 15, display: true, fill: '#fff', spacing: 1 }),
      this.phone({ x: 14, y: 60, w: 132, h: 230, inset: 7, top: 14, bottom: 14, rx: 16, screen: '#fff' }),
      this.tile(21, 74, 118, cover, 88),
      '<rect x="21" y="162" width="118" height="4" fill="#ffc94d"/>',   // the video, played to the end
      this.anim('pulse', '<rect x="34" y="174" width="92" height="30" rx="15" fill="#4767a0"/>'
        + this.text(80, 194, '↻ REPLAY', { size: 13, weight: 700, fill: '#fff', anchor: 'middle' }), { delay: 0.4, dur: 1 }),
      this.anim('drop', '<path d="M70 300 L66 214 Q66 196 84 196 Q102 196 102 214 L110 300Z" style="fill:var(--skin)" stroke="#00000035" stroke-width="2"/>', { delay: 0.2, once: true }),
      tap ? this.sfx(122, 108, 'TAP.', { size: 22, color: '#ffc94d', rotate: 10, delay: 0.6 }) : ''
    ].join('');
  }
}

class StillListeningScene extends NightBedroomScene {
  static sound = 'music';
  draw() {
    return [
      this.room(),
      this.lying('calm'),
      // the phone on his chest, still playing her
      '<rect x="150" y="168" width="40" height="22" rx="5" fill="#16181d"/>',
      this.anim('glow', '<ellipse cx="170" cy="172" rx="50" ry="22" style="fill:var(--gold)" opacity=".3"/>'),
      this.animated('note', 'float', [{ x: 190, y: 150 }, { x: 230, y: 160, scale: 0.8 }, { x: 160, y: 140, scale: 0.7 }, { x: 260, y: 150, scale: 0.6 }], { step: 0.8 }),
      this.think(170, 26, 190, 'How is she this good?', { from: [110, 160], size: 15, delay: 0.9 })
    ].join('');
  }
}

class HairbrushFlashbackScene extends Scene {
  static sound = 'music';

  /** Young Gab with the hairbrush: singing (brush at his mouth) or caught (brush dropped to his chest). */
  kid(face, singing) {
    const [bx, by] = singing ? [176, 160] : [160, 226];
    return this.person('gab', { x: 92, y: 110, scale: 1.05, face, blush: !singing })
      + this.arm(196, 266, bx, by, { width: 14 })
      + `<g transform="translate(${bx},${by - 6}) rotate(${singing ? -20 : 10})"><rect x="-3" y="0" width="6" height="30" rx="3" fill="#7a4a2a"/>`
      + '<ellipse cx="0" cy="-6" rx="10" ry="13" fill="#5a3a22"/></g>';
  }

  draw() {
    const fade = this.uid('memory');
    return [
      // a memory: warm sepia, soft faded edges
      '<g style="filter:sepia(.55)">',
      this.bg(),
      '<rect y="230" width="400" height="30" class="floor"/>',
      '<rect x="30" y="40" width="50" height="66" fill="#8e99a8" stroke="#555" stroke-width="2"/>',
      this.use('note', { x: 55, y: 74, scale: 1.4 }),
      this.anim('out', this.kid('laugh', true)
        + this.animated('note', 'float', [{ x: 230, y: 110 }, { x: 260, y: 80, scale: 0.8 }, { x: 210, y: 70, scale: 0.7 }], { step: 0.4 }),
        { delay: 1.8, once: true }),
      this.anim('fade', this.kid('wow', false), { delay: 1.8, once: true }),
      // the door opens off-panel: a wedge of light from the right
      this.anim('fade', '<path d="M400 20 L300 260 L400 260Z" fill="#fff6d8" opacity=".55"/>', { delay: 1.6, once: true }),
      this.sfx(340, 60, 'creak…', { size: 18, color: '#a08070', rotate: 6, delay: 1.6 }),
      '</g>',
      `<radialGradient id="${fade}" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fffaf2" stop-opacity=".95"/></radialGradient>`,
      `<rect width="400" height="260" fill="url(#${fade})"/>`
    ].join('');
  }
}

class WhisperScene extends NightBedroomScene {
  static sound = 'hum';
  static size = [600, 260];

  draw() {
    return [
      this.bg('var(--night)'),
      // the window: a moon and the night outside
      '<rect x="430" y="30" width="120" height="96" rx="4" fill="#10121a" stroke="#2c303a" stroke-width="5"/>',
      '<circle cx="512" cy="64" r="14" fill="#fff3d6" opacity=".9"/>',
      this.stars([[452, 50, 1.4], [470, 100, 1.1], [530, 106, 1.3], [490, 44, 1]], 0.8),
      this.bed(70, 196, 300, { paint: '#2d313b' }),
      this.lying('calm'),
      '<rect x="150" y="168" width="40" height="22" rx="5" fill="#16181d"/>',
      this.anim('glow', '<ellipse cx="170" cy="172" rx="40" ry="16" style="fill:var(--gold)" opacity=".18"/>'),
      // a whisper to the dark ceiling
      this.say(120, 40, 170, 'I always wished I could sing like that, too.', { size: 13, italic: true, dashed: true, tail: [100, 150], pop: 0.8 })
    ].join('');
  }
}
