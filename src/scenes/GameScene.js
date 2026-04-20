import Phaser from 'phaser';

// GameScene: the main gameplay scene. Owns the tilemap, player, enemies.
// Phase 1 (movement prototype) fleshes this out — for Phase 0 it is a stub.
export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // TODO Phase 1:
    //   - Load /public/maps/test_room.json via this.make.tilemap
    //   - Spawn Player (src/entities/Player.js) at the spawn marker
    //   - Start UIScene overlay with this.scene.launch('UIScene')
    //   - Start camera follow: this.cameras.main.startFollow(this.player)
  }
}
