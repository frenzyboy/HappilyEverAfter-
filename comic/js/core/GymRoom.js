/* Gab's gym, through the KNOCK! door on his room's door wall (Room opens it once the door has swung open).
   Four walls you turn between (FourWallRoom), GymWallScene subclasses in js/scenes/apology/room/gym/:
   the weights (front), cardio (left), the boxing corner (back), the mirror wall with the door back to his room
   (right). Same mood, day/night, weather and light switch as his room.
   The door ([data-act="exit"]), Esc or "‹ Back to my room" goes back. */
class GymRoom extends FourWallRoom {
  static WALLS = () => [GymWeightsWall, GymCardioWall, GymBoxingWall, GymMirrorWall];
  static LINE = "Gab's gym 💪";
  static CLS = 'hroom-gym';
  static BACK = '‹ Back to my room';
  static LABEL = "Gab's gym";

  act(el) {
    if (el.dataset.act === 'exit') this.close();
  }
}
