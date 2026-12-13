/* Hannah's studio, the front wall: the vocal booth. Through its big window: foam walls, the microphone with a pop
   filter and her headphones on its stand, a music stand with lyrics. A "● RECORDING" light over it, a "Quiet please ♪"
   sign under the glass, foam panels on both sides, a stool and a plant. */
class StudioBoothWall extends StudioWallScene {
  static label = 'Booth';
  static focus = [230, 870];   // phones: the booth
  static alt = 'The vocal booth of her studio: a microphone with a pop filter behind glass, a music stand with lyrics and a RECORDING light.';

  #booth(c) {
    const F = HannahWallScene.FLOOR, x = 300, w = 500, top = 100, gx = x + 22, gy = top + 24, gw = w - 44, gh = 240, clip = this.uid('booth');
    const mx = x + 230, my = gy + 110;
    const inside = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="${c.foam2}"/>`
      + this.foam(gx + 4, gy + 4, 10, 4, c)
      + `<rect x="${gx}" y="${gy + 196}" width="${gw}" height="44" fill="${MapScene.mix(c.floor, '#000000', 0.25)}"/>`
      // the mic on its stand, the pop filter in front, her headphones hung on the stand
      + `<path d="M${mx} ${gy + 236} V${my + 20}" stroke="#222" stroke-width="5"/>`
      + `<path d="M${mx - 24} ${gy + 238} L${mx} ${gy + 226} L${mx + 24} ${gy + 238}" stroke="#222" stroke-width="4" fill="none"/>`
      + `<rect x="${mx - 11}" y="${my - 30}" width="22" height="50" rx="11" fill="#3b3b44" stroke="#111" stroke-width="1.8"/>`
      + `<rect x="${mx - 11}" y="${my - 30}" width="22" height="22" rx="11" fill="#9aa0aa" stroke="#111" stroke-width="1.4"/>`
      + `<path d="M${mx - 34} ${my - 14} q-18 -30 -14 -40" stroke="#333" stroke-width="2.4" fill="none"/>`
      + `<circle cx="${mx - 42}" cy="${my - 6}" r="24" fill="#11111166" stroke="#111" stroke-width="2.4"/>`
      + `<path d="M${mx - 58} ${my - 6} h32 M${mx - 42} ${my - 22} v32 M${mx - 54} ${my - 18} l24 24 M${mx - 30} ${my - 18} l-24 24" stroke="#ffffff30" stroke-width="1"/>`
      + `<path d="M${mx + 6} ${my + 52} a16 16 0 0 1 32 0" fill="none" stroke="${c.accent}" stroke-width="5"/>`
      + `<rect x="${mx + 2}" y="${my + 50}" width="10" height="16" rx="4" fill="${c.cover}" stroke="#111"/><rect x="${mx + 32}" y="${my + 50}" width="10" height="16" rx="4" fill="${c.cover}" stroke="#111"/>`
      // the music stand with lyrics
      + `<path d="M${x + 380} ${gy + 236} V${gy + 140}" stroke="#222" stroke-width="4"/>`
      + `<path d="M${x + 352} ${gy + 140} l56 0 l-6 -60 l-44 0z" fill="#fffdf6" stroke="#111" stroke-width="1.6"/>`
      + [0, 1, 2, 3].map(l => `<path d="M${x + 362} ${gy + 96 + l * 10} h${32 - (l % 2) * 10}" stroke="#888" stroke-width="2"/>`).join('')
      + this.text(x + 380, gy + 90, '♪ take 3', { size: 11, fill: c.trim, anchor: 'middle', weight: 700 });
    return `<rect x="${x}" y="${top}" width="${w}" height="${F - top}" fill="${c.wood}" stroke="#111" stroke-width="2"/>`
      + `<defs><clipPath id="${clip}"><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}"/></clipPath></defs>`
      + `<g clip-path="url(#${clip})">${inside}</g>`
      + `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="${c.glass}" opacity=".18" stroke="#111" stroke-width="2"/>`
      + `<path d="M${gx + 30} ${gy + 20} l60 -10 M${gx + 30} ${gy + 40} l100 -18 M${gx + gw - 120} ${gy + gh - 20} l90 -16" stroke="#ffffff55" stroke-width="5" stroke-linecap="round"/>`
      + `<rect x="${x + w / 2 - 100}" y="${gy + gh + 30}" width="200" height="44" rx="8" fill="#fff6e8" stroke="#111" stroke-width="1.6"/>`
      + this.text(x + w / 2, gy + gh + 60, 'Quiet please ♪', { size: 22, display: true, fill: c.trim, anchor: 'middle', spacing: 1 });
  }

  #stool(x, c) {
    const F = HannahWallScene.FLOOR;
    return `<ellipse cx="${x}" cy="${F - 80}" rx="34" ry="9" fill="${c.cover}" stroke="#111" stroke-width="1.8"/>`
      + `<path d="M${x - 22} ${F - 74} L${x - 30} ${F} M${x + 22} ${F - 74} L${x + 30} ${F} M${x} ${F - 72} V${F}" stroke="#333" stroke-width="4"/>`
      + `<path d="M${x - 26} ${F - 34} h52" stroke="#333" stroke-width="3"/>`;
  }

  draw() {
    const c = this.colors;
    return [
      this.herShell(c),
      this.foam(30, 90, 5, 6, c),
      this.foam(830, 90, 5, 6, c),
      this.recLight(550, 50),
      this.#booth(c),
      this.#stool(870, c),
      this.plant(200, c),
      this.nightVeil()
    ].join('');
  }
}
