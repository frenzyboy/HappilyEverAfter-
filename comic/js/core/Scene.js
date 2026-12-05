/* Base class for every panel drawing.
   A subclass implements draw() and returns SVG markup for its canvas: 400×260 units
   unless it sets `static size = [w, h]` (wide, tall or small panels).
   Story data can pass arguments (new Scene(args)) and captions, which render() letters
   as caption boxes on top of the art.
   Shapes used by more than one scene live here as helper methods,
   and so does motion (anim/pop) — keyframes are in css/animations.css. */
class Scene {
  static size = [400, 260];
  /** Extra-wide panels are cut into stacked slices on phones (Panel); false keeps one piece (e.g. the tunnel). */
  static split = true;
  /** Sound effect played as the panel appears: a name from Sound.EFFECTS ('type', 'ding'…, 'none'). */
  static sound = 'chime';
  static W = 400;
  static H = 260;

  static #ids = 0;

  constructor(args = {}) {
    this.args = args;
  }

  /** An id unique on the page, for clipPaths, gradients and filters. */
  uid(prefix) {
    return `${prefix}-${++Scene.#ids}`;
  }

  get w() { return this.constructor.size[0]; }
  get h() { return this.constructor.size[1]; }

  /** How many slices this panel is cut into on phones (1 = shown whole). */
  get slices() {
    const aspect = this.w / this.h;
    return this.constructor.split && aspect >= 2.2 ? Math.max(2, Math.floor(aspect / 1.5)) : 1;
  }

  /** captions: [{ text, at: 'top'|'bottom', delay?, x?, y? }] — see captions(). */
  render(alt, captions = []) {
    return `<svg viewBox="0 0 ${this.w} ${this.h}" role="img" aria-label="${Svg.esc(alt)}">`
      + this.draw() + this.captions(captions) + '</svg>';
  }

  /** Slice i of n, cut left to right: a fresh drawing (its own ids) with a narrower viewBox. */
  renderSlice(i, n, captions = []) {
    const w = this.w / n;
    return `<svg viewBox="${i * w} 0 ${w} ${this.h}" aria-hidden="true">${this.draw()}${this.captions(captions)}</svg>`;
  }

  draw() {
    throw new Error(`${this.constructor.name} must implement draw()`);
  }

  /* ---------- Motion ---------- */

  /**
   * Wrap markup in an animated group. name: a-<name> in animations.css
   * (looping: bob, sway, laugh, talk, jump, sigh, breathe, float, twinkle, pulse, ring, buzz, glow, blink,
   *  hop, scroll, progress, spot, flow; one-shot with once: pop, drop, fade, flash, cursor).
   * vars: extra CSS custom properties, e.g. { fx: '-60px' } for the cursor's start offset.
   * origin: [x, y] pivot in canvas units, for rotating round a point (an arm round its shoulder).
   */
  anim(name, markup, { delay = 0, dur, once = false, vars = {}, origin } = {}) {
    const style = [`--d:${delay}s`];
    if (dur) style.push(`--t:${dur}s`);
    for (const [k, v] of Object.entries(vars)) style.push(`--${k}:${v}`);
    if (origin) style.push(`transform-box:view-box;transform-origin:${origin[0]}px ${origin[1]}px`);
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
    return `<rect width="${this.w}" height="${this.h}" ${Svg.paint(paint)}/>`;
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

  /* ---------- Lettering: captions, balloons, thoughts ---------- */

  /** Lettering size: panels in a row share a height, so it follows the height; very wide panels also scale with width. */
  get letter() {
    return Math.max(11, Math.round(Math.max(this.h * 0.055, this.w * 0.024)));
  }

  /**
   * Caption boxes (narration, Gab's inner voice). Top captions stack down from the top-left
   * and appear first; bottom captions stack up from the bottom-right and appear after the action.
   */
  captions(list) {
    if (!list.length) return '';
    const size = this.letter;
    const maxW = Math.max(150, Math.min(this.w * 0.62, this.w / this.slices - 12)); // never wider than a phone slice
    const boxes = list.map(c => ({ c, ...this.captionBox(c.text, { size, maxW }) }));
    let out = '';
    let top = 6;
    boxes.filter(b => b.c.at !== 'bottom').forEach((b, i) => {
      out += this.#placeCaption(b, b.c.x ?? 6, b.c.y ?? top, b.c.delay ?? 0.15 + i * 0.7);
      top += b.h + 4;
    });
    const bottoms = boxes.filter(b => b.c.at === 'bottom');
    let bottom = this.h - 6 - bottoms.reduce((sum, b) => sum + b.h + 4, -4);
    bottoms.forEach((b, i) => {
      out += this.#placeCaption(b, b.c.x ?? this.w - 6 - b.w, b.c.y ?? bottom, b.c.delay ?? 1.6 + i * 0.8);
      bottom += b.h + 4;
    });
    return out;
  }

  #placeCaption(box, x, y, delay) {
    return this.anim('fade', `<g transform="translate(${x},${y})">${box.svg}</g>`, { delay, once: true });
  }

