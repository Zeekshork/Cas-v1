import Phaser from 'phaser';
import { COLORS } from '../config.js';

// BootScene: minimal loader. Shows a "Loading..." message, loads the tiny
// handful of assets needed by PreloadScene itself, then hands off.
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // No external assets for boot — everything we need is inline.
  }

  create() {
    const { width, height } = this.scale;

    this.cameras.main.setBackgroundColor(COLORS.background);

    this.add
      .text(width / 2, height / 2, 'Loading…', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '20px',
        color: '#c7c9d1',
      })
      .setOrigin(0.5);

    // One tick, then advance so the user sees Boot briefly.
    this.time.delayedCall(200, () => this.scene.start('PreloadScene'));
  }
}
