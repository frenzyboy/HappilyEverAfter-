/* Gab's game room, through the door on his room's door wall (Room opens it once the door has swung open).
   Four walls you turn between (FourWallRoom), GameWallScene subclasses in js/scenes/apology/room/game/:
   his gaming PC (front), consoles on display (left), the action figure cabinets (back), the arcade corner with the
   door back to his room (right). Same mood, day/night, weather and light switch as his room.
   The door ([data-act="exit"]), Esc or "‹ Back to my room" goes back. */
class GameRoom extends FourWallRoom {
  static WALLS = () => [GameStationWall, GameConsolesWall, GameFiguresWall, GameArcadeWall];
  static LINE = "Gab's game room 🎮";
  static CLS = 'hroom-game';
  static BACK = '‹ Back to my room';
  static LABEL = "Gab's game room";

  act(el) {
    if (el.dataset.act === 'exit') this.close();
  }
}