  /** One yellow caption box at the origin, sized to its text: { svg, w, h }. */
  captionBox(str, { size = this.letter, maxW = 240 } = {}) {
    const per = size * 0.53;
    const lines = Svg.wrap(str, Math.floor((maxW - 16) / per));
    const w = Math.min(maxW, Math.max(...lines.map(l => l.length)) * per + 16);
    const h = lines.length * size * 1.2 + size * 0.7;
    const text = lines.map((l, i) => `<tspan x="8" y="${(size * 1.02 + i * size * 1.2).toFixed(1)}">${Svg.esc(l)}</tspan>`).join('');
    const svg = `<rect width="${w.toFixed(1)}" height="${h.toFixed(1)}" style="fill:var(--cap)" stroke="#111" stroke-width="1.5"/>`
      + `<text class="caption" font-size="${size}" font-weight="700" font-style="italic" fill="#1b1b1b">${text}</text>`;
    return { svg, w, h };
  }

  /** Centred lines of text with their first baseline at y. */
  lines(cx, y, lines, { size = 13, lh = 1.18, fill = '#1b1b1b', display, italic, weight } = {}) {
    let a = `font-size="${size}" fill="${fill}" text-anchor="middle"`;
    if (display) a += ' class="display"';
    if (italic) a += ' font-style="italic"';
    if (weight) a += ` font-weight="${weight}"`;
    return `<text ${a}>${lines.map((l, i) => `<tspan x="${cx}" y="${(y + i * size * lh).toFixed(1)}">${Svg.esc(l)}</tspan>`).join('')}</text>`;
  }

  /**
   * Speech balloon, w units wide; its height follows the wrapped text (this.lastH after the call).
   * tail: [x, y] — the tip, pointing at the speaker. pop: seconds before it pops in.
   * paint: a colour or mood class; dashed: a whisper or a voice from far away.
   */
  say(x, y, w, str, { size = 14, tail, pop, paint = '#fff', color = '#1b1b1b', display, italic, dashed, stroke = '#111' } = {}) {
    const lh = 1.18;
    const lines = Svg.wrap(str, Math.max(4, Math.floor((w - 18) / (size * (display ? 0.45 : 0.52)))));
    const h = lines.length * size * lh + size * 0.95;
    this.lastH = h;
    const rx = Math.min(h / 2, 16);
    const line = `stroke="${stroke}" stroke-width="1.6"${dashed ? ' stroke-dasharray="4 3"' : ''}`;
    let tailOut = '', tailFill = '';
    if (tail) {
      const [tx, ty] = tail;
      const vertical = ty > y + h || ty < y;
      let p1, p2, inward;
      if (vertical) {
        const ey = ty > y + h ? y + h : y;
        const bx = Math.min(Math.max(tx, x + rx + 8), x + w - rx - 8);
        p1 = [bx - 7, ey]; p2 = [bx + 7, ey]; inward = [0, ty > y + h ? -3 : 3];
      } else {
        const ex = tx > x + w ? x + w : x;
        const by = Math.min(Math.max(ty, y + h * 0.3), y + h * 0.7);
        p1 = [ex, by - 6]; p2 = [ex, by + 6]; inward = [tx > x + w ? -3 : 3, 0];
      }
      const tri = (a, b) => `M${a[0]} ${a[1]} L${tx} ${ty} L${b[0]} ${b[1]}Z`;
      tailOut = `<path d="${tri(p1, p2)}" ${Svg.paint(paint)} ${line} stroke-linejoin="round"/>`;
      const shrink = (p, s) => [p[0] + inward[0] + (vertical ? s : 0), p[1] + inward[1] + (vertical ? 0 : s)];
      tailFill = `<path d="${tri(shrink(p1, 1.5), shrink(p2, -1.5))}" ${Svg.paint(paint)}/>`;
    }
    const body = tailOut
      + `<rect x="${x}" y="${y}" width="${w}" height="${h.toFixed(1)}" rx="${rx}" ${Svg.paint(paint)} ${line}/>`
      + tailFill
      + this.lines(x + w / 2, y + size * 0.47 + size * 0.86, lines, { size, lh, fill: color, display, italic });
    return pop === undefined ? body : this.pop(body, pop);
  }

