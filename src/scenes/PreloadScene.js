import Phaser from 'phaser';
import { COLORS } from '../config.js';

// PreloadScene: loads assets shared across all scenes (UI, title bg, shared
// SFX). Renders a progress bar while loading. Phase 0 has no real assets
// yet — keep this list short and fill in as artists/downloads come in.
export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    const { width, height } = this.scale;

    this.cameras.main.setBackgroundColor(COLORS.background);

    const barWidth = 260;
    const barHeight = 6;
    const barX = (width - barWidth) / 2;
    const barY = height / 2 + 14;

    const label = this.add
      .text(width / 2, height / 2 - 12, 'Preparing the castle…', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '16px',
        color: '#c7c9d1',
      })
      .setOrigin(0.5);

    const frame = this.add.rectangle(width / 2, barY, barWidth, barHeight, 0x2a1a2e);
    const fill = this.add.rectangle(barX, barY, 1, barHeight, 0xa11a2f).setOrigin(0, 0.5);

    this.load.on('progress', (value) => {
      fill.width = Math.max(1, barWidth * value);
    });

    this.load.on('complete', () => {
      label.destroy();
      frame.destroy();
      fill.destroy();
    });

    // Phase 0 has no committed asset files yet. Real loads land here in
    // Phase 1 (tilemap, Seraphine spritesheet, title BGM, etc.).
  }

  create() {
    this.scene.start('TitleScene');
  }
}
