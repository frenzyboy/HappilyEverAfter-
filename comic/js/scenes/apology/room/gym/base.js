/* Gab's gym (GymRoom, through the KNOCK! door in his room). Four walls, GymWallScene subclasses in this folder
   (weights.js, cardio.js, boxing.js, mirror.js), listed in GymRoom.WALLS. Light walls with an orange stripe, a black
   rubber floor. Built on HannahWallScene for the shared room pieces (shell, light switch shading,
   night wash, plant, glow), with its own palette. Follows the mood (1 grey, 2 warming, 3 full colour) and the night.
   args: { mood, night, weather, lights } */
class GymWallScene extends HannahWallScene {
  get colors() {
    const c = [
      null,
      { wall: '#a9adb3', wall2: '#9a9ea5', floor: '#3a3c40', trim: '#7d8188', cover: '#8e939a', accent: '#8a8e96', rug: '#55585e', wood: '#7a706a', glass: '#c4ccd4', stripe: '#8e9299', iron: '#3a3d44', pad: '#5f636a' },
      { wall: '#dcdde3', wall2: '#c9ccd6', floor: '#33353b', trim: '#e08a4e', cover: '#b9c2d0', accent: '#e08a4e', rug: '#5a6a8a', wood: '#a8785a', glass: '#cfe2f0', stripe: '#e08a4e', iron: '#2f323a', pad: '#4767a0' },
      { wall: '#eef0f4', wall2: '#dde2ea', floor: '#2b2e33', trim: '#ff7a2e', cover: '#c9d6e6', accent: '#ff7a2e', rug: '#2f6fd0', wood: '#b9825c', glass: '#d7ecfa', stripe: '#ff7a2e', iron: '#2a2d33', pad: '#2f6fd0' }
    ][Math.min(3, Math.max(1, this.mood))];
    return this.shade(c, 0.4);
  }

  /** The gym shell: wall, an orange stripe, black rubber floor tiles. */
  gymShell(c) {
    const F = HannahWallScene.FLOOR;
    return this.herShell(c)
      + `<rect x="-3000" y="${F - 150}" width="7100" height="16" fill="${c.stripe}"/>`
      + `<path d="${Array.from({ length: 30 }, (_, i) => `M${-200 + i * 90} ${F} V${F + 400}`).join(' ')}" stroke="#00000030" stroke-width="2"/>`;
  }

  /** A dumbbell lying at (x, y), size k. */
  dumbbell(x, y, c, k = 1) {
    return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-22" y="-3" width="44" height="6" fill="#9aa0aa"/>`
      + `<rect x="-30" y="-12" width="12" height="24" rx="3" fill="${c.iron}" stroke="#111" stroke-width="1.2"/><rect x="18" y="-12" width="12" height="24" rx="3" fill="${c.iron}" stroke="#111" stroke-width="1.2"/></g>`;
  }

  /** A kettlebell standing on the floor at x, size k. */
  kettlebell(x, c, k = 1, y = HannahWallScene.FLOOR) {
    return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 0 a24 24 0 1 1 44 0z" fill="${c.iron}" stroke="#111" stroke-width="1.6"/>`
      + `<path d="M-12 -38 a12 12 0 0 1 24 0" fill="none" stroke="${c.iron}" stroke-width="7"/><path d="M-12 -38 a12 12 0 0 1 24 0" fill="none" stroke="#111" stroke-width="1" opacity=".5"/></g>`;
  }

  /** A water bottle standing at (x, y). */
  bottle(x, y, c) {
    return `<rect x="${x - 8}" y="${y - 40}" width="16" height="40" rx="5" fill="${c.pad}" stroke="#111" stroke-width="1.4"/>`
      + `<rect x="${x - 5}" y="${y - 48}" width="10" height="9" rx="2" fill="#222"/><rect x="${x - 8}" y="${y - 28}" width="16" height="8" fill="#fff" opacity=".5"/>`;
  }
}
