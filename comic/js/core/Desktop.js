/* Gab's computer, zoomed up from the monitor on his desk: a desktop with folders (one click opens one in a
   window) and Settings, where the room's background (its mood) is picked by hand. The folders are data
   (room.computer in the story), so they're easy to rename, fill or remove. Used by Room.
   Folder kinds: books (the shelf's titled books), photos ({ scene, args?, mood, caption }), files
   ({ name, text: string or [lines], crossed? }), music ({ title, note?, src? }: with src, an audio file that really plays), games ({ name, icon }, message), bin (files; can be
   emptied), settings. Any text can be { 1, 2, 3 } by the room's mood (Room.pick), and an item with
   moods: [n…] shows only in those moods: the computer gets happier with the room. */
class Desktop extends RoomOverlay {
  static MOODS = [
    { value: 'auto', name: 'Auto', note: 'Follows how far she has read' },
    { value: '1', name: 'Rainy', note: 'Grey, rain on the glass' },
    { value: '2', name: 'After the rain', note: 'Warmer: dawn, or a clear night' },
    { value: '3', name: 'Full colour', note: 'Sunny, or stars and fairy lights' }
  ];
  static FEELINGS = [
    { value: 'auto', icon: '🔁', name: 'Same as the room', note: 'Follows the room background' },
    { value: '1', icon: '😢', name: 'Sad', note: "I'm sorry…" },
    { value: '2', icon: '🙂', name: 'Hopeful', note: 'Maybe she can forgive me' },
    { value: '3', icon: '😊', name: 'Happy', note: 'She read it all!' }
  ];
  static WALLPAPERS = [{ value: 'night', name: 'Night sky' }, { value: 'hearts', name: 'Hearts' }, { value: 'sunset', name: 'Sunset' }];

  /** computer: { owner, folders }; books: the titled books (for "Our Story"). */
  constructor({ owner = 'My PC', folders = [] } = {}, books = []) {
    super();
    this.owner = owner;
    this.folders = folders;
    this.books = books;
    this.bin = new Map();   // bin folders emptied this visit
  }

  render() {
    const esc = Svg.esc;
    const icons = this.folders.map(f => `<button class="pc-icon" type="button" data-folder="${esc(f.id)}"><span class="ico" aria-hidden="true">${f.icon || '📁'}</span><span>${esc(f.name)}</span></button>`).join('');
    return `<div class="desktop room-overlay" role="dialog" aria-modal="true" aria-label="${esc(this.owner)}" hidden>
      <div class="pc">
        <div class="pc-screen">
          <div class="pc-icons">${icons}</div>
          <section class="pc-window" hidden aria-live="polite">
            <header><button class="pc-back" type="button" hidden>‹</button><span class="pc-wtitle"></span><button class="pc-wclose" type="button" aria-label="Close the window">✕</button></header>
            <div class="pc-wbody"></div>
          </section>
          <p class="pc-toast" role="status" hidden></p>
          <footer class="pc-taskbar"><span class="pc-start">♥ ${esc(this.owner)}</span><span class="pc-task"></span><time class="pc-clock"></time></footer>
        </div>
        <div class="pc-stand" aria-hidden="true"></div>
      </div>
      <button class="pc-off" type="button" data-close>✕ Step away from the desk</button>
    </div>`;
  }

