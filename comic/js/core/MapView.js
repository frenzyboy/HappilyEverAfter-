/* The map of the neighbourhood: the round map button under the kitchen door's (Room) opens it. Plan: map-plan.md.
   The drawing is MapScene (js/scenes/apology/room/map.js), in the room's mood and day/night.
   Nothing on it is clickable yet: each house is its own <g data-house="N"> for later. */
class MapView extends RoomOverlay {
  render() {
    return `<div class="room-overlay map-view" hidden role="dialog" aria-label="The map of the neighbourhood">
      <div class="map-card">
        <div class="map-art"></div>
        <div class="map-bar">
          <p class="map-line">Our neighbourhood. More to see soon…</p>
          <button type="button" class="map-close" data-close>✕ Close</button>
        </div>
      </div>
    </div>`;
  }

  /** sound: the reader's Sound. */
  bind(root, { sound } = {}) {
    this.sound = sound;
    this.attach(root.querySelector('.map-view'));
    this.art = this.el.querySelector('.map-art');
  }

  /** Open from the map button, drawn in the room's mood and day/night now. */
  open(from, { mood, night }) {
    this.art.innerHTML = new MapScene({ mood, night }).render(MapScene.alt);
    this.reveal(from, this.el.querySelector('.map-card'));
    this.sound?.play('rustle');
    this.el.querySelector('.map-close').focus({ preventScroll: true });
  }
}
