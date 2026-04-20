import Phaser from 'phaser';
import { COLORS } from '../config.js';
import { audioManager } from '../systems/audioManager.js';

// TitleScene: the game's landing screen. Shows title in IM Fell English SC
// at 640x360 and a "Click to begin" prompt. First click unlocks the
// browser's audio context so BGM can play on later scenes.
export class TitleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TitleScene' });
  }

  create() {
    const { width, height } = this.scale;

    this.cameras.main.setBackgroundColor(COLORS.background);

    // Subtle vignette atmosphere — a dark filled rect with a softer center
    // circle drawn on top. Cheap, no asset required.
    const vignette = this.add.graphics();
    vignette.fillStyle(0x000000, 0.35);
    vignette.fillRect(0, 0, width, height);

    const title = this.add
      .text(width / 2, height / 2 - 40, 'NOCTURNE', {
        fontFamily: '"IM Fell English SC", "Cinzel", Georgia, serif',
        fontSize: '48px',
        color: '#c7c9d1',
        letterSpacing: 4,
      })
      .setOrigin(0.5)
      .setShadow(0, 0, '#a11a2f', 14, true, true);

    this.add
      .text(width / 2, height / 2, 'of the Crimson Vow', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '20px',
        color: '#a11a2f',
        fontStyle: 'italic',
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2 + 36, 'A Gothic Romance of Blood and Ash', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '12px',
        color: '#7a6c58',
      })
      .setOrigin(0.5);

    const prompt = this.add
      .text(width / 2, height - 48, 'Click to begin', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '14px',
        color: '#c7c9d1',
      })
      .setOrigin(0.5);

    // Gentle pulse on the prompt so the screen does not feel static.
    this.tweens.add({
      targets: prompt,
      alpha: 0.35,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.InOut',
    });

    // Gentle breathing glow on the title.
    this.tweens.add({
      targets: title,
      alpha: 0.85,
      duration: 2600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.InOut',
    });

    // First user gesture unlocks audio per browser autoplay policies.
    this.input.once('pointerdown', async () => {
      await audioManager.unlock();
      // Phase 0 stops here — Phase 6 will start a GameScene with the
      // Hollowmere village tilemap. For now, just flash the prompt.
      prompt.setText('— The castle waits —');
    });

    // Build-version label in a corner is useful during development.
    this.add
      .text(6, height - 14, 'v0.0.1  ·  Phase 0 · browser build', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '10px',
        color: '#4a3a52',
      })
      .setOrigin(0, 0.5);
  }
}
