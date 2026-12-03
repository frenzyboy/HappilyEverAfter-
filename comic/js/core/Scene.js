/* Base class for every panel drawing.
   A subclass implements draw() and returns SVG markup for a 400×260 canvas.
   Shapes used by more than one scene live here as helper methods,
   and so does motion (anim/pop) — keyframes are in css/animations.css. */
class Scene {
  static W = 400;
  static H = 260;

  render(alt) {
    return `<svg viewBox="0 0 ${Scene.W} ${Scene.H}" role="img" aria-label="${Svg.esc(alt)}">${this.draw()}</svg>`;
  }

  draw() {
    throw new Error(`${this.constructor.name} must implement draw()`);
  }

  /* ---------- Motion ---------- */

  /**
   * Wrap markup in an animated group. name: a-<name> in animations.css
   * (looping: bob, sway, laugh, talk, jump, sigh, breathe, float, twinkle, pulse, ring, buzz, glow, blink,
   *  hop, scroll, progress, spot; one-shot with once: pop, drop, fade, flash, cursor).
   * vars: extra CSS custom properties, e.g. { fx: '-60px' } for the cursor's start offset.
   */
  anim(name, markup, { delay = 0, dur, once = false, vars = {} } = {}) {
    const style = [`--d:${delay}s`];
    if (dur) style.push(`--t:${dur}s`);
    for (const [k, v] of Object.entries(vars)) style.push(`--${k}:${v}`);
    return `<g class="anim a-${name}${once ? ' once' : ''}" style="${style.join(';')}">${markup}</g>`;
  }

  /** Pop something in once, after `delay` seconds — the beat of a conversation. */
  pop(markup, delay = 0) {
    return this.anim('pop', markup, { delay, once: true });
  }

  /** Comic sound effect ("DING!", "RING!") in display lettering with a white outline. */
  sfx(x, y, str, { size = 24, color = '#ff6f61', rotate = -8, delay = 0, loop } = {}) {
    let t = `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="middle" class="display sfx"`
      + ` transform="rotate(${rotate} ${x} ${y})">${Svg.esc(str)}</text>`;
    if (loop) t = this.anim(loop, t, { delay });
    return this.pop(t, delay);
  }

  /** Three blinking dots: someone is typing. */
  typing(x, y, { paint = '#fff', delay = 0, dur = 1.1 } = {}) {
    const dots = [0, 1, 2].map(i =>
      this.anim('blink', `<circle cx="${x + 18 + i * 12}" cy="${y + 15}" r="3.5" fill="#888"/>`, { delay: i * 0.2 })).join('');
    return this.anim('flash', `<rect x="${x}" y="${y}" width="60" height="30" rx="15" ${Svg.paint(paint)} stroke="#00000018"/>${dots}`,
      { delay, dur, once: true });
  }

  /* ---------- Backgrounds ---------- */

  bg(paint = 'wall') {
    return `<rect width="${Scene.W}" height="${Scene.H}" ${Svg.paint(paint)}/>`;
  }

  /** Two halves with a jagged comic divider, for "two people, two places" shots. */
  splitBg(left, right) {
    return `<rect width="200" height="260" ${Svg.paint(left)}/>`
      + `<rect x="200" width="200" height="260" ${Svg.paint(right)}/>`
      + '<path d="M200 0 L192 40 L208 80 L192 120 L208 160 L192 200 L208 240 L200 260" stroke="#111" stroke-width="4" fill="none"/>';
  }

  /** points: [[x, y, r?], …]; they twinkle at staggered times. */
  stars(points, opacity = 1) {
    return points.map(([x, y, r = 1.5], i) =>
      this.anim('twinkle', `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${opacity}"/>`, { delay: i * 0.6 })).join('');
  }

  /* ---------- Text ---------- */

  /** display: true letters it in the shouty comic display font (Bangers) — for shouts and big labels. */
  text(x, y, str, { size = 13, weight, fill = '#333', anchor, italic, opacity, spacing, display } = {}) {
    let a = `x="${x}" y="${y}" font-size="${size}" fill="${fill}"`;
    if (display) a += ' class="display"';
    if (weight) a += ` font-weight="${weight}"`;
    if (anchor) a += ` text-anchor="${anchor}"`;
    if (italic) a += ' font-style="italic"';
    if (opacity !== undefined) a += ` opacity="${opacity}"`;
    if (spacing) a += ` letter-spacing="${spacing}"`;
    return `<text ${a}>${Svg.esc(str)}</text>`;
  }

