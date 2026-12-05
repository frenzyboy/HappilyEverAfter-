/* Part 3 · The Girl Who Joined — Page 15 (the end of the stream)
   His cursor between END STREAM and ADD FRIEND. CLICK. Then: Stream ended. Part 3 ends here. */

class TwoButtonsScene extends Scene {
  static sound = 'hum';
  draw() {
    return [
      this.bg('#22252c'),
      this.monitor({ x: 14, y: 10, w: 372, h: 230, pad: 12, rx: 10, screen: 'ui', neck: [0, 0], base: 0 }),
      '<rect x="40" y="40" width="160" height="40" rx="20" fill="#d9534f"/>',
      this.text(120, 66, 'END STREAM', { size: 15, weight: 700, fill: '#fff', anchor: 'middle', spacing: 1 }),
      '<rect x="40" y="150" width="320" height="52" rx="10" fill="#fff" stroke="#e2d9cc" stroke-width="2"/>',
      this.herTag(110, 176, { size: 12 }),
      '<rect x="230" y="160" width="116" height="32" rx="16" class="accent"/>',
      this.text(288, 181, '+ ADD FRIEND', { size: 13, weight: 700, fill: '#fff', anchor: 'middle' }),
      // the cursor drifts between the two
      this.anim('scroll', this.use('cursor', { x: 200, y: 110 }), { dur: 2.6 })
    ].join('');
  }
}

class ClickAddScene extends Scene {
  static sound = 'click';
  static size = [260, 260];

  draw() {
    return [
      this.bg('screen'),
      '<rect x="20" y="70" width="220" height="76" rx="38" class="accent" stroke="#111" stroke-width="3"/>',
      this.text(130, 120, '+ ADD FRIEND', { size: 22, display: true, fill: '#fff', anchor: 'middle', spacing: 1 }),
      // his finger comes down on it
      this.anim('drop', '<path d="M150 260 L150 140 Q150 120 168 120 Q186 120 186 140 L186 200 L210 210 L220 260Z" style="fill:var(--skin)" stroke="#00000040" stroke-width="2"/>', { delay: 0.2, once: true }),
      this.sfx(80, 54, 'CLICK.', { size: 26, color: '#ff6f61', rotate: -10, delay: 0.7 }),
      this.pop('<rect x="16" y="196" width="150" height="34" rx="8" fill="#2a2d35"/>'
        + this.text(91, 218, 'Friend request sent.', { size: 12, weight: 700, fill: '#fff', anchor: 'middle' }), 1.2)
    ].join('');
  }
}

class StreamEndedScene extends Scene {
  static sound = 'off';
  draw() {
    return [
      this.bg('#22252c'),
      this.sfx(330, 40, 'CLICK.', { size: 18, color: '#9aa3b0', rotate: 8 }),
      this.monitor({ x: 14, y: 10, w: 372, h: 230, pad: 12, rx: 10, screen: '#0c0d11', neck: [0, 0], base: 0 }),
      this.anim('fade', this.text(200, 70, 'Stream ended.', { size: 18, weight: 700, fill: '#9aa3b0', anchor: 'middle' }), { delay: 0.2, once: true }),
      // his reflection in the black screen
      this.anim('fade', `<g opacity=".25">${this.person('gab', { x: 140, y: 100, scale: 1.2, face: 'sad', phones: true })}</g>`, { delay: 0.8, once: true })
    ].join('');
  }
}