  /**
   * Hannah's voice: rounder, warmer and gold-edged, with a little sparkle at the tail.
   * Until Part 4 she is only a username and this balloon (no face).
   */
  herSay(x, y, w, str, { tail, pop, size = 14, quiet = false } = {}) {
    const balloon = this.say(x, y, w, str, { tail, size: quiet ? size - 2 : size, paint: '#fff3d2', stroke: '#b9800f' }); // Hannah's colours, the same in every mood
    const spark = tail ? this.anim('twinkle', `<path d="${this.#sparkPath(tail[0], tail[1], 6)}" style="fill:var(--gold)" stroke="#fff" stroke-width=".8"/>`, { dur: 1.4 }) : '';
    const out = balloon + spark;
    return pop === undefined ? out : this.pop(out, pop);
  }

  /** Her username as it shows on screen: a glowing gold tag. */
  herTag(cx, cy, { name = 'Hannah', size = 14, glow = true } = {}) {
    const w = name.length * size * 0.62 + 30;
    const halo = glow ? this.anim('glow', `<rect x="${cx - w / 2 - 6}" y="${cy - size - 6}" width="${w + 12}" height="${size * 2 + 12}" rx="${size + 6}" style="fill:var(--gold)" opacity=".45"/>`, { dur: 1.8 }) : '';
    return halo + `<rect x="${cx - w / 2}" y="${cy - size}" width="${w}" height="${size * 2}" rx="${size}" style="fill:var(--gold)" stroke="#111" stroke-width="1.5"/>`
      + `<path d="${this.#sparkPath(cx - w / 2 + 13, cy, 5)}" fill="#fff"/>`
      + this.text(cx + 7, cy + size * 0.36, name, { size, weight: 700, fill: '#3a2a10', anchor: 'middle' });
  }

