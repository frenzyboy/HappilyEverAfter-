/* The front page: Gab's room, four walls you turn between (a CSS 3D box, turned 90° at a time with
   ‹ › buttons, ← → keys, a swipe, or the compass dots). Plans: room-plan.md, room-renovation-plan.md.
   Walls are RoomWallScene subclasses (js/scenes/apology/room/), in the order front, left, back, right.
   The round door button under › opens the kitchen door (CatFeeder), where you feed the cats.
   The round map button under it opens the map of the neighbourhood (MapView).
   Things to click in the walls carry data-act, handled here: book (BookViewer), calendar (CalendarView), window (opens/closes),
   computer (Desktop), cat, door. The room slide is locked (data-lock): the only way on is opening a book.
   Mood: the room's colour mood and window view. Auto follows her progress (Room.progress: 0 not read yet,
   1 reached the ending, 2 opened the surprise), or it's set by hand in the computer's Settings. */
class Room {
  static KEYS = { mood: 'room-mood', feeling: 'gab-mood', progress: 'room-progress' };

  /** Read or (with value) save a setting in localStorage; quietly does nothing if storage is blocked. */
  static pref(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch { /* private mode: settings just aren't kept */ }
    return value ?? null;
  }

  /** Text (or anything) that can change with the mood: { 1: …, 2: …, 3: … } picks the mood's, a plain value is used as is. */
  static pick(value, mood) {
    return value && typeof value === 'object' && !Array.isArray(value) && (1 in value || 2 in value || 3 in value)
      ? value[mood] ?? value[1] : value;
  }

  /** Night: 6 pm to 6 am, by the real clock. */
  static isNight(hour) { return hour >= 18 || hour < 6; }

  /** Where the weather and the day/night come from: Quezon City (Open-Meteo, no key). Refetched every 15 minutes. */
  static PLACE = { name: 'Quezon City', lat: 14.676, lon: 121.0437, tz: 'Asia/Manila' };
  static WEATHER_EVERY = 15 * 60 * 1000;