  /**
   * Rounded speech bubble with centred text. tail: [x1,y1, x2,y2, x3,y3] triangle.
   * pop: seconds before it pops in (omit to show it straight away).
   */
  bubble(x, y, w, h, str, { paint = '#fff', color = '#333', size = 13, weight, italic, opacity, tail, stroke, display, pop } = {}) {
    const box = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${Svg.paint(paint)}${stroke ? ` stroke="${stroke}"` : ''}/>`;
    const label = this.text(x + w / 2, y + h / 2 + size * 0.36, str, { size, weight, italic, display, fill: color, anchor: 'middle' });
    const tip = tail ? `<path d="M${tail[0]} ${tail[1]} L${tail[2]} ${tail[3]} L${tail[4]} ${tail[5]}Z" ${Svg.paint(paint)}/>` : '';
    let body = box + tip + label;
    if (opacity !== undefined) body = `<g opacity="${opacity}">${body}</g>`;
    return pop === undefined ? body : this.pop(body, pop);
  }

  /** Thought bubble: little circles rising from (fromX, fromY) to a cloud. */
  thought(x, y, w, h, str, { fromX, fromY, size = 13, delay = 0 } = {}) {
    const dx = (x + w / 2 - fromX), dy = (y + h - fromY);
    const dot1 = this.pop(`<circle cx="${fromX + dx * 0.25}" cy="${fromY + dy * 0.25}" r="4" fill="#fff"/>`, delay);
    const dot2 = this.pop(`<circle cx="${fromX + dx * 0.55}" cy="${fromY + dy * 0.55}" r="6.5" fill="#fff"/>`, delay + 0.2);
    const cloud = this.pop(`<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#fff"/>`
      + this.text(x + w / 2, y + h / 2 + size * 0.36, str, { size, italic: true, anchor: 'middle' }), delay + 0.4);
    return dot1 + dot2 + cloud;
  }

  /* ---------- Props ---------- */

  /** Any shared drawing from SharedDefs by id (note, spark, heart, arrow, cursor…). */
  use(id, t = {}) {
    return `<use href="#${id}" transform="${Svg.transform(t)}"/>`;
  }

  /** Same prop at several places: list of transforms. */
  uses(id, list) {
    return list.map(t => this.use(id, t)).join('');
  }

  /** Props that twinkle (sparks) or float up (notes) at staggered times. */
  animated(id, name, list, { step = 0.5, dur } = {}) {
    return list.map((t, i) => this.anim(name, this.use(id, t), { delay: i * step, dur })).join('');
  }

  /**
   * A character bust (100×120 units before scaling).
   * The hand-drawn body and face sit in .person-body; AvatarLibrary swaps that group
   * for a library avatar and nudges .person-extras (phones, blush) to fit its face.
   * Faces: neutral, smile, laugh, sad, calm, wow, love.
   * anim: a looping motion (bob, sway, laugh, talk, jump, sigh); animDelay staggers it.
   */
  person(who, { x = 0, y = 0, scale = 1, rotate = 0, face = 'neutral', blush = false, phones = false, anim, animDelay = 0 } = {}) {
    const extras = (phones ? '<use href="#phones"/>' : '') + (blush ? '<use href="#blush"/>' : '');
    const g = `<g class="person" data-who="${who}" data-face="${face}" data-blush="${blush ? 1 : 0}" transform="${Svg.transform({ x, y, rotate, scale })}">`
      + `<g class="person-body"><use href="#${who}"/><use href="#f-${face}"/></g>`
      + (extras ? `<g class="person-extras">${extras}</g>` : '')
      + '</g>';
    return anim ? this.anim(anim, g, { delay: animDelay }) : g;
  }

  /** Desktop monitor. neck: [width, height]; base: width (0 for none). */
  monitor({ x, y, w, h, pad = 10, rx = 10, screen = 'ui', neck = [20, 16], base = 80 }) {
    const cx = x + w / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${Svg.BEZEL}"/>`
      + `<rect x="${x + pad}" y="${y + pad}" width="${w - 2 * pad}" height="${h - 2 * pad}" rx="4" ${Svg.paint(screen)}/>`
      + `<rect x="${cx - neck[0] / 2}" y="${y + h}" width="${neck[0]}" height="${neck[1]}" fill="${Svg.BEZEL}"/>`
      + (base ? `<rect x="${cx - base / 2}" y="${y + h + neck[1] - 2}" width="${base}" height="8" rx="4" fill="${Svg.BEZEL}"/>` : '');
  }

  /** Mobile phone. */
  phone({ x, y, w, h, inset = 10, top = 16, bottom = 16, rx = 18, screen = '#fff' }) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${Svg.BEZEL}"/>`
      + `<rect x="${x + inset}" y="${y + top}" width="${w - 2 * inset}" height="${h - top - bottom}" rx="10" ${Svg.paint(screen)}/>`;
  }

  /** Dashed circle with four clockwise arrows: the "routine" loop. spin: dashes run round. */
  loopRing(cx, cy, r, { spin = true } = {}) {
    const arrows = [45, 135, 225, 315].map(deg => {
      const a = deg * Math.PI / 180;
      const x = +(cx + r * Math.sin(a)).toFixed(1);
      const y = +(cy - r * Math.cos(a)).toFixed(1);
      return this.use('arrow', { x, y, rotate: deg });
    }).join('');
    return `<circle cx="${cx}" cy="${cy}" r="${r}" class="ring${spin ? ' spin' : ''}"/>${arrows}`;
  }

  /** Rounded label chip centred on (cx, cy). */
  chip(cx, cy, w, str, { paint = 'chip', color = '#fff', size = 13 } = {}) {
    return `<rect x="${cx - w / 2}" y="${cy - 13}" width="${w}" height="26" rx="13" ${Svg.paint(paint)}/>`
      + this.text(cx, cy + 5, str, { size, weight: 700, fill: color, anchor: 'middle' });
  }

  /**
   * The online game room on a monitor.
   * slots: four entries, each null (empty) or { who, face, highlight, anim }.
   * Header is either a title chip or an accent banner (the banner drops in after bannerDelay).
   */
  roomScreen({ title, banner, bannerDelay = 0.4, slots, footer, italic = false, waiting = false }) {
    let out = this.monitor({ x: 30, y: 14, w: 340, h: 212, pad: 10, neck: [20, 16] });
    if (banner) {
      out += this.anim('drop', '<rect x="64" y="34" width="272" height="34" rx="17" class="accent"/>'
        + this.text(200, 56, banner, { size: 14, weight: 700, fill: '#fff', anchor: 'middle' }), { delay: bannerDelay, once: true });
    } else if (title) {
      out += '<rect x="140" y="36" width="120" height="30" rx="15" class="chip"/>'
        + this.text(200, 56, title, { size: 13, weight: 700, fill: '#fff', anchor: 'middle', spacing: 1 });
    }
    out += slots.map((slot, i) => {
      const sx = 68 + i * 72;
      if (!slot) {
        return `<rect x="${sx}" y="80" width="62" height="96" rx="8" fill="none" stroke="#9aa3b0" stroke-width="2" stroke-dasharray="6 5"/>`
          + this.anim('blink', this.text(sx + 31, 138, '?', { size: 26, fill: '#9aa3b0', anchor: 'middle' }), { delay: i * 0.3, dur: 2 });
      }
      let card = `<rect x="${sx}" y="80" width="62" height="96" rx="8" fill="#fff"${slot.highlight ? ' style="stroke:var(--accent)" stroke-width="3"' : ''}/>`
        + this.person(slot.who, { x: sx + 6, y: 98, scale: 0.5, face: slot.face, anim: slot.anim })
        + this.text(sx + 31, 170, Character.get(slot.who).name, { size: 11, anchor: 'middle' });
      if (slot.highlight) card = this.anim('pulse', card, { dur: 1.4, delay: bannerDelay + 0.5 });
      return card;
    }).join('');
    if (footer) {
      out += this.text(waiting ? 186 : 200, 202, footer, { size: 13, fill: '#555', anchor: 'middle', italic });
      if (waiting) out += [0, 1, 2].map(i => this.anim('blink', `<circle cx="${262 + i * 8}" cy="198" r="2.5" fill="#555"/>`, { delay: i * 0.25 })).join('');
    }
    return out;
  }
}
