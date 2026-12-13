/* Gab's gym, the front wall: the weights. A squat rack with a loaded barbell, a dumbbell rack (two rows), a flat
   bench with a dumbbell on it, kettlebells on the floor, plates on a plate tree, a "NO EXCUSES" sign. */
class GymWeightsWall extends GymWallScene {
  static label = 'Weights';
  static focus = [60, 1050];   // phones: the rack, the bench and the dumbbells
  static alt = 'His weights: a squat rack with a loaded barbell, a bench, a rack of dumbbells, kettlebells and a tree of weight plates.';

  #plate(x, y, r, c) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.iron}" stroke="#111" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#555"/><circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="none" stroke="#ffffff20" stroke-width="2"/>`;
  }

  /** The squat rack, x to x + 260, with the barbell on its hooks. */
  #rack(x, c) {
    const F = HannahWallScene.FLOOR, top = F - 330, bar = F - 200;
    return `<path d="M${x} ${F} V${top} M${x + 260} ${F} V${top} M${x} ${top + 6} H${x + 260}" stroke="${c.iron}" stroke-width="14"/>`
      + `<path d="M${x - 14} ${F} h42 M${x + 232} ${F} h42" stroke="${c.iron}" stroke-width="10"/>`
      + Array.from({ length: 12 }, (_, i) => `<circle cx="${x}" cy="${top + 30 + i * 24}" r="2" fill="#888"/><circle cx="${x + 260}" cy="${top + 30 + i * 24}" r="2" fill="#888"/>`).join('')
      + `<rect x="${x - 6}" y="${bar + 4}" width="22" height="8" fill="${c.stripe}"/><rect x="${x + 244}" y="${bar + 4}" width="22" height="8" fill="${c.stripe}"/>`
      + `<rect x="${x - 70}" y="${bar - 4}" width="400" height="8" rx="3" fill="#b9bec6" stroke="#111" stroke-width="1"/>`
      + this.#plate(x - 40, bar, 42, c) + this.#plate(x - 24, bar, 34, c) + this.#plate(x + 300, bar, 42, c) + this.#plate(x + 284, bar, 34, c);
  }

  /** The dumbbell rack, two shelves of dumbbells growing in size. */
  #dumbbells(x, c) {
    const F = HannahWallScene.FLOOR;
    let out = `<path d="M${x} ${F} l20 -130 M${x + 300} ${F} l-20 -130" stroke="${c.iron}" stroke-width="10"/>`
      + `<rect x="${x + 10}" y="${F - 134}" width="280" height="10" fill="${c.iron}"/><rect x="${x + 4}" y="${F - 64}" width="292" height="10" fill="${c.iron}"/>`;
    for (let i = 0; i < 5; i++) {
      out += this.dumbbell(x + 40 + i * 55, F - 146, c, 0.6 + i * 0.05) + this.dumbbell(x + 40 + i * 55, F - 78, c, 0.85 + i * 0.05);
    }
    return out;
  }

  draw() {
    const c = this.colors, F = HannahWallScene.FLOOR;
    const plateTree = `<path d="M1000 ${F} V${F - 160} M970 ${F} h60" stroke="${c.iron}" stroke-width="8"/>`
      + this.#plate(1000, F - 140, 26, c) + this.#plate(1000, F - 92, 34, c) + this.#plate(1000, F - 40, 40, c);
    return [
      this.gymShell(c),
      `<rect x="420" y="60" width="260" height="56" rx="8" fill="${c.iron}" stroke="#111" stroke-width="2"/>`,
      this.text(550, 99, 'NO EXCUSES', { size: 32, display: true, fill: c.stripe, anchor: 'middle', spacing: 3 }),
      this.#rack(140, c),
      // the bench, a dumbbell on it
      `<rect x="440" y="${F - 70}" width="180" height="20" rx="6" fill="${c.pad}" stroke="#111" stroke-width="1.6"/>`,
      `<path d="M458 ${F - 50} V${F} M602 ${F - 50} V${F} M446 ${F} h24 M590 ${F} h24" stroke="${c.iron}" stroke-width="8"/>`,
      this.dumbbell(540, F - 82, c, 0.8),
      this.#dumbbells(640, c),
      this.kettlebell(480, c, 0.8), this.kettlebell(530, c, 0.6),
      plateTree,
      this.bottle(596, F - 70, c),
      this.nightVeil()
    ].join('');
  }
}