  /** WMO weather code → the window's weather: clear | cloudy | rain | storm. */
  static weatherKind(code) {
    if (code >= 95) return 'storm';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || (code >= 71 && code <= 77) || code === 85 || code === 86) return 'rain';
    if (code >= 2) return 'cloudy';
    return 'clear';
  }

  static WEATHER_WORDS = { clear: ['☀️', 'Clear'], cloudy: ['☁️', 'Cloudy'], rain: ['🌧️', 'Rain'], storm: ['⛈️', 'Thunderstorm'] };

  /** The hour now in Quezon City (whatever the viewer's own time zone). */
  static placeHour() {
    try {
      return +new Intl.DateTimeFormat('en-US', { timeZone: Room.PLACE.tz, hour: 'numeric', hourCycle: 'h23' }).format(new Date()) % 24;
    } catch { return new Date().getHours(); }
  }

  static get progress() { return +(Room.pref(Room.KEYS.progress) || 0); }

  /** Remember how far she has got (never goes back). */
  static advance(step) {
    if (step > Room.progress) Room.pref(Room.KEYS.progress, String(step));
  }

  /**
   * @param {object} cfg
   * @param {Function[]} cfg.walls  wall scenes: front, left, back, right
   * @param {number} cfg.start      the wall you face first
   * @param {string} cfg.label      the shelf's label plate
   * @param {string} cfg.hint       the line shown facing the shelf
   * @param {number} cfg.mood       the starting mood (Auto adds her progress to it)
   * @param {Array} cfg.books       [{ title?, subtitle?, color, art?, open?, locked?, note?, h?, w? }]
   * @param {Array} cfg.pets        [{ name, coat }] (coats: RoomWallScene.COATS)
   * @param {object} cfg.calendar   { dates: [{ month, day, note }] }
   * @param {object} cfg.computer   { owner, folders } (see Desktop)
   * @param {object} cfg.thoughts   what Gab thinks, by mood: { 1, 2, 3 }
   * @param {object} cfg.photos     real photos drawn in the walls, by key: { frame (the shelf), wall (the corkboard) }: { src, caption } (click: PhotoView)
   * @param {string} cfg.feeling    Gab's own mood to start with: 'auto' (same as the room) | '1' sad | '2' hopeful | '3' happy
   */
  constructor({ walls = [], start = 0, label = '', hint = '', mood = 1, books = [], pets = [], calendar = {}, computer = {}, thoughts = {}, feeling = 'auto', photos = {}, hannah = {} }) {
    // test hook for screenshots: index.html?wall=2&mood=3&hour=22 (nothing is saved)
    const q = new URLSearchParams(location.search);
    if (q.has('wall')) start = +q.get('wall');
    this.forceMood = q.has('mood') ? +q.get('mood') : 0;
    this.forceHour = q.has('hour') ? +q.get('hour') : null;
    this.forceWeather = q.get('weather');   // clear | cloudy | rain | storm (test hook: ?weather=storm)
    this.live = null;                       // Quezon City now, once fetched: { kind, temp, isDay, at }
    this.thoughts = thoughts;
    this.baseFeeling = String(feeling);
    this.walls = walls;
    this.face = start;
    this.angle = -90 * start;
    this.label = label;
    this.hint = hint;
    this.baseMood = mood;
    this.books = books;
    this.pets = pets;
    this.dates = calendar.dates || [];
    this.titled = books.filter(b => b.title && !b.album);   // the ones you can pick, in shelf order (the album opens on its own)
    // the photo album: the room's photos, then the computer folder it names
    const album = books.find(b => b.album);
    this.album = album ? { title: album.title, photos: [...Object.values(photos),
      ...(computer.folders || []).filter(f => f.id === album.folder).flatMap(f => f.items || [])].filter(p => p.src) } : null;
    this.shelfWall = walls.findIndex(W => W.shelf);
    this.viewer = new BookViewer(this.titled);
    this.calendar = new CalendarView(calendar);
    this.photos = photos;
    this.photo = new PhotoView();
    // the radio plays the Music folder's songs (its tracks with a src); the computer's Music folder uses it too
    const songs = (computer.folders || []).filter(f => f.kind === 'music').flatMap(f => f.items || []).filter(x => x.src);
    this.radio = new Radio(songs, v => Room.pick(v, this.feeling));
    this.desktop = new Desktop(computer, this.titled);
    this.feeder = pets.length ? new CatFeeder(pets) : null;   // the kitchen door, under the › button
    this.map = new MapView(hannah);                                   // the map of the neighbourhood, under the door button
    this.game = new GameRoom();                                        // his game room, through the door on the door wall
    this.gym = new GymRoom();                                          // his gym, through the KNOCK! door on the door wall
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /** 'auto' | '1' | '2' | '3' */
  get moodSetting() { return Room.pref(Room.KEYS.mood) || 'auto'; }

  get mood() {
    if (this.forceMood) return this.forceMood;
    const s = this.moodSetting;
    return s === 'auto' ? Math.min(3, this.baseMood + Room.progress) : +s;
  }

  /** Gab's own mood setting: 'auto' | '1' | '2' | '3' (Settings, else room.feeling). */
  get feelingSetting() { return Room.pref(Room.KEYS.feeling) || this.baseFeeling; }

  /** Gab's mood now: his face, thought and words (the computer's texts, the calendar note). */
  get feeling() {
    const s = this.feelingSetting;
    return s === 'auto' ? this.mood : +s;
  }

  /** Is it night now in Quezon City? The sun there (Open-Meteo's is_day) once fetched, else its clock (6 pm – 6 am). */
  get night() {
    if (this.forceHour != null) return Room.isNight(this.forceHour);
    if (this.#fresh) return !this.live.isDay;
    return Room.isNight(Room.placeHour());
  }

  get #fresh() { return !!this.live && Date.now() - this.live.at < 2 * Room.WEATHER_EVERY; }

  /** The weather out of the window: Quezon City's now, or null (no connection: the window shows the mood's own view). */
  get weather() { return this.forceWeather || (this.#fresh ? this.live.kind : null); }

  get #key() { return `${this.mood}-${this.feeling}-${this.night}-${this.weather}`; }

  /** Ask Open-Meteo for the weather in Quezon City now. Fails quietly (offline, or a page that may not fetch). */
  async #fetchWeather() {
    const { lat, lon, tz } = Room.PLACE;
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,is_day,temperature_2m&timezone=${encodeURIComponent(tz)}`);
      if (!r.ok) return;
      const c = (await r.json()).current;
      if (!c || typeof c.weather_code !== 'number') return;
      this.live = { kind: Room.weatherKind(c.weather_code), temp: Math.round(+c.temperature_2m), isDay: !!c.is_day, at: Date.now() };
      this.refresh();
    } catch { /* no weather: the mood's view stays */ }
  }

  /** The little sign in the corner: Quezon City, the weather, the temperature, day or night (only with live weather). */
  #showWeather() {
    const w = this.weather, el = this.el.querySelector('.room-weather');
    if (!el) return;
    el.hidden = !w;
    if (!w) return;
    const [icon, word] = Room.WEATHER_WORDS[w] || ['', w];
    const temp = this.#fresh && !this.forceWeather ? ` · ${this.live.temp}°C` : '';
    el.textContent = `${icon} ${Room.PLACE.name} · ${word}${temp} · ${this.night ? 'Night' : 'Day'}`;
  }

  /** Are the lights on? As switched (the bulb button), else on by day and off at night. */
  get bright() { return this.lights ? this.lights === 'on' : !this.night; }

  /** The room's light: classes on the slide for day/night, the weather and the light switch (css/room.css dims the
      walls: .lights-on takes the night's dimming away, .lights-off darkens the room even by day). */
  #light() {
    this.slide.classList.toggle('night', this.night);
    this.slide.classList.toggle('lights-on', this.lights === 'on');
    this.slide.classList.toggle('lights-off', this.lights === 'off');
    const b = this.el?.querySelector('[data-lights]'), on = this.bright;
    if (b) {
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Turn the lights off' : 'Turn the lights on');
      b.title = on ? 'Lights off' : 'Lights on';
    }
    this.slide.classList.remove('wx-clear', 'wx-cloudy', 'wx-rain', 'wx-storm');
    if (this.weather) this.slide.classList.add(`wx-${this.weather}`);
  }

  #wallArt(W) {
    const m = this.mood, f = this.feeling;
    const scene = new W({ mood: m, feeling: f, night: this.night, weather: this.weather, books: this.books, label: this.label, pets: this.pets, dates: this.dates, photos: this.photos,
      today: new Date(), thought: Room.pick(this.thoughts, f) });
    return scene.render(W.alt).replace('role="img"', 'role="group"');
  }

  render() {
    const esc = Svg.esc;
    this.drawn = this.#key;
    const walls = this.walls.map((W, k) => `<div class="room-wall" data-k="${k}" style="--k:${k}" aria-hidden="${k !== this.face}"><div class="room-art">${this.#wallArt(W)}</div></div>`).join('');
    const dots = this.walls.map((W, k) => `<button type="button" data-face="${k}" aria-label="Face the ${esc(W.label.toLowerCase())}"><i></i><span>${esc(W.label)}</span></button>`).join('');
    return `<div class="room">
      <div class="room-box"><div class="room-turn">${walls}</div></div>
      <button class="room-turn-btn left" type="button" data-turn="1" aria-label="Turn left">‹</button>
      <button class="room-turn-btn right" type="button" data-turn="-1" aria-label="Turn right">›</button>
      ${this.feeder ? `<button class="room-feed-btn" type="button" data-feed aria-label="Open the kitchen door and feed the cats" title="Feed the cats">${Room.DOOR_ICON}</button>` : ''}
      <button class="room-map-btn${this.feeder ? '' : ' alone'}" type="button" data-map aria-label="Open the map" title="Open the map">${Room.MAP_ICON}</button>
      <button class="room-light-btn${this.feeder ? '' : ' alone'}" type="button" data-lights aria-pressed="false" aria-label="Lights">${RoomOverlay.BULB}</button>
      <nav class="room-compass" aria-label="Walls of the room">${dots}</nav>
      <p class="room-hint" aria-live="polite"></p>
      <p class="room-weather" hidden></p>
      ${this.radio.render()}
    </div>
    ${this.viewer.render()}${this.calendar.render()}${this.photo.render()}${this.desktop.render()}${this.feeder?.render() || ''}${this.map.render()}${this.game.render()}${this.gym.render()}`;
  }

  /** onRead(key): open a readable book (key: its `book`); sound: the reader's Sound; redraw(el): upgrade avatars in el; onSound: the mute changed. */
  bind(root, { onRead, sound, redraw, onSound } = {}) {
    this.slide = root.querySelector('#room');
    this.el = this.slide.querySelector('.room');
    this.turnEl = this.el.querySelector('.room-turn');
    this.sound = sound;
    this.redraw = redraw;
    this.viewer.bind(this.slide, onRead);
    this.calendar.bind(this.slide);
    this.photo.bind(this.slide);
    this.desktop.bind(this.slide, {
      openBook: (k, from) => this.viewer.open(k, from),
      mood: () => this.moodSetting,
      moodNow: () => this.feeling,   // the computer's words are his
      feeling: () => this.feelingSetting,
      setFeeling: v => { Room.pref(Room.KEYS.feeling, v); this.refresh(); },
      setMood: v => { Room.pref(Room.KEYS.mood, v); this.forceMood = 0; this.refresh(); },
      hannah: () => HannahRoom.status,              // how she is in her room (on the map)
      setHannah: v => { HannahRoom.status = v; },
      sound, redraw, onSound, radio: this.radio
    });
    this.radio.bind(this.el);
    // the radio plays in the room, holds while a book is read and carries on back in the room
    root.addEventListener('slidechange', e => this.radio.hold(e.detail.id !== 'room'));
    this.radio.hold(!!location.hash && location.hash !== '#room');   // opened straight into a book
    this.radio.autoplay();
    this.feeder?.bind(this.slide, { sound });
    this.el.querySelector('[data-feed]')?.addEventListener('click', e => this.feeder.open(e.currentTarget, { mood: this.mood, night: this.night }));
    this.map.bind(this.slide, { sound, redraw });
    this.game.bind(this.slide, { sound, redraw });
    this.gym.bind(this.slide, { sound, redraw });
    this.el.querySelector('[data-map]').addEventListener('click', e => this.map.open(e.currentTarget, { mood: this.mood, night: this.night, weather: this.weather }));
    // the light switch: flips the lights from how they are now (this visit only)
    this.el.querySelector('[data-lights]').addEventListener('click', () => {
      this.lights = this.bright ? 'off' : 'on';
      this.sound?.play('click');
      this.#light();
    });
    // every button drawn in the walls
    this.el.addEventListener('click', e => this.#act(e.target.closest('[data-act]')));
    this.el.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-act]')) { e.preventDefault(); this.#act(e.target); }
    });
    this.el.querySelectorAll('[data-turn]').forEach(b => b.addEventListener('click', () => this.turn(+b.dataset.turn)));
    this.el.querySelectorAll('[data-face]').forEach(b => b.addEventListener('click', () => this.turnTo(+b.dataset.face)));
    document.addEventListener('keydown', e => {
      if (!this.active || this.overlayOpen || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.turn(1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); this.turn(-1); }
    });
    this.#swipe();
    this.turnEl.addEventListener('transitionend', e => { if (e.target === this.turnEl) this.#settle(); });
    addEventListener('resize', () => this.#size());
    this.#size();
    this.refresh();
    this.#place(false);
    this.timer = setInterval(() => this.#tick(), 1000);
    if (!this.forceWeather) {
      this.#fetchWeather();
      setInterval(() => this.#fetchWeather(), Room.WEATHER_EVERY);
    }
  }

  /** Is the room the slide in view? */
  get active() { return document.body.classList.contains('reader-locked') && !document.querySelector('dialog[open]'); }
  get overlayOpen() { return this.viewer.isOpen || this.calendar.isOpen || this.photo.isOpen || this.desktop.isOpen || !!this.feeder?.isOpen || this.map.isOpen || this.game.isOpen || this.gym.isOpen; }

  /** The kitchen door button's icon: a little door with a paw on it. */
  static DOOR_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="3" width="18" height="27" rx="2" fill="#8a6a55" stroke="#3a2a24" stroke-width="2.4"/>'
    + '<circle cx="21" cy="17" r="1.8" fill="#e0a400"/><g fill="#f4e4c1"><ellipse cx="15" cy="12" rx="3.4" ry="2.8"/><circle cx="11.6" cy="8.4" r="1.3"/><circle cx="14" cy="6.8" r="1.3"/><circle cx="16.6" cy="6.8" r="1.3"/><circle cx="18.8" cy="8.4" r="1.3"/></g>'
    + '<rect x="11" y="22" width="9" height="6" rx="1.5" fill="#6b4f3e"/></svg>';

  /** The map button's icon: a folded map with a red pin. */
  static MAP_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 7 l8 -3 l10 3 l8 -3 v21 l-8 3 l-10 -3 l-8 3z" fill="#f4e4c1" stroke="#3a2a24" stroke-width="2.2" stroke-linejoin="round"/>'
    + '<path d="M11 4 v21 M21 7 v21" stroke="#3a2a24" stroke-width="1.6"/><path d="M5 18 q6 -4 10 0 t12 -2" stroke="#4fa36a" stroke-width="2" fill="none"/>'
    + '<path d="M16 17 c-4 -5 -5 -7 -5 -9 a5 5 0 0 1 10 0 c0 2 -1 4 -5 9z" fill="#ff6f61" stroke="#3a2a24" stroke-width="1.6"/><circle cx="16" cy="8" r="1.8" fill="#fff"/></svg>';

  /** Redraw the walls in the mood now (after Settings, or coming back after reading). */
  refresh() {
    const m = this.mood, key = this.#key;
    this.#light();
    this.#showWeather();
    if (this.drawn === key) return;
    this.drawn = key;
    this.slide.classList.remove('mood-1', 'mood-2', 'mood-3');
    this.slide.classList.add(`mood-${m}`);
    this.el.querySelectorAll('.room-wall').forEach(wall => {
      wall.querySelector('.room-art').innerHTML = this.#wallArt(this.walls[+wall.dataset.k]);
    });
    this.#fit();
    this.redraw?.(this.el);
  }

  /* ---------- Turning ---------- */

  /** dir 1: turn left (the wall on your left comes round), -1: turn right. */
  turn(dir) {
    this.face = (this.face + dir + 4 * this.walls.length) % this.walls.length;
    this.angle -= 90 * dir;
    this.#place(true);
  }

  turnTo(k) {
    const n = this.walls.length, d = (k - this.face + n) % n;
    if (d) this.turn(d === n - 1 ? -1 : d === 1 ? 1 : 2);
  }

  #place(animate) {
    const walls = this.el.querySelectorAll('.room-wall');
    walls.forEach(w => {
      const on = +w.dataset.k === this.face;
      if (on || animate) w.classList.add('seen');   // keep the one we leave on screen while it turns away
      w.classList.toggle('facing', on);
      w.setAttribute('aria-hidden', String(!on));
    });
    if (!animate || this.reduce) {
      this.turnEl.style.setProperty('--a', this.angle);
      this.#settle();
    } else {
      // back into 3D at the angle we stand at, then turn (the flat wall and the 3D one look the same)
      if (this.el.classList.contains('settled')) {
        this.turnEl.classList.add('no-anim');
        this.el.classList.remove('settled');
        void this.turnEl.offsetWidth;
        this.turnEl.classList.remove('no-anim');
      }
      this.turnEl.style.setProperty('--a', this.angle);
      this.sound?.play('swipe');
      clearTimeout(this.settleTimer);   // in case transitionend never comes (a hidden tab)
      this.settleTimer = setTimeout(() => this.#settle(), 1000);
    }
    this.el.querySelectorAll('[data-face]').forEach(b => b.setAttribute('aria-current', String(+b.dataset.face === this.face)));
    this.#hint();
  }

  /** After a turn: only the wall faced stays drawn (the others are behind or beside you), and it lies flat
      (no 3D transform): browsers don't reliably hit-test inside a 3D box, so its books, cats and buttons
      could not be clicked. */
  #settle() {
    clearTimeout(this.settleTimer);
    this.el.querySelectorAll('.room-wall').forEach(w => w.classList.toggle('seen', +w.dataset.k === this.face));
    this.el.classList.add('settled');
  }

  #hint() {
    const el = this.el.querySelector('.room-hint');
    if (this.face === this.shelfWall || this.shelfWall < 0) { el.textContent = this.hint; return; }
    const d = (this.shelfWall - this.face + this.walls.length) % this.walls.length;
    el.textContent = d === 1 ? '‹ The books are on the shelf, to your left' : d === this.walls.length - 1 ? 'The books are on the shelf, to your right ›' : 'The books are on the shelf behind you ‹ ›';
  }

  #swipe() {
    const box = this.el.querySelector('.room-box');
    let x0 = null, y0 = 0;
    box.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; }, { passive: true });
    box.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        this.swiped = true;   // not a click on whatever was under the finger
        setTimeout(() => { this.swiped = false; }, 50);
        this.turn(dx > 0 ? 1 : -1);
      }
    });
  }

  /** The box's size, for its depth (half the screen width). */
  #size() {
    this.el.style.setProperty('--rw', `${this.el.clientWidth}px`);
    this.#fit();
  }

  /** Each wall is shown whole (meet); on tall screens (phones) only its focus range, so things stay big enough to tap. */
  #fit() {
    const tall = innerWidth / innerHeight < 1.25;
    this.el.querySelectorAll('.room-wall').forEach(wall => {
      const svg = wall.querySelector('svg'), W = this.walls[+wall.dataset.k];
      if (!svg) return;
      const [w, h] = W.size, [x0, x1] = W.focus;
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('viewBox', tall ? `${x0} 0 ${x1 - x0} ${h}` : `0 0 ${w} ${h}`);
    });
  }

  /* ---------- Things to click ---------- */

  #act(el) {
    if (!el || this.swiped) return;
    const act = el.dataset.act;
    if (act === 'book') this.viewer.open(+el.dataset.book, el);
    else if (act === 'calendar') { this.calendar.open(el, this.feeling); this.sound?.play('swipe'); }
    else if (act === 'computer') this.desktop.open(el);
    else if (act === 'album' && this.album) {
      this.photo.open(el, this.album.photos.map(p => ({ ...p, caption: Room.pick(p.caption, this.feeling) })), 0, { title: this.album.title });
      this.sound?.play('swipe');
    }
    else if (act === 'photo') {
      const p = this.photos[el.dataset.photo];
      if (p) { this.photo.open(el, [{ ...p, caption: Room.pick(p.caption, this.feeling) }]); this.sound?.play('click'); }
    }
    else if (act === 'cat') this.#pet(el);
    else if (act === 'door') {
      // a door swings open (data-door: gym | game), then you walk in (GymRoom, GameRoom); once open, a click goes straight in
      const room = el.dataset.door === 'gym' ? this.gym : this.game;
      const state = { mood: this.mood, night: this.night, weather: this.weather, lights: this.lights };
      if (el.classList.contains('open')) return room.open(el, state);
      el.classList.add('open');
      el.setAttribute('aria-label', el.dataset.door === 'gym' ? 'Go into the gym' : 'Go into the game room');
      this.sound?.play('creak');
      setTimeout(() => { if (this.active !== false) room.open(el, state); }, room.reduce ? 0 : 700);
    }
    else if (act === 'window') {
      const open = el.classList.toggle('open');
      el.setAttribute('aria-label', open ? 'Close the window' : 'Open the window');
      this.sound?.play(open ? 'breeze' : 'latch');
    }
  }

  /** The cat wakes for a moment: "mrrp ♥", a meow and a purr. */
  #pet(el) {
    if (el.classList.contains('awake')) return;
    el.classList.add('awake');
    this.sound?.play('meow');
    setTimeout(() => this.sound?.play('purr'), 650);
    setTimeout(() => el.classList.remove('awake'), 2200);
  }

  /* ---------- The clock ---------- */

  #tick() {
    const t = new Date();
    const deg = { h: (t.getHours() % 12 + t.getMinutes() / 60) * 30, m: (t.getMinutes() + t.getSeconds() / 60) * 6, s: t.getSeconds() * 6 };
    this.el.querySelectorAll('.clock-hand').forEach(g => {
      g.setAttribute('transform', `rotate(${deg[g.dataset.hand].toFixed(1)} ${g.dataset.cx} ${g.dataset.cy})`);
    });
    // a new day (the calendar moves on) or nightfall / daybreak (the window changes)
    if (this.day !== undefined && this.day !== t.getDate()) this.drawn = '';
    this.day = t.getDate();
    if (t.getSeconds() === 0) this.refresh();
  }
}
