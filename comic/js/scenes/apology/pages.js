/* Apology book · Chapter 0: I'm Sorry — every page's scenes (plan: apology-plan.md).
   Quiet on purpose: grey at first (mood 1), only slightly warmer at the end (mood 2). */

/* Page 1 — title: Gab alone, saying it first. */
class SorryTitleScene extends Scene {
  static sound = 'sad';
  static size = [480, 320];

  draw() {
    const { kicker = '', title = '' } = this.args;
    return [
      this.bg(),
      '<rect y="270" width="480" height="50" class="floor"/>',
      this.person('gab', { x: 150, y: 150, scale: 1.4, rotate: -4, face: 'sad', anim: 'sigh' }),
      this.anim('fade', this.text(240, 34, kicker, { size: 15, weight: 700, fill: '#c9cdd6', anchor: 'middle', spacing: 3 }), { delay: 0.2, once: true }),
      this.anim('drop', `<text x="240" y="84" font-size="50" class="display sfx" fill="#f6dfc2" text-anchor="middle" style="stroke:#22252b;letter-spacing:3px">${Svg.esc(title)}</text>`, { delay: 0.4, once: true }),
      this.say(300, 116, 150, "I'm sorry.", { size: 20, tail: [262, 200], pop: 1.4 })
    ].join('');
  }
}

/** Base for the apology pages: the hurtful words, drawn as a jagged balloon scribbled out in red. */
class ApologyScene extends Scene {
  /** Warm light fading to nothing (a gradient, so it never turns muddy over the grey). */
  softGlow(cx, cy, r, name, { opacity = 0.7 } = {}) {
    const id = this.uid(name);
    return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffd36e" stop-opacity="${opacity}"/><stop offset="1" stop-color="#ffd36e" stop-opacity="0"/></radialGradient></defs>`
      + this.anim('glow', `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`, { dur: 2.4 });
  }

  /** The jagged balloon centred at (cx, cy), rx × ry, its words scribbled out (never quoted). */
  jagged(cx, cy, rx, ry) {
    const pts = [];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2, r = i % 2 ? 0.8 : 1;
      pts.push(`${(cx + Math.cos(a) * rx * r).toFixed(1)},${(cy + Math.sin(a) * ry * r).toFixed(1)}`);
    }
    const k = rx / 104, w = 16 * k, line = (x, y, n) => `M${x} ${y} q${w / 2} ${-12 * k} ${w} 0` + ` t${w} 0`.repeat(n);
    const scribble = line(cx - 60 * k, cy - 6 * k, 5) + line(cx - 56 * k, cy + 10 * k, 4);
    return `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/>`
      + `<path d="${scribble}" fill="none" stroke="#c0392b" stroke-width="${Math.max(2, 4 * k)}" stroke-linecap="round"/>`;
  }
}

/* Page 2 — what I said */
class HurtfulWordsScene extends ApologyScene {
  static sound = 'thud';

  draw() {
    return [
      this.bg(),
      this.person('gab', { x: 18, y: 100, scale: 1.3, face: 'neutral', anim: 'talk' }),
      this.pop(`<path d="M190 96 L150 150 L214 92Z" fill="#fff" stroke="#111" stroke-width="1.6"/>` + this.jagged(280, 66, 104, 48), 0.3),
      this.sfx(330, 170, 'CRACK', { size: 30, color: '#c9cdd6', rotate: 8, delay: 1.2 })
    ].join('');
  }
}

class HerFaceFallsScene extends Scene {
  static sound = 'sad';
  static size = [260, 260];

  draw() {
    return [
      this.bg('wall2'),
      this.person('hannah', { x: 30, y: 84, scale: 1.45, face: 'sad', anim: 'sigh' }),
      this.pop(this.mendedHeart(214, 26, 2.4, { crack: true }), 1)
    ].join('');
  }
}

class WordsOnTheFloorScene extends Scene {
  static sound = 'hum';
  static size = [600, 260];

  draw() {
    // the broken balloon lies on the floor in pieces
    const shard = (x, y, r) => `<polygon transform="translate(${x} ${y}) rotate(${r})" points="0,0 34,-8 28,14 8,18" fill="#d9dce2" stroke="#111" stroke-width="1.4"/>`;
    return [
      this.bg(),
      '<rect y="214" width="600" height="46" class="floor"/>',
      this.person('gab', { x: 70, y: 96, scale: 1.3, face: 'sad', anim: 'sigh' }),
      // kept clear of the bottom caption (right) and Gab (left)
      shard(250, 196, -6), shard(310, 210, 18), shard(362, 192, -20),
      '<path d="M266 204 q6 -6 12 0 t12 0 M376 196 q6 -6 12 0" fill="none" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round"/>'
    ].join('');
  }
}

