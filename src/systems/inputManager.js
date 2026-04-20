const DEFAULT_BINDINGS = {
  left: ['A', 'LEFT'],
  right: ['D', 'RIGHT'],
  up: ['W', 'UP'],
  down: ['S', 'DOWN'],
  jump: ['SPACE'],
  attack: ['J'],
  subweapon: ['K'],
  magic: ['L'],
  dash: ['SHIFT'],
  interact: ['E'],
  menu: ['ESC'],
  map: ['TAB'],
};

const STORAGE_KEY = 'nocturne.bindings';

class InputManager {
  constructor() {
    this.bindings = this._load() ?? structuredClone(DEFAULT_BINDINGS);
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.bindings));
    } catch {
      /* ignore quota / private-mode errors */
    }
  }

  rebind(action, keys) {
    this.bindings[action] = keys;
    this.save();
  }

  resetDefaults() {
    this.bindings = structuredClone(DEFAULT_BINDINGS);
    this.save();
  }

  // Returns an object mapping each action to a Phaser Key (for single-key
  // bindings) or an array of Phaser Keys (for multi-key bindings).
  createCursors(scene) {
    const keys = {};
    for (const [action, keyNames] of Object.entries(this.bindings)) {
      keys[action] = scene.input.keyboard.addKeys(keyNames.join(','));
    }
    return keys;
  }
}

export const inputManager = new InputManager();
export { DEFAULT_BINDINGS };