  #sparkPath(x, y, r) {
    const q = r * 0.28;
    return `M${x} ${y - r} L${x + q} ${y - q} L${x + r} ${y} L${x + q} ${y + q} L${x} ${y + r} L${x - q} ${y + q} L${x - r} ${y} L${x - q} ${y - q}Z`;
  }

  /** Thought cloud with little circles rising from `from` ([x, y]). */
  think(x, y, w, str, { from, size = 13, delay = 0 } = {}) {
    const lh = 1.18;
    const lines = Svg.wrap(str, Math.max(4, Math.floor((w * 0.8 - 10) / (size * 0.52))));
    const h = lines.length * size * lh + size * 1.5;
    this.lastH = h;
    const cx = x + w / 2, cy = y + h / 2;
    let dots = '';
    if (from) {
      const [fx, fy] = from;
      const dx = cx - fx, dy = (cy + (fy > cy ? h / 2 : -h / 2)) - fy;
      dots = this.pop(`<circle cx="${fx + dx * 0.15}" cy="${fy + dy * 0.15}" r="3" fill="#fff" stroke="#111" stroke-width="1.2"/>`, delay)
        + this.pop(`<circle cx="${fx + dx * 0.45}" cy="${fy + dy * 0.45}" r="5.5" fill="#fff" stroke="#111" stroke-width="1.2"/>`, delay + 0.15);
    }
    const bumps = [0.18, 0.5, 0.82].map(t =>
      `<circle cx="${x + w * t}" cy="${y + 4}" r="${h * 0.32}" fill="#fff" stroke="#111" stroke-width="1.4"/>`
      + `<circle cx="${x + w * t}" cy="${y + h - 4}" r="${h * 0.32}" fill="#fff" stroke="#111" stroke-width="1.4"/>`).join('');
    const cloud = bumps
      + `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}" fill="#fff" stroke="#111" stroke-width="1.4"/>`
      + `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2 - 1.4}" ry="${h * 0.5 - 1.4}" fill="#fff"/>`
      + [0.18, 0.5, 0.82].map(t => `<circle cx="${x + w * t}" cy="${y + 5}" r="${h * 0.32 - 1.4}" fill="#fff"/><circle cx="${x + w * t}" cy="${y + h - 5}" r="${h * 0.32 - 1.4}" fill="#fff"/>`).join('')
      + this.lines(cx, y + size * 0.75 + size * 0.86, lines, { size, lh, italic: true });
    return dots + this.pop(cloud, delay + 0.3);
  }

  /* ---------- Bodies and room props ---------- */

  /** An arm from the shoulder (x1, y1) to a fist at (x2, y2), in shirt and skin colours. */
  arm(x1, y1, x2, y2, { width = 13 } = {}) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--shirt)" stroke-width="${width}" stroke-linecap="round"/>`
      + `<circle cx="${x2}" cy="${y2}" r="${(width * 0.62).toFixed(1)}" style="fill:var(--skin)"/>`;
  }

  /**
   * The recurring wall clock. Frozen in Gab's routine (Parts 1–2);
   * racing: the hands spin, once time starts flying with Hannah.
   */
  clock(cx, cy, r, { h = 11, m = 48, racing = false } = {}) {
    const hand = (deg, len, wdt) => {
      const a = deg * Math.PI / 180;
      return `<line x1="${cx}" y1="${cy}" x2="${(cx + len * Math.sin(a)).toFixed(1)}" y2="${(cy - len * Math.cos(a)).toFixed(1)}" stroke="#222" stroke-width="${wdt}" stroke-linecap="round"/>`;
    };
    const box = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none"/>`; // keeps the spin centred
    const ticks = [0, 90, 180, 270].map(d => {
      const a = d * Math.PI / 180;
      return `<circle cx="${(cx + r * 0.8 * Math.sin(a)).toFixed(1)}" cy="${(cy - r * 0.8 * Math.cos(a)).toFixed(1)}" r="${r * 0.07}" fill="#555"/>`;
    }).join('');
    let hourHand = hand((h % 12 + m / 60) * 30, r * 0.5, r * 0.13);
    let minuteHand = hand(m * 6, r * 0.75, r * 0.09);
    if (racing) {
      hourHand = this.anim('spin', box + hourHand, { dur: 6 });
      minuteHand = this.anim('spin', box + minuteHand, { dur: 0.7 });
    }
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eceae4" stroke="#222" stroke-width="${r * 0.12}"/>`
      + ticks + hourHand + minuteHand + `<circle cx="${cx}" cy="${cy}" r="${r * 0.08}" fill="#222"/>`;
  }

  /** A bed seen from the side: pillow on the left at (x, y), w units long. Gab lies on it with person(..., { rotate: -90 }). */
  bed(x, y, w = 240, { paint = 'chip' } = {}) {
    return `<rect x="${x - 20}" y="${y + 18}" width="${w + 30}" height="40" rx="6" fill="#00000040"/>`
      + `<ellipse cx="${x + 30}" cy="${y + 4}" rx="44" ry="18" fill="#d9dbe0"/>`
      + `<rect x="${x + 70}" y="${y - 30}" width="${w - 70}" height="62" rx="14" ${Svg.paint(paint)}/>`
      + `<path d="M${x + 80} ${y - 12} Q${x + w / 2 + 40} ${y - 22} ${x + w - 8} ${y - 10}" stroke="#00000025" stroke-width="3" fill="none"/>`;
  }

  /** A wall calendar page showing a weekday. */
  calendar(x, y, day, { w = 40 } = {}) {
    const h = w * 1.1;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#e9e9e6" stroke="#222" stroke-width="1.2"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="${h * 0.3}" rx="3" fill="#8e99a8"/>`
      + this.text(x + w / 2, y + h * 0.72, day, { size: w * 0.3, display: true, fill: '#333', anchor: 'middle' });
  }

  /* ---------- Props ---------- */

  /** One white lily: six pointed petals with a blush stripe, stamens, at (x, y); it pops open after `delay` and sways
      (the surprise bouquet, and the vase in Gab's room). */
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


  /** Any shared drawing from SharedDefs by id (note, spark, heart, arrow, cursor…). */
  use(id, t = {}) {
    return `<use href="#${id}" transform="${Svg.transform(t)}"/>`;
  }

  /** The apology book's heart: mended with a plaster, or cracked (crack: true). Centre ≈ (x, y + 4.5·scale). */
  mendedHeart(x, y, scale = 3, { crack = false } = {}) {
    const mark = crack
      ? '<path d="M0 1.5 L-1.8 4.5 L1.2 6.8 L-1 9.6 L0 12" fill="none" stroke="#3a2a24" stroke-width=".7" stroke-linejoin="round"/>'
      : '<g transform="translate(0 4.5) rotate(-32)"><rect x="-6.7" y="-1.95" width="13.4" height="3.9" rx="1.95" fill="#f6dfc2" stroke="#c9a77f" stroke-width=".35"/>'
        + '<rect x="-1.95" y="-1.4" width="3.9" height="2.8" rx=".5" fill="#e8c7a0"/></g>';
    return `<g transform="translate(${x} ${y}) scale(${scale})"><use href="#heart"/>${mark}</g>`;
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

  /** Big screen text such as VICTORY, in display lettering. */
  screenWord(cx, cy, str, { size = 40, fill = '#ffd36e' } = {}) {
    return `<text x="${cx}" y="${cy}" font-size="${size}" fill="${fill}" text-anchor="middle" class="display sfx" style="stroke:#222">${Svg.esc(str)}</text>`;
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
