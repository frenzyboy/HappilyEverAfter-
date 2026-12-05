/* Part 1 · The Loop — Page 4
   In bed, scrolling other people's lives. Phone down. Dark. Something's missing. */

/** The bedroom at night, shared by every panel on this page. */
class NightBedroomScene extends Scene {
  room() {
    return this.bg('var(--night)')
      + '<rect x="24" y="22" width="74" height="58" rx="3" fill="#10121a" stroke="#2c303a" stroke-width="4"/>'
      + this.stars([[44, 40, 1.2], [78, 56, 1]], 0.6)
      + this.bed(70, 196, 250, { paint: '#2d313b' });
  }

  /** Gab lying with his head on the pillow. */
  lying(face = 'neutral') {
    return this.person('gab', { x: 38, y: 236, scale: 0.95, rotate: -90, face });
  }
}

class FeedInBedScene extends NightBedroomScene {
  static sound = 'swipe';
  /** One post in the feed: a photo of other people's good times. */
  post(y, kind) {
    const pic = {
      couple: '<circle cx="-14" cy="22" r="9" fill="#9aa3b0"/><circle cx="14" cy="22" r="9" fill="#b7bdc7"/>'
        + '<use href="#heart" transform="translate(0,2) scale(.8)"/>',
      beach: '<circle cx="16" cy="10" r="8" fill="#e8e2c0"/><path d="M-36 34 q12 -8 24 0 t24 0 t24 0" stroke="#9fb6cc" stroke-width="4" fill="none"/>'
        + '<circle cx="-12" cy="22" r="6" fill="#9aa3b0"/><circle cx="2" cy="22" r="6" fill="#b7bdc7"/>',
      dinner: '<rect x="-30" y="26" width="60" height="6" rx="3" fill="#8e99a8"/>'
        + [-20, 0, 20].map(x => `<circle cx="${x}" cy="16" r="7" fill="#9aa3b0"/>`).join('')
    }[kind];
    return `<rect x="276" y="${y}" width="88" height="56" rx="6" fill="#dfe3e8"/>`
      + `<g transform="translate(320,${y + 6})">${pic}</g>`
      + `<rect x="282" y="${y + 60}" width="50" height="5" rx="2" fill="#9aa3b0"/>`;
  }

  draw() {
    const clip = this.uid('feed');
    const kinds = ['couple', 'dinner', 'beach', 'couple'];
    const posts = [...kinds, ...kinds].map((k, i) => this.post(40 + i * 76, k)).join('');
    return [
      this.room(),
      this.lying('sad'),
      // the phone's light on his face
      this.anim('glow', '<ellipse cx="96" cy="190" rx="70" ry="42" style="fill:var(--glow)" opacity=".2"/>'),
      this.phone({ x: 262, y: 16, w: 116, h: 232, screen: '#f4f5f7' }),
      `<clipPath id="${clip}"><rect x="272" y="32" width="96" height="200" rx="10"/></clipPath>`,
      `<g clip-path="url(#${clip})">${this.anim('feed', `<g>${posts}</g>`, { dur: 9 })}</g>`,
      '<path d="M240 196 L262 150 M240 196 L262 220" style="stroke:var(--glow)" stroke-width="2" opacity=".4"/>'
    ].join('');
  }
}

class PhoneDownScene extends NightBedroomScene {
  static sound = 'off';
  draw() {
    return [
      this.room(),
      this.lying('neutral'),
      this.anim('out', '<ellipse cx="96" cy="190" rx="70" ry="42" style="fill:var(--glow)" opacity=".2"/>', { delay: 0.5, once: true }),
      '<rect x="200" y="160" width="44" height="12" rx="4" fill="#0b0c10"/>',
      this.sfx(222, 146, 'tk.', { size: 14, color: '#8d96a5', rotate: 0, delay: 0.3 }),
      // lights out
      this.anim('fade', '<rect width="400" height="260" fill="#000" opacity=".72"/>', { delay: 0.6, dur: 1.4, once: true })
    ].join('');
  }
}

class DarkThoughtScene extends NightBedroomScene {
  static sound = 'hum';
  draw() {
    return [
      this.room(),
      this.lying('neutral'),
      '<rect width="400" height="260" fill="#000" opacity=".72"/>',
      this.think(150, 46, 170, "Something's missing.", { from: [110, 170], size: 15, delay: 0.6 })
    ].join('');
  }
}

class SitsUpScene extends Scene {
  static sound = 'sad';
  draw() {
    return [
      this.bg('var(--night)'),
      '<rect y="214" width="400" height="46" fill="#1d2027"/>',
      this.clock(170, 44, 18),
      // the bed, and Gab sitting up in it
      '<rect x="0" y="176" width="150" height="48" rx="8" fill="#2d313b"/>',
      this.person('gab', { x: 14, y: 70, scale: 1.15, face: 'sad', anim: 'sigh' }),
      '<rect x="0" y="196" width="150" height="40" rx="10" fill="#3a3f4b"/>',
      // an empty chair
      '<rect x="196" y="120" width="50" height="60" rx="8" fill="#3b404b"/><rect x="190" y="170" width="62" height="14" rx="5" fill="#454b57"/>',
      '<rect x="196" y="184" width="6" height="32" fill="#2a2d35"/><rect x="240" y="184" width="6" height="32" fill="#2a2d35"/>',
      // the bathroom door ajar: one cup, one toothbrush
      '<rect x="286" y="50" width="96" height="166" fill="#2c303a"/><rect x="294" y="58" width="80" height="158" fill="#4a505d"/>',
      '<rect x="306" y="122" width="56" height="6" fill="#6b7280"/>',
      '<rect x="326" y="104" width="16" height="18" rx="3" fill="#8e99a8"/><rect x="331" y="86" width="4" height="24" rx="2" fill="#c7ccd4"/>',
      '<path d="M286 50 L262 60 L262 222 L286 216 Z" fill="#23262e"/>',
      this.say(120, 14, 110, '...What, though?', { size: 11, italic: true, tail: [90, 100], pop: 1.0 })
    ].join('');
  }
}
