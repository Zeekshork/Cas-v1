import { eventBus } from './eventBus.js';

const LOCK_IN_THRESHOLD = 75;
const MAX_AFFINITY = 100;
const MIN_AFFINITY = -20;
const JEALOUSY_PENALTY = -5;

const CHARACTERS = ['cassian', 'miraveth', 'ren', 'orchid', 'lucan', 'kaelith'];

class RomanceSystem extends EventTarget {
  constructor() {
    super();
    this.affinity = Object.fromEntries(CHARACTERS.map((c) => [c, 0]));
    this.lockedRoute = '';
  }

  changeAffinity(character, delta) {
    if (this.lockedRoute && character !== this.lockedRoute) return;
    const current = this.affinity[character] ?? 0;
    const next = Math.max(MIN_AFFINITY, Math.min(MAX_AFFINITY, current + delta));
    this.affinity[character] = next;
    this._checkLockIn();
    const payload = { character, value: next, delta };
    this.dispatchEvent(new CustomEvent('affinityChanged', { detail: payload }));
    eventBus.emit('affinity:changed', payload);
  }

  getAffinity(character) {
    return this.affinity[character] ?? 0;
  }

  _checkLockIn() {
    if (this.lockedRoute) return;
    for (const [key, val] of Object.entries(this.affinity)) {
      if (val >= LOCK_IN_THRESHOLD) {
        this.lockedRoute = key;
        this.dispatchEvent(new CustomEvent('routeLocked', { detail: { character: key } }));
        eventBus.emit('route:locked', { character: key });
        this._applyJealousy();
        return;
      }
    }
  }

  _applyJealousy() {
    for (const key of Object.keys(this.affinity)) {
      if (key !== this.lockedRoute) {
        this.affinity[key] = Math.max(0, this.affinity[key] + JEALOUSY_PENALTY);
      }
    }
  }

  serialize() {
    return { affinity: { ...this.affinity }, lockedRoute: this.lockedRoute };
  }

  deserialize(data = {}) {
    this.affinity = { ...this.affinity, ...(data.affinity ?? {}) };
    this.lockedRoute = data.lockedRoute ?? '';
  }
}

export const romanceSystem = new RomanceSystem();
export { CHARACTERS, LOCK_IN_THRESHOLD, MAX_AFFINITY };