/* Page 3 — how it felt for her, and the side of me I showed her */
class HerRainyRoomScene extends Scene {
  static sound = 'hum';

  draw() {
    const rain = [0, 1, 2, 3, 4, 5].map(i =>
      this.anim('blink', `<line x1="${262 + i * 18}" y1="${54 + (i % 2) * 18}" x2="${256 + i * 18}" y2="${74 + (i % 2) * 18}" stroke="#aeb9cc" stroke-width="2" stroke-linecap="round"/>`, { delay: i * 0.25, dur: 1.2 })).join('');
    return [
      this.bg('wall2'),
      '<rect x="248" y="40" width="130" height="96" rx="4" fill="#59617a" stroke="#2c3039" stroke-width="5"/>',
      '<path d="M313 40 V136 M248 88 H378" stroke="#2c3039" stroke-width="4"/>',
      rain,
      '<rect y="222" width="400" height="38" class="floor"/>',
      this.person('hannah', { x: 50, y: 100, scale: 1.3, face: 'sad', anim: 'breathe' })
    ].join('');
  }
}

class DarkCloudScene extends Scene {
  static sound = 'hum';

  draw() {
    const cloud = '<g fill="#2a2d35" stroke="#111" stroke-width="1.4">'
      + '<circle cx="230" cy="62" r="30"/><circle cx="270" cy="50" r="36"/><circle cx="312" cy="64" r="28"/><rect x="214" y="60" width="112" height="32" rx="16"/></g>'
      + '<path d="M232 66 l10 -8 l8 10 l10 -10 l8 10 l10 -8 l10 10 l10 -10 l8 8" fill="none" stroke="#6b7080" stroke-width="2"/>';
    const rain = [0, 1, 2, 3].map(i =>
      this.anim('blink', `<line x1="${238 + i * 24}" y1="102" x2="${232 + i * 24}" y2="122" stroke="#6b7080" stroke-width="2.4" stroke-linecap="round"/>`, { delay: i * 0.3, dur: 1.1 })).join('');
    return [
      this.bg(),
      this.person('gab', { x: 30, y: 100, scale: 1.3, face: 'sad', anim: 'sigh' }),
      this.anim('sway', cloud, { dur: 4 }),
      rain
    ].join('');
  }
}

/* Page 4 — regret: awake at night, wishing the words back */
class AwakeAtNightScene extends ApologyScene {
  static sound = 'clock';

  draw() {
    return [
      this.bg(),
      '<rect width="400" height="260" fill="#000" opacity=".25"/>',
      '<rect x="300" y="70" width="76" height="64" rx="4" fill="#232733" stroke="#2c3039" stroke-width="5"/>',
      '<circle cx="350" cy="92" r="10" fill="#d9dce2"/><circle cx="355" cy="88" r="9" fill="#232733"/>',
      this.clock(338, 30, 16, { h: 3, m: 0 }),
      '<rect y="226" width="400" height="34" class="floor"/>',
      this.bed(70, 196, 190, { paint: '#6b7080' }),
      this.person('gab', { x: 38, y: 236, scale: 0.95, rotate: -90, face: 'sad' }),
      this.think(150, 74, 130, 'Why did I say that?', { from: [112, 168], delay: 0.6 })
    ].join('');
  }
}

class TakeItBackScene extends ApologyScene {
  static sound = 'whoosh';
  static size = [260, 260];

  draw() {
    return [
      this.bg('wall2'),
      this.person('gab', { x: 16, y: 104, scale: 1.25, face: 'sad', anim: 'sigh' }),
      // the words drift up, out of reach
      this.anim('float', this.jagged(206, 58, 46, 24), { dur: 3 })
    ].join('');
  }
}

/* Page 5 — what I'll do, said with regret: still grey, still sad */
class GrowScene extends Scene {
  static sound = 'hum';

