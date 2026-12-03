/* A member of the cast. `looks` holds one entry per AvatarStyle id (see js/avatars/);
   hairVar / clothesVar are CSS variables so their colours follow the part's mood.
   The hand-drawn fallback lives in SharedDefs under the same id. */
class Character {
  static #cast = new Map();

  constructor({ id, name, looks }) {
    this.id = id;
    this.name = name;
    this.looks = looks;
    Character.#cast.set(id, this);
  }

  static get(id) {
    const c = Character.#cast.get(id);
    if (!c) throw new Error(`Unknown character "${id}"`);
    return c;
  }
}
