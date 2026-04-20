// Global event bus. Other systems/scenes use this to communicate
// without holding direct references to each other.
class EventBus extends EventTarget {
  emit(name, detail) {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }
  on(name, handler) {
    this.addEventListener(name, handler);
    return () => this.removeEventListener(name, handler);
  }
  off(name, handler) {
    this.removeEventListener(name, handler);
  }
}

export const eventBus = new EventBus();