  draw() {
    const leaf = (cx, cy, rot) => `<ellipse cx="${cx}" cy="${cy}" rx="14" ry="6" transform="rotate(${rot} ${cx} ${cy})" fill="#7d8a76" stroke="#111" stroke-width="1.2"/>`;
    return [
      this.bg(),
      '<rect y="222" width="400" height="38" class="floor"/>',
      this.person('gab', { x: 24, y: 100, scale: 1.3, face: 'sad', anim: 'sigh' }),
      // a wilting plant: drooping stem, leaves hanging down
      '<path d="M262 196 H330 L322 236 H270Z" fill="#8a7a70" stroke="#111" stroke-width="1.6"/>',
      '<path d="M296 196 Q298 150 318 150 Q330 152 330 166" fill="none" stroke="#6b7a63" stroke-width="5" stroke-linecap="round"/>',
      leaf(284, 182, 55), leaf(332, 176, 80), leaf(306, 166, -30),
      '<ellipse cx="350" cy="236" rx="7" ry="3.5" fill="#7d8a76" stroke="#111" stroke-width=".8" transform="rotate(20 350 236)"/>',   // a fallen leaf
      // …but one tiny new leaf, trying
      this.pop('<path d="M296 184 q-2 -10 6 -16" fill="none" stroke="#8fbf7f" stroke-width="3" stroke-linecap="round"/>'
        + '<ellipse cx="303" cy="166" rx="5" ry="8" transform="rotate(30 303 166)" fill="#a8d496" stroke="#111" stroke-width="1"/>', 2)
    ].join('');
  }
}

class BelieveInYouScene extends Scene {
  static sound = 'sad';

  draw() {
    return [
      this.bg(),
      '<rect y="222" width="400" height="38" class="floor"/>',
      this.person('gab', { x: 14, y: 100, scale: 1.3, face: 'sad', anim: 'sigh' }),
      // her photo: the only colour in the room
      '<g transform="rotate(4 296 116)">'
        + '<rect x="232" y="44" width="128" height="148" rx="3" fill="#f4f1ec" stroke="#111" stroke-width="1.6"/>'
        + `<g class="mood-3"><rect x="240" y="52" width="112" height="112" class="wall2"/>${this.person('hannah', { x: 258, y: 66, scale: 0.8, face: 'smile' })}</g>`
        + '</g>',
      this.arm(128, 256, 240, 186, { width: 15 }),
      // a whisper she can't hear
      this.say(24, 16, 176, 'I believe in you. All the time.', { size: 14, tail: [86, 104], pop: 0.8, dashed: true })
    ].join('');
  }
}

/* Page 6 — she can't promise tomorrow, and he knows why */
class NoReplyScene extends PhoneChatScene {
  static sound = 'chat';
  static size = [260, 260];

  draw() {
    return [
      this.bg(),
      this.chatPhone(55, 4, 150, 252),
      this.msg(98, 70, 92, "I'm sorry.", { mine: true, size: 12, delay: 0.3 }),
      // her reply: honest, and it hurts
      this.msg(68, 112, 118, "I can't promise I'll talk to you tomorrow.", { size: 12, delay: 1.2 })
    ].join('');
  }
}

class WaitingForAReplyScene extends Scene {
  static sound = 'hum';

  draw() {
    return [
      this.bg(),
      this.calendar(320, 30, 'SUN'),
      '<rect y="226" width="400" height="34" class="floor"/>',
      // left, clear of the two bottom captions
      this.person('gab', { x: 14, y: 112, scale: 1.25, face: 'sad', anim: 'sigh' }),
      '<rect x="56" y="218" width="40" height="42" rx="6" fill="#16181d"/>',
      this.arm(40, 270, 60, 238, { width: 14 }), this.arm(120, 270, 92, 238, { width: 14 })
    ].join('');
  }
}

/* Page 7 — still trying */
class CrumpledPagesScene extends Scene {
  static sound = 'click';

  draw() {
    const ball = (x, y, d) => this.pop(`<g transform="translate(${x} ${y})"><circle r="11" fill="#eceae4" stroke="#111" stroke-width="1.2"/>`
      + '<path d="M-6 -3 l5 3 l-2 5 M3 -6 l2 6 l4 1" fill="none" stroke="#999" stroke-width="1"/></g>', d);
    return [
      this.bg(),
      this.person('gab', { x: 40, y: 70, scale: 1.2, face: 'calm', anim: 'breathe' }),
      '<rect x="0" y="196" width="400" height="64" class="floor"/>',
      '<rect x="20" y="186" width="300" height="16" rx="3" fill="#8a6a55" stroke="#111" stroke-width="1.4"/>',
      '<rect x="120" y="172" width="70" height="16" fill="#fff" stroke="#111" stroke-width="1" transform="rotate(-4 155 180)"/>',
      ball(250, 172, 0.4), ball(340, 230, 0.9), ball(300, 244, 1.4), ball(372, 210, 1.9), ball(230, 240, 2.4),
      this.sfx(330, 120, 'again…', { size: 20, color: '#c9cdd6', rotate: -6, delay: 2.6 })
    ].join('');
  }
}

class BookFinishedScene extends Scene {
  static sound = 'sparkle';