  /** hooks: { openBook(k, fromEl), mood(), setMood(value), sound, redraw(el) } from Room. */
  bind(root, hooks) {
    this.hooks = hooks;
    this.attach(root.querySelector('.desktop'));
    this.screen = this.el.querySelector('.pc-screen');
    this.win = this.el.querySelector('.pc-window');
    this.body = this.win.querySelector('.pc-wbody');
    this.el.querySelectorAll('.pc-icon').forEach(b => b.addEventListener('click', () => this.openFolder(b.dataset.folder)));
    this.win.querySelector('.pc-wclose').addEventListener('click', () => this.closeWindow());
    this.win.querySelector('.pc-back').addEventListener('click', () => this.back?.());
    this.body.addEventListener('click', e => this.#onClick(e));
    this.body.addEventListener('change', e => this.#onChange(e));
    this.onClose = () => { clearInterval(this.timer); this.stopMusic(); };
    this.#wallpaper(Room.pref('desk-wallpaper') || 'night');
  }

  open(from) {
    this.closeWindow();
    this.reveal(from, this.el.querySelector('.pc'));
    this.#tick();
    this.timer = setInterval(() => this.#tick(), 1000);
    this.hooks.sound?.play('click');
    this.el.querySelector('.pc-icon')?.focus({ preventScroll: true });
  }

  /* ---------- Mood ---------- */

  /** A text in the room's mood now. */
  t(value) { return Room.pick(value, this.hooks.moodNow()); }

  /** A folder's items that show in this mood. */
  items(f) {
    const m = this.hooks.moodNow();
    return (f.items || []).filter(x => !x.moods || x.moods.includes(m));
  }

  /* ---------- Windows ---------- */

  openFolder(id, sub) {
    const f = this.folders.find(x => x.id === id);
    if (!f) return;
    this.folder = f;
    this.back = null;
    this.win.querySelector('.pc-back').hidden = true;
    this.win.querySelector('.pc-wtitle').textContent = `${f.icon || '📁'} ${f.name}`;
    this.el.querySelector('.pc-task').textContent = f.name;
    this.body.className = `pc-wbody kind-${f.kind}`;
    if (this.track && this.track.folder !== f) this.stopMusic();
    this.body.innerHTML = this[`folder_${f.kind}`]?.(f) ?? '';
    this.win.hidden = false;
    if (f.kind === 'photos') this.hooks.redraw?.(this.body);
    if (f.kind === 'music') { this.#lengths(); this.#showTrack(); }
    if (!sub) this.hooks.sound?.play('click');
  }

  closeWindow() {
    this.stopMusic();
    this.win.hidden = true;
    this.el.querySelector('.pc-task').textContent = '';
  }

  /** A view inside the folder (a file, a big photo), with ‹ back to the folder. */
  #sub(title, html) {
    this.win.querySelector('.pc-wtitle').textContent = title;
    this.body.innerHTML = html;
    const back = this.win.querySelector('.pc-back');
    back.hidden = false;
    back.setAttribute('aria-label', `Back to ${this.folder.name}`);
    this.back = () => this.openFolder(this.folder.id, true);
  }

  folder_books() {
    return `<ul class="pc-files">${this.books.map((b, k) => `<li><button type="button" data-book="${k}"><span class="ico">${b.locked ? '🔒' : '📘'}</span>`
      + `<span>${Svg.esc(b.title)}<small>${Svg.esc(b.locked ? 'still being written…' : 'ready to read')}</small></span></button></li>`).join('')}</ul>`;
  }

  folder_photos(f) {
    return `<div class="pc-photos">${this.items(f).map((p, i) => {
      let art = '';
      const caption = this.t(p.caption) || '';
      try { art = new p.scene(p.args || {}).render(caption); } catch { return ''; }
      return `<button type="button" class="pc-photo mood-${p.mood || 3}" data-photo="${i}"><span class="pc-thumb">${art}</span><span>${Svg.esc(caption)}</span></button>`;
    }).join('')}</div>`;
  }

  folder_files(f) {
    return `<ul class="pc-files">${this.items(f).map((x, i) => `<li><button type="button" data-file="${i}"><span class="ico">📄</span><span>${Svg.esc(x.name)}</span></button></li>`).join('')}</ul>`;
  }

  folder_music(f) {
    return `<ul class="pc-tracks">${this.items(f).map((x, i) => {
      const title = this.t(x.title), note = this.t(x.note);
      const bar = x.src ? '<span class="pc-bar" aria-hidden="true"><i></i></span>' : '';
      const time = x.src ? '<time class="pc-time"></time>' : '';
      return `<li data-i="${i}"><button type="button" data-track="${i}" aria-label="Play ${Svg.esc(title)}">▶</button>`
        + `<span class="pc-tname">${Svg.esc(title)}${note ? `<small>${Svg.esc(note)}</small>` : ''}${bar}</span>${time}</li>`;
    }).join('')}</ul>`;
  }

  /* ---------- Music player (tracks with src) ---------- */

  static clock(s) { return isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : ''; }

  /** Play track i of the open music folder, or pause/resume it if it's the one playing. */
  #play(i) {
    const items = this.items(this.folder), x = items[i];
    if (!x) return;
    if (!x.src) {   // a track with no file: just the little music sound
      const li = this.body.querySelector(`li[data-i="${i}"]`);
      li?.classList.add('playing');
      this.hooks.sound?.play('music');
      setTimeout(() => li?.classList.remove('playing'), 1400);
      return;
    }
    if (this.track?.i === i && this.track.folder === this.folder) {
      this.audio.paused ? this.audio.play().catch(() => {}) : this.audio.pause();
      return;
    }
    this.stopMusic();
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = 'auto';
      ['play', 'pause', 'timeupdate', 'loadedmetadata'].forEach(ev => this.audio.addEventListener(ev, () => this.#showTrack()));
      this.audio.addEventListener('ended', () => {   // on to the next record
        const t = this.track, next = t && this.items(t.folder).findIndex((y, k) => k > t.i && y.src);
        if (next > 0 && this.folder === t.folder && !this.win.hidden) this.#play(next); else this.stopMusic();
      });
      this.audio.addEventListener('error', () => { this.toast("This record won't play."); this.stopMusic(); });
    }
    this.track = { i, folder: this.folder };
    this.audio.src = encodeURI(x.src);
    this.audio.play().catch(() => {});
    this.el.querySelector('.pc-task').textContent = `▶ ${this.t(x.title)}`;
  }

  stopMusic() {
    if (this.audio) { this.audio.pause(); this.audio.removeAttribute('src'); this.audio.load(); }
    this.track = null;
    this.#showTrack();
  }

  /** Mark the playing row: ▶/❚❚, its bar and time. */
  #showTrack() {
    this.body?.querySelectorAll('.pc-tracks li').forEach(li => {
      const on = this.track && this.track.folder === this.folder && +li.dataset.i === this.track.i, b = li.querySelector('button');
      const playing = on && !this.audio.paused;
      li.classList.toggle('playing', playing);
      li.classList.toggle('current', !!on);
      if (b && li.querySelector('.pc-bar')) b.textContent = playing ? '❚❚' : '▶';
      const bar = li.querySelector('.pc-bar i'), time = li.querySelector('.pc-time');
      if (bar) bar.style.width = on && this.audio.duration ? `${(this.audio.currentTime / this.audio.duration) * 100}%` : '0';
      if (time) time.textContent = on ? `${Desktop.clock(this.audio.currentTime)} / ${Desktop.clock(this.audio.duration)}` : (time.dataset.len || '');
    });
  }

  /** Read each record's length once, for the time column. */
  #lengths() {
    this.body.querySelectorAll('.pc-tracks li').forEach(li => {
      const x = this.items(this.folder)[+li.dataset.i], time = li.querySelector('.pc-time');
      if (!x?.src || !time) return;
      const show = s => { time.dataset.len = Desktop.clock(s); if (!li.classList.contains('current')) time.textContent = time.dataset.len; };
      Desktop.lengths ??= new Map();
      if (Desktop.lengths.has(x.src)) return show(Desktop.lengths.get(x.src));
      const a = new Audio();
      a.preload = 'metadata';
      a.addEventListener('loadedmetadata', () => { Desktop.lengths.set(x.src, a.duration); show(a.duration); a.removeAttribute('src'); });
      a.addEventListener('error', () => {   // the file isn't in this copy (e.g. not uploaded): grey the row out
        li.classList.add('missing');
        li.querySelector('button').disabled = true;
        time.textContent = 'not here';
      });
      a.src = encodeURI(x.src);
    });
  }

  folder_games(f) {
    return `<div class="pc-games">${this.items(f).map((g, i) => `<button type="button" data-game="${i}"><span class="ico">${g.icon || '🎮'}</span><span>${Svg.esc(g.name)}</span></button>`).join('')}</div>`;
  }

  folder_bin(f) {
    if (this.bin.get(f.id)) return '<p class="pc-empty">The bin is empty. Every draft is gone, except the one that matters.</p>';
    return this.folder_files(f) + '<button class="pc-btn" type="button" data-empty>🗑️ Empty bin</button>';
  }

  folder_settings() {
    const esc = Svg.esc, mood = this.hooks.mood(), wp = Room.pref('desk-wallpaper') || 'night', h24 = Room.pref('clock-24h') === '1';
    const radio = (name, value, label, checked, extra = '') => `<label class="pc-radio"><input type="radio" name="${name}" value="${esc(value)}"${checked ? ' checked' : ''}>${extra}<span>${label}</span></label>`;
    const feeling = this.hooks.feeling();
    return `<fieldset class="pc-set"><legend>My mood</legend>
        <div class="pc-moods">${Desktop.FEELINGS.map(m => radio('gab-mood', m.value, `<b>${esc(m.name)}</b><small>${esc(m.note)}</small>`, feeling === m.value, `<i class="swatch emoji" aria-hidden="true">${m.icon}</i>`)).join('')}</div>
      </fieldset>
      <fieldset class="pc-set"><legend>Room background</legend>
        <div class="pc-moods">${Desktop.MOODS.map(m => radio('room-mood', m.value, `<b>${esc(m.name)}</b><small>${esc(m.note)}</small>`, mood === m.value, `<i class="swatch sw-${m.value}" aria-hidden="true"></i>`)).join('')}</div>
      </fieldset>
      <fieldset class="pc-set"><legend>Desktop wallpaper</legend>
        <div class="pc-row">${Desktop.WALLPAPERS.map(w => radio('wallpaper', w.value, esc(w.name), wp === w.value, `<i class="swatch wp-${w.value}" aria-hidden="true"></i>`)).join('')}</div>
      </fieldset>
      <fieldset class="pc-set"><legend>Clock</legend>
        <div class="pc-row">${radio('clock', '12', '12-hour', !h24)}${radio('clock', '24', '24-hour', h24)}</div>
      </fieldset>
      <fieldset class="pc-set"><legend>Sound</legend>
        <button class="pc-btn" type="button" data-sound>${this.hooks.sound?.muted ? '🔇 Sound is off: turn on' : '🔊 Sound is on: turn off'}</button>
      </fieldset>`;
  }

  /* ---------- Clicks inside a window ---------- */

  #onClick(e) {
    const bar = e.target.closest('.pc-bar');
    if (bar && this.track && +bar.closest('li').dataset.i === this.track.i && this.audio.duration) {   // seek
      const r = bar.getBoundingClientRect();
      this.audio.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * this.audio.duration;
      return;
    }
    const b = e.target.closest('button');
    if (!b) return;
    const f = this.folder, d = b.dataset, esc = Svg.esc;
    if (d.book !== undefined) {
      this.hooks.openBook(+d.book, b);
      this.close(false);
    } else if (d.photo !== undefined) {
      this.#photo(+d.photo);
    } else if (d.file !== undefined) {
      const x = this.items(f)[+d.file];
      this.#sub(`📄 ${x.name}`, `<article class="pc-doc${x.crossed ? ' crossed' : ''}">${[].concat(this.t(x.text)).map(l => `<p>${esc(l)}</p>`).join('')}</article>`);
      this.hooks.sound?.play('click');
    } else if (d.track !== undefined) {
      this.#play(+d.track);
    } else if (d.game !== undefined) {
      this.hooks.sound?.play('game');
      this.toast(this.t(f.message) || 'Not now.');
    } else if (d.empty !== undefined) {
      this.bin.set(f.id, true);
      this.hooks.sound?.play('poof');
      this.openFolder(f.id, true);
    } else if (d.sound !== undefined) {
      this.hooks.sound?.toggle();
      this.hooks.onSound?.();
      this.openFolder(f.id, true);
    }
  }

