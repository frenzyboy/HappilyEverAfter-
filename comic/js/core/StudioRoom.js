/* Hannah's recording studio, through her bedroom door (HannahRoom opens it once the door has swung open).
   Four walls you turn between (FourWallRoom), StudioWallScene subclasses in js/scenes/apology/room/hannah/studio/:
   the vocal booth (front), the mixing desk (left), her wall of covers with the door back (back), her instruments (right).
   Same mood, day/night and weather as her room. The door on the back wall ([data-act="exit"]), Esc or "‹ Back to her
   room" goes back to her bedroom. */
class StudioRoom extends FourWallRoom {
  static WALLS = () => [StudioBoothWall, StudioMixWall, StudioCoversWall, StudioInstrumentsWall];
  static LINE = "Hannah's studio ♪";
  static CLS = 'hroom-studio';
  static BACK = '‹ Back to her room';
  static LABEL = "Hannah's recording studio";

  act(el) {
    if (el.dataset.act === 'exit') this.close();
  }
}