  draw() {
    return [
      this.bg(),
      '<rect y="226" width="400" height="34" class="floor"/>',
      this.person('gab', { x: 30, y: 100, scale: 1.3, face: 'calm', anim: 'breathe' }),
      // the book he made: this one
      this.anim('float', '<rect x="220" y="30" width="120" height="156" rx="6" fill="#56649f" stroke="#111" stroke-width="2"/>'
        + '<rect x="228" y="38" width="104" height="140" rx="4" fill="none" stroke="#c9d1f0" stroke-width="1.4"/>'
        + this.text(280, 66, 'CHAPTER ZERO', { size: 13, display: true, fill: '#fff6e8', anchor: 'middle' })
        + this.text(280, 84, "I'M SORRY", { size: 15, display: true, fill: '#fff6e8', anchor: 'middle' })
        + this.mendedHeart(280, 100, 2.6), { dur: 3 }),
      this.arm(136, 256, 226, 176, { width: 15 }),
      this.animated('spark', 'twinkle', [{ x: 206, y: 40, scale: 0.6 }, { x: 356, y: 70, scale: 0.5 }, { x: 362, y: 170, scale: 0.6 }], { step: 0.5 })
    ].join('');
  }
}

/* Page 8 — no pressure: the heart is left for her; the choice is hers */
class HeartOnTheStepScene extends Scene {
  static sound = 'heart';

  draw() {
    return [
      this.bg('wall2'),
      // her door, and the step in front of it
      '<rect x="230" y="40" width="110" height="182" rx="4" class="chip" stroke="#111" stroke-width="2"/>',
      '<circle cx="322" cy="134" r="5" fill="#e8c9a8"/>',
      '<rect y="222" width="400" height="38" class="floor"/>',
      '<rect x="210" y="214" width="150" height="14" rx="3" fill="#8a8f9c" stroke="#111" stroke-width="1.4"/>',
      this.anim('pulse', this.mendedHeart(285, 180, 2.6), { dur: 1.8 }),   // resting on her step
      this.animated('spark', 'twinkle', [{ x: 238, y: 170, scale: 0.5 }, { x: 334, y: 160, scale: 0.6 }], { step: 0.6 })
    ].join('');
  }
}

/* Page 8 — what you gave me: the dark cloud fades, her gold arrives */
class CloudFadesScene extends Scene {
  static sound = 'sparkle';

  draw() {
    const cloud = '<g fill="#2a2d35" stroke="#111" stroke-width="1.4">'
      + '<circle cx="250" cy="70" r="26"/><circle cx="284" cy="60" r="30"/><circle cx="318" cy="72" r="24"/><rect x="236" y="68" width="96" height="28" rx="14"/></g>';
    return [
      this.bg(),
      '<rect y="222" width="400" height="38" class="floor"/>',
      this.person('gab', { x: 30, y: 100, scale: 1.3, face: 'calm', anim: 'breathe' }),
      // the old negative thoughts: already pale and breaking up, then fading out (still pale with reduced motion)
      this.anim('out', `<g opacity=".45">${cloud}</g>`, { delay: 0.8, once: true }),
      this.animated('spark', 'twinkle', [{ x: 250, y: 150, scale: 0.8 }, { x: 330, y: 120 }, { x: 300, y: 186, scale: 0.6 }, { x: 360, y: 168, scale: 0.7 }], { step: 0.4 })
    ].join('');
  }
}

class EveryEffortScene extends Scene {
  static sound = 'heart';
  static size = [600, 260];

  draw() {
    return [
      this.bg(),
      '<rect y="226" width="600" height="34" class="floor"/>',
      this.person('gab', { x: 50, y: 100, scale: 1.3, face: 'smile', blush: true, anim: 'breathe' }),
      this.anim('pulse', this.mendedHeart(230, 150, 2.4), { dur: 1.8 }),
      // her little kindnesses, remembered one by one
      this.herSay(340, 40, 60, '♡', { pop: 0.4 }),
      this.herSay(440, 90, 60, '✨', { pop: 1 }),
      this.herSay(360, 140, 60, '♪', { pop: 1.6 }),
      this.herSay(480, 30, 60, '♡', { pop: 2.2 })
    ].join('');
  }
}

/* Page 9 — a chance, with no rush */
class CircledDateScene extends Scene {
  static sound = 'heart';

