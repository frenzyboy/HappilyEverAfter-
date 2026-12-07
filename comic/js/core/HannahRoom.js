/* Hannah's room: "Visit her room ♪" on the map (MapView, once her house is picked) opens it over the map,
   zooming out of her house. Plan: hannah-room-plan.md. The drawing is HannahRoomScene (js/scenes/apology/room/hannah.js),
   in the room's mood, day/night and weather; Gab's lilies are on her desk once the surprise has been opened.
   ✕, Esc or a click outside goes back to the map. */
class HannahRoom extends RoomOverlay {
  static LINE = "Hannah's room ♪ Her little stage, waiting for her.";

  render() {
    return `<div class="room-overlay hroom" hidden role="dialog" aria-label="Hannah's room">
      <div class="hroom-card">
        <div class="hroom-art"></div>
        <div class="map-bar">
          <p class="map-line">${Svg.esc(HannahRoom.LINE)}</p>
          <button type="button" class="map-close" data-close>‹ Back to the map</button>
        </div>
      </div>
    </div>`;
  }

  bind(root, { sound } = {}) {
    this.sound = sound;
    this.attach(root.querySelector('.hroom'));
    this.art = this.el.querySelector('.hroom-art');
  }

  /** from: her house on the map. state: { mood, night, weather }. */
  open(from, { mood, night, weather }) {
    this.art.innerHTML = new HannahRoomScene({ mood, night, weather, lilies: Room.progress >= 2 }).render(HannahRoomScene.alt);
    this.reveal(from, this.el.querySelector('.hroom-card'));
    this.sound?.play('chime');
    this.el.querySelector('[data-close]').focus({ preventScroll: true });
  }
}
