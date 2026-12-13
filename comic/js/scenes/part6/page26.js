/* Part 6 · Celestia — Page 26 (title page)
   The next day, on Discord: her name in the voice room, glowing gold. */

/** Their Discord voice room, his desk and her room. Used on pages 26–30. */
class VoiceRoomScene extends Scene {
  static sound = 'chat';

  /** A mic icon at (cx, cy): green when on, red and struck through when muted. */
  mic(cx, cy, on, s = 1) {
    const col = on ? '#3fbf6a' : '#e0566f';
    return `<g transform="translate(${cx} ${cy}) scale(${s})"><rect x="-4" y="-9" width="8" height="13" rx="4" fill="${col}"/>`
      + `<path d="M-7 0 a7 7 0 0 0 14 0 M0 7 v4" stroke="${col}" stroke-width="2" fill="none"/>`
      + (on ? '' : '<path d="M-8 -9 L8 10" stroke="#e0566f" stroke-width="2.4"/>') + '</g>';
  }

  /** The voice room on a screen at (x, y), w wide: "🔊 voice room", Gab, and her gold name (Celestia). */
  voiceRoom(x, y, w, { herMic = false, talking = false } = {}) {
    const row = (ry, name, me) => `<circle cx="${x + 30}" cy="${ry}" r="11" fill="${me ? '#4767a0' : '#e0b440'}"${talking && !me ? ' stroke="#3fbf6a" stroke-width="3"' : ''}/>`
      + (me ? this.text(x + 50, ry + 5, name, { size: 14, weight: 700, fill: '#dfe3e8' })
        : this.herTag(x + 50 + name.length * 4.6 + 16, ry, { name, size: 11 }));
    return `<rect x="${x}" y="${y}" width="${w}" height="104" rx="6" fill="#2a2d35"/>`
      + this.text(x + 14, y + 22, '🔊 voice room', { size: 13, weight: 700, fill: '#9aa3b0' })
      + row(y + 50, 'Gab', true) + this.mic(x + w - 20, y + 49, true)
      + row(y + 82, 'Celestia', false) + this.mic(x + w - 20, y + 81, herMic);
  }

  /** Gab at his desk with his headset: the desk edge and his keyboard. */
  gabDesk() {
    return '<rect y="226" width="400" height="34" class="floor"/><rect x="0" y="218" width="400" height="12" fill="#2a2d35"/>';
  }

  /** Her room: a window and a plant, a desk mic in front of her. */
  herRoom(w = 400) {
    return `<rect width="${w}" height="260" class="wall2"/>`
      + `<rect x="${w - 110}" y="24" width="80" height="66" rx="4" fill="#fff6d8" stroke="#e8c9a8" stroke-width="4"/><path d="M${w - 70} 24 V90 M${w - 110} 57 H${w - 30}" stroke="#e8c9a8" stroke-width="3"/>`
      + `<rect x="${w - 52}" y="170" width="34" height="60" rx="6" fill="#8fbf7f"/><rect x="${w - 58}" y="222" width="46" height="26" rx="4" fill="#c98a6b"/>`
      + `<rect y="226" width="${w}" height="34" class="floor"/>`;
  }

  /** Her desk microphone on a little stand, at (x, 260). */
  deskMic(x) {
    return `<path d="M${x} 260 V214" stroke="#2a2a2a" stroke-width="5"/><rect x="${x - 10}" y="182" width="20" height="36" rx="10" fill="#3b3b44" stroke="#111" stroke-width="1.6"/>`
      + `<rect x="${x - 10}" y="182" width="20" height="16" rx="8" fill="#9aa0aa" stroke="#111" stroke-width="1.2"/>`;
  }
}

class CelestiaTitleScene extends VoiceRoomScene {
  static sound = 'sparkle';
  static size = [480, 320];

  draw() {
    const { kicker = '', title = '' } = this.args;
    return [
      this.bg('#22252c'),
      this.monitor({ x: 60, y: 96, w: 360, h: 200, pad: 12, rx: 10, screen: 'ui', neck: [0, 0], base: 0 }),
      this.voiceRoom(92, 130, 296),
      this.animated('spark', 'twinkle', [{ x: 300, y: 196 }, { x: 160, y: 228, scale: 0.7 }, { x: 330, y: 236, scale: 0.6 }], { step: 0.4 }),
      this.anim('fade', this.text(240, 34, kicker, { size: 15, weight: 700, fill: '#c9b8a8', anchor: 'middle', spacing: 3 }), { delay: 0.2, once: true }),
      this.anim('drop', `<text x="240" y="80" font-size="50" class="display sfx" fill="#ffd36e" text-anchor="middle" style="stroke:#3a2a24;letter-spacing:3px">${Svg.esc(title)}</text>`, { delay: 0.4, once: true })
    ].join('');
  }
}
