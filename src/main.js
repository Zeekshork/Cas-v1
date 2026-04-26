import Phaser from 'phaser';

import { GAME_WIDTH, GAME_HEIGHT, GRAVITY_Y, COLORS } from './config.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { TitleScene } from './scenes/TitleScene.js';
import { GameScene } from './scenes/GameScene.js';
import { DemoScene } from './scenes/DemoScene.js';
import { DialogueScene } from './scenes/DialogueScene.js';
import { UIScene } from './scenes/UIScene.js';

// Wait for the IM Fell English SC webfont before booting Phaser, so the
// title doesn't flash with a fallback glyph set and then snap.
async function waitForFonts() {
  if (!document.fonts?.ready) return;
  try {
    await document.fonts.load('20px "IM Fell English SC"');
    await document.fonts.ready;
  } catch {
    /* Font API failures are non-fatal — fallbacks are fine. */
  }
}

waitForFonts().then(() => {
  new Phaser.Game({
    type: Phaser.AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    pixelArt: true,
    roundPixels: true,
    backgroundColor: COLORS.background,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      parent: 'game-container',
    },
    physics: {
      default: 'arcade',
      arcade: { gravity: { y: GRAVITY_Y }, debug: false },
    },
    scene: [BootScene, PreloadScene, TitleScene, GameScene, DemoScene, DialogueScene, UIScene],
  });
});