  draw() {
    const cells = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
      cells.push(`<rect x="${210 + c * 24}" y="${70 + r * 24}" width="24" height="24" fill="none" stroke="#999" stroke-width=".8"/>`);
    }
    return [
      this.bg(),
      '<rect y="222" width="400" height="38" class="floor"/>',
      '<rect x="200" y="36" width="188" height="140" rx="4" fill="#eceae4" stroke="#111" stroke-width="1.6"/>',
      '<rect x="200" y="36" width="188" height="28" rx="4" fill="#8e99a8"/>',
      cells.join(''),
      // the date they planned
      this.pop('<circle cx="318" cy="125" r="15" fill="none" stroke="#e0566f" stroke-width="3"/>', 0.8),
      this.pop(this.mendedHeart(318, 120, 0.9), 1.2),
      this.person('gab', { x: 20, y: 100, scale: 1.3, face: 'calm', anim: 'breathe' })
    ].join('');
  }
}

class CuriousAboutYouScene extends Scene {
  static sound = 'sparkle';

  draw() {
    return [
      this.bg(),
      '<rect y="222" width="400" height="38" class="floor"/>',
      this.person('gab', { x: 230, y: 100, scale: 1.3, face: 'wow', blush: true, anim: 'bob' }),
      this.thought(30, 48, 170, 96, '', { fromX: 236, fromY: 156, delay: 0.3 }),
      this.pop(this.herTag(115, 96, { size: 14 }), 0.9),
      this.sfx(170, 140, '?!', { size: 26, color: '#e0a400', rotate: 8, delay: 1.4, loop: 'pulse' })
    ].join('');
  }
}

class AChanceScene extends Scene {
  static sound = 'chime';
  static size = [600, 260];

  draw() {
    // small steps, one at a time: no rush
    const steps = [0, 1, 2, 3, 4].map(i => this.pop(this.mendedHeart(340 + i * 52, 196 - i * 6, 0.9), 0.8 + i * 0.4)).join('');
    return [
      this.bg(),
      '<rect y="214" width="600" height="46" class="floor"/>',
      this.person('gab', { x: 60, y: 96, scale: 1.3, face: 'smile', blush: true, anim: 'breathe' }),
      this.anim('float', this.mendedHeart(236, 110, 2.6), { dur: 3 }),
      this.arm(164, 252, 226, 176, { width: 15 }),
      steps
    ].join('');
  }
}

/* Page 10 — our story: why he writes it, and the future he hopes for */
class MotivatedScene extends Scene {
  static sound = 'chime';

  draw() {
    const line = (y, w, d) => this.pop(`<line x1="236" y1="${y}" x2="${236 + w}" y2="${y}" stroke="#4767a0" stroke-width="2.4" stroke-linecap="round"/>`, d);
    return [
      this.bg(),
      '<rect y="222" width="400" height="38" class="floor"/>',
      this.person('gab', { x: 30, y: 84, scale: 1.25, face: 'smile', anim: 'bob' }),
      '<rect x="20" y="196" width="370" height="16" rx="3" fill="#8a6a55" stroke="#111" stroke-width="1.4"/>',
      '<rect x="224" y="96" width="140" height="102" rx="3" fill="#fff" stroke="#111" stroke-width="1.4"/>',
      line(116, 100, 0.4), line(134, 116, 0.9), line(152, 84, 1.4), line(170, 108, 1.9),
      this.arm(150, 240, 222, 178, { width: 14 }),
      '<path d="M222 178 L250 150" stroke="#e0a400" stroke-width="5" stroke-linecap="round"/>',   // pencil
      this.animated('spark', 'twinkle', [{ x: 380, y: 90, scale: 0.6 }, { x: 214, y: 80, scale: 0.5 }], { step: 0.5 })
    ].join('');
  }
}

class OurStoryBookScene extends Scene {
  static sound = 'music';

  draw() {
    return this.bg('wall2') + '<g transform="translate(46 4) scale(.78)">' + [
      // the open book of their story: Happily Ever After?
      '<path d="M200 46 Q150 34 64 44 V214 Q150 204 200 216Z" fill="#fffaf2" stroke="#111" stroke-width="1.6"/>',
      '<path d="M200 46 Q250 34 336 44 V214 Q250 204 200 216Z" fill="#fffaf2" stroke="#111" stroke-width="1.6"/>',
      '<line x1="200" y1="46" x2="200" y2="216" stroke="#c9b99c" stroke-width="2"/>',
      this.text(132, 76, 'Happily Ever After?', { size: 13, display: true, fill: '#a3304b', anchor: 'middle' }),
      // little moments from it
      this.pop(this.herTag(132, 112, { size: 10, glow: false }), 0.4),
      this.pop(this.use('note', { x: 100, y: 160, scale: 1.3 }), 0.9),
      this.pop(this.use('heart', { x: 160, y: 150, scale: 1.6 }), 1.4),
      this.pop('<rect x="236" y="70" width="44" height="70" rx="7" fill="#16181d"/><rect x="241" y="78" width="34" height="54" rx="3" fill="#fff3d2"/>', 1.9),
      this.pop('<rect x="288" y="150" width="36" height="28" rx="4" fill="#4767a0"/><circle cx="306" cy="164" r="6" fill="#ffd36e"/>', 2.4),
      this.animated('spark', 'twinkle', [{ x: 52, y: 40, scale: 0.6 }, { x: 350, y: 60, scale: 0.7 }, { x: 344, y: 220, scale: 0.5 }], { step: 0.5 })
    ].join('') + '</g>';   // scaled up into the top, clear of the bottom captions
  }
}

