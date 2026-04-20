import { Howl, Howler } from 'howler';

class AudioManager {
  constructor() {
    this.music = null;
    this.musicVolume = 0.6;
    this.sfxVolume = 0.8;
    this.masterVolume = 1.0;
    this.sfxCache = new Map();
    Howler.volume(this.masterVolume);
  }

  playMusic(src, { loop = true, fadeTime = 1500 } = {}) {
    const next = new Howl({ src: Array.isArray(src) ? src : [src], loop, volume: 0, html5: true });
    next.play();
    next.fade(0, this.musicVolume, fadeTime);
    if (this.music) {
      const prev = this.music;
      prev.fade(prev.volume(), 0, fadeTime);
      prev.once('fade', () => prev.unload());
    }
    this.music = next;
  }

  stopMusic(fadeTime = 1000) {
    if (!this.music) return;
    const m = this.music;
    m.fade(m.volume(), 0, fadeTime);
    m.once('fade', () => m.unload());
    this.music = null;
  }

  playSfx(key, src, { volume = 1, pitch = 1 } = {}) {
    let howl = this.sfxCache.get(key);
    if (!howl) {
      howl = new Howl({
        src: Array.isArray(src) ? src : [src],
        volume: this.sfxVolume * volume,
        rate: pitch,
      });
      this.sfxCache.set(key, howl);
    }
    howl.play();
  }

  // Browsers block audio until a user gesture. Call once from a click handler.
  async unlock() {
    if (Howler.ctx && Howler.ctx.state === 'suspended') {
      await Howler.ctx.resume();
    }
  }

  setMasterVolume(v) {
    this.masterVolume = v;
    Howler.volume(v);
  }
  setMusicVolume(v) {
    this.musicVolume = v;
    if (this.music) this.music.volume(v);
  }
  setSfxVolume(v) {
    this.sfxVolume = v;
  }
}

export const audioManager = new AudioManager();
