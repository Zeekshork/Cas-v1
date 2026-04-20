import Phaser from 'phaser';

// UIScene: always-on-top HUD overlay. Runs in parallel with GameScene
// via Phaser's scene-over-scene pattern. Phase 3 implements the HP/MP
// bars, hearts counter, sub-weapon icon, mini-objective tooltip.
export class UIScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UIScene' });
  }

  create() {
    // TODO Phase 3:
    //   - HP bar top-left, MP bar beneath it, hearts counter, level
    //   - Current sub-weapon icon + count top-right
    //   - Buff/debuff icon stack bottom-left
    //   - Subscribe to eventBus 'player:damaged', 'item:collected', etc.
  }
}