class FutureRoadScene extends Scene {
  static sound = 'sparkle';
  static size = [600, 260];

  draw() {
    const rock = (x, y, s) => `<ellipse cx="${x}" cy="${y}" rx="${14 * s}" ry="${8 * s}" fill="#6b7080" stroke="#111" stroke-width="1.2"/>`;
    return [
      this.bg(),
      // a sunrise ahead, at the end of the road
      this.anim('glow', '<circle cx="520" cy="182" r="58" fill="#ffd36e" opacity=".35"/>', { dur: 2.4 }),
      '<path d="M462 182 A58 58 0 0 1 578 182Z" fill="#ffd36e"/>',
      '<rect y="182" width="600" height="78" class="floor"/>',
      '<polygon points="330,260 470,260 528,182 512,182" fill="#8a8f9c"/>',
      // the challenges on the way
      rock(420, 236, 1.2), rock(488, 206, 0.8), rock(458, 222, 0.9),
      // side by side
      this.person('gab', { x: 24, y: 120, scale: 1.1, face: 'smile', anim: 'breathe' }),
      this.person('hannah', { x: 150, y: 120, scale: 1.1, face: 'smile', anim: 'breathe', animDelay: 0.6 }),
      this.animated('heart', 'float', [{ x: 270, y: 150, scale: 0.8 }, { x: 560, y: 110, scale: 0.7 }], { step: 0.8 })
    ].join('');
  }
}

/* Page 11 — a never-ending chapter: the book stays open, its pages keep turning */
class NeverEndingChapterScene extends Scene {
  static sound = 'sparkle';
  static size = [480, 320];

  draw() {
    const leaf = (d) => this.anim('sway', '<path d="M240 82 Q290 70 336 80 V252 Q290 244 240 256Z" fill="#fffaf2" stroke="#c9b99c" stroke-width="1.2"/>', { dur: 3, delay: d, origin: [240, 170] });
    return [
      this.bg(),
      '<rect y="276" width="480" height="44" class="floor"/>',
      this.anim('glow', '<ellipse cx="240" cy="168" rx="150" ry="110" fill="#ffe9b0" opacity=".16"/>', { dur: 2.6 }),
      // the open book
      '<path d="M240 82 Q190 70 144 80 V252 Q190 244 240 256Z" fill="#fffaf2" stroke="#111" stroke-width="1.6"/>',
      '<path d="M240 82 Q290 70 336 80 V252 Q290 244 240 256Z" fill="#fffaf2" stroke="#111" stroke-width="1.6"/>',
      leaf(0), leaf(1.2),
      '<line x1="240" y1="82" x2="240" y2="256" stroke="#c9b99c" stroke-width="2"/>',
      this.text(192, 120, 'Gab', { size: 15, display: true, fill: '#4767a0', anchor: 'middle' }),
      this.text(192, 140, '&', { size: 13, fill: '#7a5a4a', anchor: 'middle' }),
      this.text(192, 162, 'Hannah', { size: 15, display: true, fill: '#b9800f', anchor: 'middle' }),
      this.use('heart', { x: 192, y: 182, scale: 1.4 }),
      this.text(290, 128, 'CHAPTER', { size: 14, display: true, fill: '#a3304b', anchor: 'middle' }),
      this.anim('pulse', this.text(290, 178, '∞', { size: 46, weight: 700, fill: '#a3304b', anchor: 'middle' }), { dur: 2 }),
      this.anim('fade', this.text(290, 224, 'to be continued…', { size: 11, italic: true, fill: '#7a5a4a', anchor: 'middle' }), { delay: 1.6, once: true }),
      // the two of them, either side of it
      this.person('gab', { x: 6, y: 170, scale: 1.05, face: 'smile', blush: true, anim: 'bob' }),
      this.person('hannah', { x: 368, y: 170, scale: 1.05, face: 'smile', blush: true, anim: 'bob', animDelay: 0.6 }),
      this.animated('spark', 'twinkle', [{ x: 420, y: 100, scale: 0.7 }, { x: 352, y: 58, scale: 0.8 }, { x: 240, y: 40, scale: 0.6 }, { x: 120, y: 150, scale: 0.5 }, { x: 360, y: 150, scale: 0.5 }], { step: 0.4 })
    ].join('');
  }
}

