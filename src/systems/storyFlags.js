import { eventBus } from './eventBus.js';

class StoryFlags {
  constructor() {
    this._flags = new Map();
  }

  get(name) {
    return this._flags.get(name);
  }

  set(name, value) {
    this._flags.set(name, value);
    eventBus.emit('flag:set', { name, value });
  }

  has(name) {
    return this._flags.has(name);
  }

  serialize() {
    return Object.fromEntries(this._flags);
  }

  deserialize(data = {}) {
    this._flags = new Map(Object.entries(data));
  }
}

export const storyFlags = new StoryFlags();
