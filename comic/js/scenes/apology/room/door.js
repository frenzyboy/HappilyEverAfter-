/* The door wall (behind you at the desk): the door to his gym (KNOCK! on it) with his hoodie on the hook, a
   corkboard of photos, the cat's bowl and bed, and the door to his game room. Clicking a door (data-act="door",
   data-door="gym" | "game") swings it open on a peek inside, then Room opens GymRoom or GameRoom. */
class DoorWallScene extends RoomWallScene {
  static label = 'Door';
  static focus = [80, 1080];
  static alt = "A door marked GYM with KNOCK! on it and a hoodie on the hook, a corkboard of photos, the cat's bowl and bed, and a door marked GAME ROOM.";

  #gameDoor() {
    const x = 700, y = 150, w = 172, h = 322, clip = this.uid('game');
    const peek = [
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#23253a"/>`,
      `<rect x="${x}" y="${y + h - 60}" width="${w}" height="60" fill="#1b1d2c"/>`,
      this.anim('glow', `<rect x="${x}" y="${y + 14}" width="${w}" height="6" fill="#ff4fd8"/>`, { dur: 2 }),
      // a glowing screen, a shelf of figures
      `<rect x="${x + 70}" y="${y + 70}" width="92" height="58" rx="4" fill="#111" stroke="#7c5cff" stroke-width="3"/>`,
      `<rect x="${x + 76}" y="${y + 76}" width="80" height="46" fill="#3a5bd0"/><path d="M${x + 76} ${y + 112} l20 -16 l16 10 l18 -18 l26 24z" fill="#6fe0a0"/>`,
      `<rect x="${x + 6}" y="${y + 150}" width="60" height="8" fill="#5a4636"/>`,
      [0, 1, 2].map(i => `<rect x="${x + 12 + i * 18}" y="${y + 126}" width="12" height="24" rx="3" fill="${['#ff6f61', '#3ff0ff', '#ffd34e'][i]}"/><circle cx="${x + 18 + i * 18}" cy="${y + 122}" r="7" fill="#f2c9a6" stroke="#111"/>`).join(''),
      // the arcade's light and a beanbag
      `<path d="M${x + 110} ${y + h} q-6 -70 30 -84 q40 6 32 84z" fill="#7c5cff" stroke="#111" stroke-width="2"/>`,
      this.anim('twinkle', `<rect x="${x + 16}" y="${y + 200}" width="40" height="30" rx="4" fill="#3ff0ff" opacity=".6"/>`, { dur: 1.4 })
    ].join('');
    // the door itself: it swings open round its hinge (left edge), CSS on .door-leaf
    const leaf = `<g class="door-leaf"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7a5a44" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 18}" y="${y + 20}" width="${w - 36}" height="120" rx="3" fill="none" stroke="#5e4433" stroke-width="3"/>`
      + `<rect x="${x + 18}" y="${y + 160}" width="${w - 36}" height="140" rx="3" fill="none" stroke="#5e4433" stroke-width="3"/>`
      + `<circle cx="${x + w - 20}" cy="${y + 160}" r="7" fill="#e0a400" stroke="#111" stroke-width="1.4"/>`
      // a gamepad on the door
      + `<g transform="translate(${x + w / 2} ${y + 80})"><path d="M-34 -10 q-14 0 -16 22 q0 14 12 12 l10 -10 h56 l10 10 q12 2 12 -12 q-2 -22 -16 -22z" fill="#2f323d"/>`
      + `<path d="M-30 0 h12 M-24 -6 v12" stroke="#e0a400" stroke-width="3"/><circle cx="22" cy="-2" r="3" fill="#ff6f61"/><circle cx="30" cy="4" r="3" fill="#3ff0ff"/></g></g>`;
    const body = `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`
      + `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 12}" fill="#e9e4dc" stroke="#111" stroke-width="2"/>`
      + `<g clip-path="url(#${clip})">${peek}</g>${leaf}`
      // its sign over the frame
      + `<rect x="${x + w / 2 - 70}" y="${y - 62}" width="140" height="40" rx="6" fill="#2f323d" stroke="#111" stroke-width="2"/>`
      + this.text(x + w / 2, y - 32, 'GAME ROOM', { size: 22, display: true, fill: '#fff27a', anchor: 'middle', spacing: 2 });
    return this.button('door', 'Open the door to the game room', body, { cls: 'svg-door', data: { door: 'game' } });
  }

  /** The KNOCK! door: his gym. It swings open (hinge on the right, the knob is on the left) on a peek of the gym
      (rubber floor, a mirror, a dumbbell rack, a kettlebell), then Room opens GymRoom. */
  #gymDoor() {
    const x = 110, y = 150, w = 172, h = 322, clip = this.uid('gym');
    const peek = [
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dfe4ea"/>`,
      `<rect x="${x}" y="${y + h - 70}" width="${w}" height="70" fill="#2b2e33"/>`,
      `<rect x="${x}" y="${y + 40}" width="${w}" height="10" fill="#ff7a2e"/>`,
      // a mirror, a dumbbell rack, a kettlebell
      `<rect x="${x + 20}" y="${y + 70}" width="90" height="150" fill="#bfe0f2" stroke="#8a96a3" stroke-width="4"/><path d="M${x + 34} ${y + 90} l30 -14 M${x + 34} ${y + 116} l50 -26" stroke="#ffffff90" stroke-width="5"/>`,
      `<rect x="${x + 100}" y="${y + 230}" width="66" height="8" fill="#555"/>`,
      [0, 1, 2].map(i => `<rect x="${x + 106 + i * 20}" y="${y + 220}" width="6" height="10" fill="#222"/><rect x="${x + 112 + i * 20}" y="${y + 223}" width="6" height="4" fill="#888"/>`).join(''),
      `<path d="M${x + 44} ${y + h - 6} a18 18 0 1 1 36 0z" fill="#2f323d"/><path d="M${x + 50} ${y + h - 34} a12 10 0 0 1 24 0" fill="none" stroke="#2f323d" stroke-width="5"/>`
    ].join('');
    // the door: it swings round its hinge on the right (.door-leaf.hinge-r)
    const leaf = `<g class="door-leaf hinge-r"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8a6a55" stroke="#111" stroke-width="2"/>`
      + `<rect x="${x + 18}" y="${y + 20}" width="${w - 36}" height="120" rx="3" fill="none" stroke="#6b4f3e" stroke-width="3"/><rect x="${x + 18}" y="${y + 160}" width="${w - 36}" height="140" rx="3" fill="none" stroke="#6b4f3e" stroke-width="3"/>`
      + `<circle cx="${x + 22}" cy="${y + 170}" r="7" fill="#e0a400" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${x + 50}" y="${y + 50}" width="70" height="40" rx="4" fill="#f4e4c1" stroke="#3a2a24" stroke-width="1.6"/>`
      + this.text(x + 85, y + 76, 'KNOCK!', { size: 15, display: true, fill: '#a3304b', anchor: 'middle' })
      // a dumbbell on the door
      + `<g transform="translate(${x + 85} ${y + 230})"><rect x="-26" y="-3" width="52" height="6" fill="#555"/><rect x="-34" y="-14" width="10" height="28" rx="2" fill="#2f323d"/><rect x="24" y="-14" width="10" height="28" rx="2" fill="#2f323d"/></g></g>`;
    const body = `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`
      + `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 12}" fill="#e9e4dc" stroke="#111" stroke-width="2"/>`
      + `<g clip-path="url(#${clip})">${peek}</g>${leaf}`
      + `<rect x="${x + w / 2 - 40}" y="${y - 62}" width="80" height="40" rx="6" fill="#2f323d" stroke="#111" stroke-width="2"/>`
      + this.text(x + w / 2, y - 32, 'GYM', { size: 22, display: true, fill: '#ff9a4e', anchor: 'middle', spacing: 2 });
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
      // the door to his gym (KNOCK! on it), a hook with his hoodie
      this.#gymDoor(),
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
      // the game room door
      this.#gameDoor(),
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