/* Chapter title pages: kicker, title and one picture that sets the chapter's feeling.
   args.icon: words | clock | phone | pencil | sunrise. */
class ChapterTitleScene extends ApologyScene {
  static size = [480, 320];
  static sound = 'chime';

  draw() {
    const { kicker = '', title = '', icon } = this.args;
    const art = {
      words: () => this.pop(this.jagged(240, 196, 96, 44), 0.8) + this.sfx(330, 250, 'CRACK', { size: 26, color: '#c9cdd6', rotate: 8, delay: 1.4 }),
      clock: () => '<circle cx="380" cy="150" r="16" fill="#d9dce2"/><circle cx="387" cy="144" r="14" class="wall"/>'   // crescent moon, then night falls
        + '<rect width="480" height="320" fill="#000" opacity=".2"/>' + this.clock(240, 196, 52, { h: 3, m: 0 }),
      phone: () => this.phone({ x: 130, y: 116, w: 88, h: 150, inset: 6, top: 14, bottom: 14, rx: 14, screen: '#f4f1ec' })
        + this.herTag(174, 146, { size: 9, glow: false })
        + this.anim('blink', this.text(174, 210, '…', { size: 28, fill: '#999', anchor: 'middle' }), { dur: 2.4 }),
      pencil: () => '<rect x="176" y="150" width="128" height="96" rx="3" fill="#fff" stroke="#111" stroke-width="1.4"/>'
        + [0, 1, 2].map(i => this.pop(`<line x1="190" y1="${172 + i * 20}" x2="${280 - i * 18}" y2="${172 + i * 20}" stroke="#4767a0" stroke-width="2.4" stroke-linecap="round"/>`, 0.6 + i * 0.5)).join('')
        + '<path d="M300 236 L334 186" stroke="#e0a400" stroke-width="7" stroke-linecap="round"/><path d="M300 236 l-3 7 l7 -3z" fill="#333"/>',
      sunrise: () => this.softGlow(240, 262, 130, 'sun')
        + '<path d="M166 262 A74 74 0 0 1 314 262Z" fill="#ffd36e"/>'
        + '<rect y="262" width="480" height="58" class="floor"/>'   // the sun rises from behind the ground
        + this.anim('float', this.mendedHeart(240, 168, 2.2), { dur: 3 })
        + this.animated('spark', 'twinkle', [{ x: 150, y: 170 }, { x: 330, y: 160, scale: 0.8 }, { x: 290, y: 120, scale: 0.6 }], { step: 0.5 })
    }[icon];
    return [
      this.bg(),
      '<rect y="262" width="480" height="58" class="floor"/>',
      art ? art() : '',
      this.anim('fade', this.text(240, 40, kicker, { size: 15, weight: 700, fill: '#c9cdd6', anchor: 'middle', spacing: 3 }), { delay: 0.2, once: true }),
      this.anim('drop', `<text x="240" y="92" font-size="48" class="display sfx" fill="#f6dfc2" text-anchor="middle" style="stroke:#22252b;letter-spacing:3px">${Svg.esc(title)}</text>`, { delay: 0.4, once: true })
    ].join('');
  }
}

/* Chapter 3 — missing her: her old messages, still glowing */
class MissTalkingScene extends ApologyScene {
  static sound = 'sad';
  static size = [600, 260];

  draw() {
    return [
      this.bg(),
      '<rect width="600" height="260" fill="#000" opacity=".2"/>',
      '<rect y="226" width="600" height="34" class="floor"/>',
      this.softGlow(92, 236, 80, 'phone', { opacity: 0.45 }),   // the phone's light on his face
      this.person('gab', { x: 30, y: 112, scale: 1.25, face: 'sad', anim: 'sigh' }),
      '<rect x="72" y="218" width="40" height="42" rx="6" fill="#16181d"/><rect x="76" y="222" width="32" height="34" rx="3" fill="#fff3d2"/>',
      this.arm(56, 270, 76, 238, { width: 14 }), this.arm(136, 270, 108, 238, { width: 14 }),
      // their old messages, faded memories drifting up
      `<g opacity=".7">${this.herSay(330, 150, 96, 'Hahaha', { pop: 0.5, quiet: true })}</g>`,
      `<g opacity=".55">${this.herSay(430, 96, 60, '♪', { pop: 1.1, quiet: true })}</g>`,
      `<g opacity=".4">${this.herSay(350, 50, 60, '♡', { pop: 1.7, quiet: true })}</g>`
    ].join('');
  }
}

