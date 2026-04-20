// Tiny finite-state-machine helper for enemies, bosses, and player sub-states.
// Each state is { enter, update, exit } and can transition via fsm.change(name).
export class FSM {
  constructor(owner, states = {}, initial = null) {
    this.owner = owner;
    this.states = states;
    this.current = null;
    this.currentName = '';
    if (initial) this.change(initial);
  }

  add(name, handlers) {
    this.states[name] = handlers;
  }

  change(name, ...args) {
    if (this.current?.exit) this.current.exit.call(this.owner);
    this.current = this.states[name];
    this.currentName = name;
    if (this.current?.enter) this.current.enter.call(this.owner, ...args);
  }

  update(delta) {
    if (this.current?.update) this.current.update.call(this.owner, delta);
  }
}
