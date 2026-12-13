/* Hannah's room: "Visit her room ♪" on the map (MapView, once her house is picked) opens it over the map.
   Plan: hannah-room-plan.md. Four walls you turn between (FourWallRoom). The walls are HannahWallScene subclasses
   (js/scenes/apology/room/hannah/), in the room's mood, day/night and weather; Gab's lilies are on her desk once
   the surprise has been opened. Things to click ([data-act]): her camera on the CD shelf opens CameraView, her photos
   on its screen; her bedroom door swings open and leads into her recording studio (StudioRoom). */
class HannahRoom extends FourWallRoom {
  static WALLS = () => [HannahClosetWall, HannahDeskWall, HannahDoorWall, HannahWindowWall];   // front, left, back, right
  static LINE = "Hannah's room ♪";
  static CLS = 'hroom-hannah';
  static BACK = '‹ Back to the map';
  static LABEL = "Hannah's room";
  /** How Hannah is: set in Gab's computer (Settings → "Hannah is…", localStorage hannah-status). The walls draw her
      that way (healthy: at her vanity, Closet wall; sick: in bed, Window wall) and the room opens facing her. */
  static STATUSES = [
    { value: 'healthy', icon: '😊', name: 'Healthy', note: 'Home, doing her make-up' },
    { value: 'sick', icon: '🤒', name: 'Sick', note: 'In bed with a fever' }
  ];
  static KEY = 'hannah-status';
  static get status() {
    const v = Room.pref(HannahRoom.KEY);
    return HannahRoom.STATUSES.some(s => s.value === v) ? v : HannahRoom.STATUSES[0].value;
  }
  static set status(v) { Room.pref(HannahRoom.KEY, v); }

  /** config: { camera: [{ src }] }: the photos on her camera (CD shelf, Desk wall). */
  constructor(config = {}) {
    super();
    this.camera = new CameraView(config.camera || []);
    this.studio = new StudioRoom();
  }

  /** Whichever overlay is open over the room takes the keys (RoomOverlay). */
  get child() { return [this.camera, this.studio].find(o => o.isOpen); }

  extra() { return this.camera.render() + this.studio.render(); }

  onBind(root, { sound, redraw }) {
    this.camera.bind(root, { sound });
    this.studio.bind(root, { sound, redraw });
  }

  args(state) { return { ...state, lilies: Room.progress >= 2, status: HannahRoom.status }; }

  /** Face the wall she is on (her vanity in the closet corner, or her bed by the window). */
  startFace(args) { return Math.max(0, this.walls.findIndex(W => W.hasHer?.(args.status))); }

  act(el) {
    if (el.dataset.act === 'camera') this.camera.open(el);
    else if (el.dataset.act === 'door') this.#door(el);
  }

  /** Her door swings open (.open), then the studio behind it opens; once open, a click goes straight in. */
  #door(el) {
    const state = { ...this.state, lights: this.lights };   // the studio's lights as they are here
    if (el.classList.contains('open')) return this.studio.open(el, state);
    el.classList.add('open');
    this.sound?.play('click');
    setTimeout(() => { if (this.isOpen) this.studio.open(el, state); }, this.reduce ? 0 : 650);
  }

  close(animate) {
    this.camera.close(false);
    this.studio.close(false);
    super.close(animate);
  }
}