/* The surprise on the ending page: a bouquet of lilies. Stems grow, leaves unfold, then each lily
   blooms and sways. Drawn only once the gift is opened (its box is display:none until then,
   so every one-shot animation starts from its first frame on the click). */
class LiliesScene extends Scene {
  static size = [400, 320];

  /** One lily: six pointed petals with a blush stripe, stamens, at (x, y). */
  lily(x, y, { scale = 1, rotate = 0, delay = 0 } = {}) {
    const petal = (a, len) => `<g transform="rotate(${a})">`
      + `<path d="M0 0 C10 -10 9 -${len - 10} 0 -${len} C-9 -${len - 10} -10 -10 0 0Z" fill="#fffaf5" stroke="#d9a7b4" stroke-width="1.2"/>`
      + `<path d="M0 -4 Q2 -${len / 2} 0 -${len - 8}" fill="none" stroke="#f2a7bb" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
    const back = [30, 90, 150, 210, 270, 330].map(a => petal(a, 34)).join('');
    const front = [0, 60, 120, 180, 240, 300].map(a => petal(a, 38)).join('');
    const stamens = [-40, -15, 15, 40].map(a => `<g transform="rotate(${a})"><line x1="0" y1="0" x2="0" y2="-18" stroke="#9bbf6a" stroke-width="1.4"/><ellipse cx="0" cy="-19" rx="2" ry="3.4" fill="#e07a2e"/></g>`).join('');
    const bloom = this.anim('pop', back + front + stamens + '<circle r="4" fill="#c7dd8c"/>', { delay, once: true });
    return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${this.anim('sway', bloom, { dur: 4, delay: delay + 0.6 })}</g>`;
  }

  draw() {
    const stem = (d, len, delay) => this.anim('stem', `<path d="${d}" fill="none" stroke="#5f9a52" stroke-width="5" stroke-linecap="round" stroke-dasharray="${len}"/>`, { delay, once: true, vars: { '--len': len } });
    const leaf = (d, delay) => this.anim('pop', `<path d="${d}" fill="#7fb36d" stroke="#4f7f44" stroke-width="1.2"/>`, { delay, once: true });
    return [
      // stems rise from the bouquet
      stem('M196 246 Q170 170 120 112', 160, 0.2),
      stem('M200 246 Q204 150 204 76', 175, 0.35),
      stem('M204 246 Q236 172 286 118', 160, 0.5),
      stem('M198 246 Q186 200 156 176', 80, 0.6),
      leaf('M170 196 q-34 -10 -44 -36 q30 4 44 36z', 1.1),
      leaf('M216 190 q30 -14 50 -4 q-24 16 -50 4z', 1.3),
      leaf('M202 150 q-22 -18 -20 -44 q20 18 20 44z', 1.5),
      // the lilies bloom, one after another
      this.lily(120, 112, { rotate: -24, delay: 1.5 }),
      this.lily(204, 76, { scale: 1.1, delay: 1.9 }),
      this.lily(286, 118, { rotate: 22, delay: 2.3 }),
      this.lily(156, 176, { scale: 0.7, rotate: -40, delay: 2.7 }),
      // the paper wrap and a ribbon
      '<path d="M142 214 L258 214 L222 312 L178 312Z" fill="#f7c9d4" stroke="#c98a9b" stroke-width="2"/>',
      '<path d="M142 214 L200 300 L258 214" fill="none" stroke="#e8a9b9" stroke-width="2"/>',
      '<path d="M200 262 q-26 -18 -32 -2 q8 14 32 2z M200 262 q26 -18 32 -2 q-8 14 -32 2z" fill="#e0566f" stroke="#a3304b" stroke-width="1.4"/>',
      '<path d="M196 266 l-10 26 M204 266 l10 26" stroke="#e0566f" stroke-width="5" stroke-linecap="round"/>',
      '<circle cx="200" cy="262" r="5" fill="#a3304b"/>',
      this.animated('spark', 'twinkle', [{ x: 80, y: 70 }, { x: 330, y: 60, scale: 0.8 }, { x: 320, y: 210, scale: 0.7 }, { x: 70, y: 200, scale: 0.6 }, { x: 250, y: 30, scale: 0.6 }], { step: 0.4 })
    ].join('');
  }
}
