/* The door wall (behind you at the desk): the room's own door with his hoodie on the hook, a corkboard of
   photos, the cat's bowl and bed, and the door to the gym room. Clicking that door (data-act="door")
   swings it open on a peek into his home gym; clicking again closes it (Room toggles .open). */
class DoorWallScene extends RoomWallScene {
  static label = 'Door';
  static focus = [80, 1080];
  static alt = "The room's door with a hoodie on the hook, a corkboard of photos, the cat's bowl and bed, and a door marked GYM.";

  #gymDoor() {
    const x = 700, y = 150, w = 172, h = 322, clip = this.uid('gym');
    const peek = [
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#cfd6e0"/>`,
      `<rect x="${x}" y="${y + h - 70}" width="${w}" height="70" fill="#3a3f4b"/>`,
      `<rect x="${x + 96}" y="${y + 40}" width="62" height="150" fill="#e9f4ff" stroke="#9aa6b8" stroke-width="3"/>`,   // a mirror
      `<path d="M${x + 106} ${y + 60} l30 -14 M${x + 110} ${y + 80} l40 -20" stroke="#fff" stroke-width="4"/>`,
      // the punching bag on its chain
      `<path d="M${x + 50} ${y} V${y + 40}" stroke="#555" stroke-width="3"/>`,
      this.anim('sway', `<rect x="${x + 30}" y="${y + 40}" width="40" height="120" rx="16" fill="#a3304b" stroke="#111" stroke-width="2"/><path d="M${x + 30} ${y + 70} h40 M${x + 30} ${y + 130} h40" stroke="#111" stroke-width="2"/>`, { dur: 2.4 }),
      // the dumbbell rack and a bench
      `<rect x="${x + 100}" y="${y + 230}" width="64" height="40" fill="#2f323d" stroke="#111" stroke-width="1.6"/>`,
      [0, 1].map(i => `<g transform="translate(${x + 110} ${y + 238 + i * 18})"><rect x="0" y="-4" width="44" height="6" fill="#999"/><rect x="-4" y="-8" width="10" height="14" rx="2" fill="#111"/><rect x="38" y="-8" width="10" height="14" rx="2" fill="#111"/></g>`).join(''),
      `<rect x="${x + 8}" y="${y + 232}" width="80" height="12" rx="4" fill="#2f323d" stroke="#111" stroke-width="1.6"/><path d="M${x + 20} ${y + 244} v30 M${x + 76} ${y + 244} v30" stroke="#111" stroke-width="4"/>`,
      `<path d="M${x + 4} ${y + 296} h60" stroke="#fff27a" stroke-width="6" stroke-linecap="round"/>`   // a towel on the floor
    ].join('');
    // the door itself: it swings open round its hinge (left edge), CSS on .door-leaf
    const leaf = `<g class="door-leaf"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7a5a44" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 18}" y="${y + 20}" width="${w - 36}" height="120" rx="3" fill="none" stroke="#5e4433" stroke-width="3"/>`
      + `<rect x="${x + 18}" y="${y + 160}" width="${w - 36}" height="140" rx="3" fill="none" stroke="#5e4433" stroke-width="3"/>`
      + `<circle cx="${x + w - 20}" cy="${y + 160}" r="7" fill="#e0a400" stroke="#111" stroke-width="1.4"/>`
      + `<g transform="translate(${x + w / 2} ${y + 80})"><rect x="-26" y="-8" width="52" height="16" rx="2" fill="#2f323d"/><rect x="-36" y="-16" width="14" height="32" rx="3" fill="#2f323d"/><rect x="22" y="-16" width="14" height="32" rx="3" fill="#2f323d"/></g></g>`;
    const body = `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`
      + `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 12}" fill="#e9e4dc" stroke="#111" stroke-width="2"/>`
      + `<g clip-path="url(#${clip})">${peek}</g>${leaf}`
      // its sign over the frame
      + `<rect x="${x + w / 2 - 54}" y="${y - 62}" width="108" height="40" rx="6" fill="#2f323d" stroke="#111" stroke-width="2"/>`
      + this.text(x + w / 2, y - 32, 'GYM 💪', { size: 26, display: true, fill: '#fff27a', anchor: 'middle', spacing: 2 });
    return this.button('door', 'Open the door to the gym', body, { cls: 'svg-door', data: { door: 'gym' } });
  }

  /** The polaroid pinned on the corkboard: room.photos.wall, over her drawing (kept inside the print, shown if the file isn't here). */
  #pinned() {
    const clip = this.uid('pinned');
    return this.photoButton('wall', '<g transform="translate(430 128) rotate(-5)"><rect width="74" height="86" fill="#fff" stroke="#111" stroke-width="1.2"/>'
      + `<clipPath id="${clip}"><rect x="6" y="6" width="62" height="60"/></clipPath><rect x="6" y="6" width="62" height="60" fill="#ffd9e2"/>`
      + `<g clip-path="url(#${clip})"><g class="mood-3">${this.person('hannah', { x: 8, y: 6, scale: 0.58, face: 'smile' })}</g></g>`
      + `${this.realPhoto('wall', 6, 6, 62, 60)}</g>`);
  }

  draw() {
    const m = this.mood;
    return [
      this.shell(),
      '<ellipse cx="560" cy="566" rx="340" ry="40" fill="#5d5270" opacity=".4"/>',
      // the room's door, a hook with his hoodie
      '<rect x="98" y="138" width="196" height="334" fill="#e9e4dc" stroke="#111" stroke-width="2"/>',
      '<rect x="110" y="150" width="172" height="322" fill="#8a6a55" stroke="#111" stroke-width="2"/>',
      '<rect x="128" y="170" width="136" height="120" rx="3" fill="none" stroke="#6b4f3e" stroke-width="3"/><rect x="128" y="310" width="136" height="140" rx="3" fill="none" stroke="#6b4f3e" stroke-width="3"/>',
      '<circle cx="132" cy="320" r="7" fill="#e0a400" stroke="#111" stroke-width="1.4"/>',
      '<rect x="160" y="200" width="70" height="40" rx="4" fill="#f4e4c1" stroke="#3a2a24" stroke-width="1.6"/>',
      this.text(195, 226, 'KNOCK!', { size: 15, display: true, fill: '#a3304b', anchor: 'middle' }),
      '<path d="M320 196 h20" stroke="#333" stroke-width="5" stroke-linecap="round"/>',
      '<path d="M330 198 Q300 220 302 300 Q306 340 330 344 Q356 340 360 300 Q362 220 330 198Z" style="fill:var(--shirt)" stroke="#111" stroke-width="1.8"/>',
      '<path d="M314 240 q16 10 32 0" stroke="#00000040" stroke-width="3" fill="none"/>',
      // the corkboard: photos, a ticket, notes; the pinned photo of Hannah is room.photos.wall (click: it zooms up),
      // her drawing in full colour if the file isn't here
      '<rect x="400" y="110" width="240" height="190" rx="4" fill="#c9a06a" stroke="#6b4f3e" stroke-width="8"/>',
      this.#pinned(),
      '<circle cx="467" cy="128" r="4" fill="#e0566f"/>',
      '<g transform="translate(520 140) rotate(4)"><rect width="90" height="40" fill="#fff6e8" stroke="#111" stroke-width="1"/><path d="M8 12 h60 M8 22 h44" stroke="#999" stroke-width="3"/><path d="M72 0 v40" stroke="#999" stroke-dasharray="3 3"/></g>',
      '<g transform="translate(540 214) rotate(-3)"><rect width="70" height="60" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="5" y="5" width="60" height="40" fill="#c8e6ff"/><path d="M5 45 l20 -18 l14 10 l12 -8 l14 16z" fill="#7d8a76"/></g>',
      '<g transform="translate(436 240) rotate(6)"><rect width="44" height="44" fill="#fff27a"/><path d="M8 14 h28 M8 24 h20" stroke="#b9a640" stroke-width="2"/></g>',
      // the gym door
      this.#gymDoor(),
      // the cats' corner: their bed (Max sleeps in it in mood 1) and bowls
      '<ellipse cx="990" cy="520" rx="70" ry="26" fill="#a3304b" stroke="#111" stroke-width="2"/><ellipse cx="990" cy="514" rx="52" ry="16" fill="#f4c4cc"/>',
      '<path d="M920 572 h36 l-4 -14 h-28z" fill="#4767a0" stroke="#111" stroke-width="1.6"/><path d="M966 576 h36 l-4 -14 h-28z" fill="#e0a400" stroke="#111" stroke-width="1.6"/>',
      '<circle cx="932" cy="556" r="3" fill="#8a5a3a"/><circle cx="942" cy="555" r="3" fill="#8a5a3a"/>',
      m === 1 ? this.pet(1, 990, 526, { pose: 'sleep', scale: 0.9 }) : '',
      this.text(990, 600, (this.args.pets || []).map(p => p.name).join(' & '), { size: 15, display: true, fill: '#f4e4c1', anchor: 'middle', spacing: 1 }),
      m === 1 ? this.paperBall(640, 590) : ''
    ].join('');
  }
}
