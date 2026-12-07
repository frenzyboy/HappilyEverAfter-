/* Reusable SVG drawings, referenced from scenes with <use href="#id">.
   Characters are 100×120-unit busts; faces (f-<name>) are drawn in the same box. */
class SharedDefs {
  static ID = 'shared-defs';

  static CHARACTERS = `
    <g id="gab">
      <path style="fill:var(--shirt)" d="M12 120 Q14 82 50 80 Q86 82 88 120 Z"/>
      <rect style="fill:var(--skin)" x="43" y="62" width="14" height="20"/>
      <circle style="fill:var(--skin)" cx="50" cy="45" r="26"/>
      <path style="fill:var(--hair)" d="M23 44 Q21 14 50 15 Q79 14 77 44 Q72 30 60 31 Q50 22 40 30 Q30 30 23 44 Z"/>
    </g>
    <g id="hannah">
      <path style="fill:var(--hairH)" d="M21 46 Q19 12 50 13 Q81 12 79 46 L83 100 Q50 108 17 100 Z"/>
      <path style="fill:var(--her)" d="M12 120 Q14 82 50 80 Q86 82 88 120 Z"/>
      <rect style="fill:var(--skin)" x="43" y="62" width="14" height="20"/>
      <circle style="fill:var(--skin)" cx="50" cy="45" r="25"/>
      <path style="fill:var(--hairH)" d="M24 42 Q25 16 50 16 Q75 16 76 42 Q66 28 50 29 Q34 28 24 42 Z"/>
      <circle style="fill:var(--accent)" cx="70" cy="25" r="4.5"/>
    </g>
    <!-- Bodies only (shirt + neck), drawn under head-only avatar styles -->
    <g id="torso-gab">
      <path style="fill:var(--shirt)" d="M12 120 Q14 82 50 80 Q86 82 88 120 Z"/>
      <path d="M40 81 L50 92 L60 81" fill="none" stroke="#00000033" stroke-width="2"/>
      <rect style="fill:var(--skin)" x="43" y="60" width="14" height="22" rx="3"/>
    </g>
    <g id="torso-hannah">
      <path style="fill:var(--her)" d="M14 120 Q16 84 50 82 Q84 84 86 120 Z"/>
      <path d="M40 83 Q50 94 60 83" fill="none" stroke="#00000033" stroke-width="2"/>
      <rect style="fill:var(--skin)" x="44" y="60" width="12" height="24" rx="3"/>
    </g>`;

  static FACES = `
    <g id="f-neutral">
      <circle cx="41" cy="47" r="2.6" fill="#222"/><circle cx="59" cy="47" r="2.6" fill="#222"/>
      <path d="M45 57 H55" stroke="#222" stroke-width="2" stroke-linecap="round" fill="none"/>
    </g>
    <g id="f-smile">
      <circle cx="41" cy="47" r="2.6" fill="#222"/><circle cx="59" cy="47" r="2.6" fill="#222"/>
      <path d="M43 55 Q50 62 57 55" stroke="#222" stroke-width="2" stroke-linecap="round" fill="none"/>
    </g>
    <g id="f-laugh">
      <path d="M37 48 Q41 43 45 48 M55 48 Q59 43 63 48" stroke="#222" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M42 55 Q50 66 58 55 Z" fill="#222"/>
    </g>
    <g id="f-sad">
      <circle cx="41" cy="47" r="2.6" fill="#222"/><circle cx="59" cy="47" r="2.6" fill="#222"/>
      <path d="M37 41 L45 38 M55 38 L63 41 M44 60 Q50 55 56 60" stroke="#222" stroke-width="2" stroke-linecap="round" fill="none"/>
    </g>
    <g id="f-calm">
      <path d="M37 46 Q41 50 45 46 M55 46 Q59 50 63 46 M44 56 Q50 61 56 56" stroke="#222" stroke-width="2" stroke-linecap="round" fill="none"/>
    </g>
    <g id="f-sick">
      <path d="M37 47 Q41 50 45 47 M55 47 Q59 50 63 47 M37 41 L45 39 M55 39 L63 41 M44 59 Q47 56 50 59 Q53 62 56 59" stroke="#222" stroke-width="2" stroke-linecap="round" fill="none"/>
      <ellipse cx="36" cy="54" rx="5" ry="3" fill="#ff8fa3" opacity=".7"/><ellipse cx="64" cy="54" rx="5" ry="3" fill="#ff8fa3" opacity=".7"/>
    </g>
    <g id="f-wow">
      <circle cx="41" cy="46" r="3.3" fill="#222"/><circle cx="59" cy="46" r="3.3" fill="#222"/>
      <ellipse cx="50" cy="58" rx="3.5" ry="4.5" fill="#222"/>
    </g>
    <g id="f-love">
      <use href="#heart" transform="translate(41,42) scale(.55)"/><use href="#heart" transform="translate(59,42) scale(.55)"/>
      <path d="M42 55 Q50 66 58 55 Z" fill="#222"/>
    </g>`;

  static EXTRAS = `
    <g id="blush">
      <ellipse cx="35" cy="54" rx="5" ry="3" style="fill:var(--blush)" opacity=".8"/>
      <ellipse cx="65" cy="54" rx="5" ry="3" style="fill:var(--blush)" opacity=".8"/>
    </g>
    <g id="phones">
      <path d="M21 46 Q21 6 50 6 Q79 6 79 46" fill="none" stroke="#2a2a2a" stroke-width="5"/>
      <rect x="15" y="38" width="10" height="20" rx="4" fill="#2a2a2a"/>
      <rect x="75" y="38" width="10" height="20" rx="4" fill="#2a2a2a"/>
    </g>`;

  static PROPS = `
    <g id="note" style="fill:var(--accent)">
      <ellipse cx="0" cy="0" rx="7" ry="5" transform="rotate(-20)"/>
      <rect x="5" y="-28" width="2.6" height="28"/>
      <path d="M7.6 -28 q11 4 9 15 q-2 -7 -9 -8z"/>
    </g>
    <path id="spark" style="fill:var(--accent)" d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5Z"/>
    <path id="heart" style="fill:var(--accent)" d="M0 3 C0 -2 -8 -4 -8 2 C-8 7 0 11 0 13 C0 11 8 7 8 2 C8 -4 0 -2 0 3Z"/>
    <path id="arrow" style="fill:var(--accent)" d="M-2 -7 L9 0 L-2 7 Z"/>
    <path id="cursor" d="M0 0 L0 18 L5 13 L9 22 L12 21 L8 12 L15 12 Z" fill="#111" stroke="#fff" stroke-width="1.5"/>`;

  static install() {
    if (document.getElementById(SharedDefs.ID)) return;
    const defs = SharedDefs.CHARACTERS + SharedDefs.FACES + SharedDefs.EXTRAS + SharedDefs.PROPS;
    document.body.insertAdjacentHTML('afterbegin',
      `<svg id="${SharedDefs.ID}" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`);
  }
}