  #photo(i) {
    const items = this.items(this.folder), p = items[i], caption = this.t(p.caption) || '';
    let art = '';
    try { art = new p.scene(p.args || {}).render(caption); } catch { art = ''; }
    const nav = items.length > 1
      ? `<button type="button" class="pc-prev" data-photo="${(i - 1 + items.length) % items.length}" aria-label="Previous photo">‹</button><button type="button" class="pc-next" data-photo="${(i + 1) % items.length}" aria-label="Next photo">›</button>` : '';
    this.#sub(`🖼️ ${caption || 'Photo'}`, `<figure class="pc-big mood-${p.mood || 3}">${art}<figcaption>${Svg.esc(caption)}</figcaption>${nav}</figure>`);
    this.hooks.redraw?.(this.body);
  }

  #onChange(e) {
    const { name, value } = e.target;
    if (name === 'gab-mood') {
      this.hooks.setFeeling(value);
      this.toast(`My mood: ${Desktop.FEELINGS.find(m => m.value === value).name} ${Desktop.FEELINGS.find(m => m.value === value).icon}`);
    } else if (name === 'room-mood') {
      this.hooks.setMood(value);
      this.toast(`Room background: ${Desktop.MOODS.find(m => m.value === value).name} ✓`);
    } else if (name === 'wallpaper') {
      Room.pref('desk-wallpaper', value);
      this.#wallpaper(value);
    } else if (name === 'clock') {
      Room.pref('clock-24h', value === '24' ? '1' : '0');
      this.#tick();
    }
    this.hooks.sound?.play('click');
  }

  toast(text) {
    const t = this.el.querySelector('.pc-toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  #wallpaper(value) {
    this.screen.dataset.wallpaper = value;
  }

  #tick() {
    const h24 = Room.pref('clock-24h') === '1';
    this.el.querySelector('.pc-clock').textContent = new Date().toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit', hour12: !h24 });
  }
}
