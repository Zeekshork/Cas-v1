import Phaser from 'phaser';
import { COLORS, GAME_WIDTH, GAME_HEIGHT } from '../config.js';
import { inputManager } from '../systems/inputManager.js';

// Sheet layout for the Seraphine walk/run/jump test sprite. Row order matches
// the source PNG: walk (6), run (6), airborne (6).
const SHEET_KEY = 'seraphine-walk-run-jump';
const SHEET_PATH = 'assets/sprites/seraphine/seraphine-walk-run-jump.png';
const FRAME_W = 192;
const FRAME_H = 192;
const COLS = 6;
const ROWS = 3;

const ANIMS = {
  idle: { key: 'sera-idle', start: 0, end: 0, rate: 1, repeat: -1 },
  walk: { key: 'sera-walk', start: 0, end: 5, rate: 10, repeat: -1 },
  run: { key: 'sera-run', start: 6, end: 11, rate: 14, repeat: -1 },
  jump: { key: 'sera-jump', start: 12, end: 17, rate: 12, repeat: 0 },
};

const GROUND_Y = GAME_HEIGHT - 24;
const WALK_SPEED = 110;
const RUN_SPEED = 220;
const JUMP_SPEED = 420;

// Movement test bed for Seraphine. Loads the spritesheet if present;
// otherwise generates a labeled placeholder texture so the demo runs even
// before the real art is committed.
export class DemoScene extends Phaser.Scene {
  constructor() {
    super({ key: 'DemoScene' });
  }

  preload() {
    this.load.spritesheet(SHEET_KEY, SHEET_PATH, {
      frameWidth: FRAME_W,
      frameHeight: FRAME_H,
    });

    // If the PNG is missing (e.g. before the artist drops it in), swallow
    // the 404 and fall back to a procedural sheet inside create().
    this.load.once('loaderror', (file) => {
      if (file.key === SHEET_KEY) this._needsPlaceholder = true;
    });
  }

  create() {
    if (this._needsPlaceholder) this._buildPlaceholderSheet();

    // Allow several simultaneous touches: D-pad + jump + run can overlap.
    this.input.addPointer(3);

    this.cameras.main.setBackgroundColor(COLORS.background);

    this._drawBackdrop();
    this._buildAnims();

    const ground = this.add.rectangle(
      GAME_WIDTH / 2,
      GROUND_Y + 12,
      GAME_WIDTH * 4,
      24,
      0x1a1226,
    );
    this.physics.add.existing(ground, true);

    this.player = this.physics.add
      .sprite(GAME_WIDTH / 2, GROUND_Y - 64, SHEET_KEY, 0)
      .setCollideWorldBounds(true);

    // Tighter hitbox than the sprite frame so the character doesn't appear
    // to float above the ground.
    this.player.body.setSize(48, 110).setOffset((FRAME_W - 48) / 2, FRAME_H - 110);
    this.player.setScale(0.7);

    this.physics.add.collider(this.player, ground);
    this.physics.world.setBounds(0, 0, GAME_WIDTH * 2, GAME_HEIGHT);
    this.cameras.main.setBounds(0, 0, GAME_WIDTH * 2, GAME_HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.15, 0.15);

    this.keys = inputManager.createCursors(this);
    this.touch = this._buildTouchControls();

    this.add
      .text(8, 8, 'Keys A/D · Shift run · Space jump   —   or use the on-screen pads', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '12px',
        color: '#c7c9d1',
      })
      .setScrollFactor(0);

    this.stateLabel = this.add
      .text(8, 24, '', {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '11px',
        color: '#a11a2f',
      })
      .setScrollFactor(0);

    this.player.play(ANIMS.idle.key);
  }

  update() {
    const k = this.keys;
    const t = this.touch.state;
    const body = this.player.body;
    const onGround = body.blocked.down || body.touching.down;

    const left = isDown(k.left) || t.left;
    const right = isDown(k.right) || t.right;
    const running = isDown(k.dash) || t.run;
    const jumpPressed =
      justDown(this, k.jump) || justDown(this, k.up) || this.touch.consumeJump();

    const speed = running ? RUN_SPEED : WALK_SPEED;
    let vx = 0;
    if (left && !right) vx = -speed;
    else if (right && !left) vx = speed;

    body.setVelocityX(vx);
    if (vx < 0) this.player.setFlipX(true);
    else if (vx > 0) this.player.setFlipX(false);

    if (jumpPressed && onGround) {
      body.setVelocityY(-JUMP_SPEED);
      this.player.play(ANIMS.jump.key, true);
    }

    let nextAnim = ANIMS.idle.key;
    if (!onGround) {
      nextAnim = ANIMS.jump.key;
    } else if (vx !== 0) {
      nextAnim = running ? ANIMS.run.key : ANIMS.walk.key;
    }

    if (this.player.anims.currentAnim?.key !== nextAnim) {
      this.player.play(nextAnim, true);
    }

    this.stateLabel.setText(
      `state: ${nextAnim.replace('sera-', '')}` +
        (onGround ? '' : '  (airborne)'),
    );
  }

  _buildTouchControls() {
    // On-screen pads — left D-pad, right action cluster. Always rendered (a
    // tap on a desktop works fine too); they sit on top of the game world via
    // setScrollFactor(0) so they stay glued to the camera.
    const state = { left: false, right: false, run: false };
    let jumpEdge = false;

    const Y = GAME_HEIGHT - 46;
    const PAD_R = 30;

    const dpadLeft = this._makeButton(40, Y, PAD_R, '◄');
    const dpadRight = this._makeButton(112, Y, PAD_R, '►');
    const runBtn = this._makeButton(GAME_WIDTH - 112, Y, PAD_R, 'RUN');
    const jumpBtn = this._makeButton(GAME_WIDTH - 40, Y, PAD_R, '↑');

    const bind = (btn, onDown, onUp) => {
      btn.zone.on('pointerdown', () => {
        btn.bg.setFillStyle(0xa11a2f, 0.55);
        onDown();
      });
      const release = () => {
        btn.bg.setFillStyle(0xc7c9d1, 0.18);
        onUp();
      };
      btn.zone.on('pointerup', release);
      btn.zone.on('pointerout', release);
      btn.zone.on('pointerupoutside', release);
    };

    bind(
      dpadLeft,
      () => (state.left = true),
      () => (state.left = false),
    );
    bind(
      dpadRight,
      () => (state.right = true),
      () => (state.right = false),
    );
    bind(
      runBtn,
      () => (state.run = true),
      () => (state.run = false),
    );
    bind(
      jumpBtn,
      () => (jumpEdge = true),
      () => {},
    );

    return {
      state,
      consumeJump() {
        if (!jumpEdge) return false;
        jumpEdge = false;
        return true;
      },
    };
  }

  _makeButton(x, y, r, label) {
    const bg = this.add
      .circle(x, y, r, 0xc7c9d1, 0.18)
      .setStrokeStyle(2, 0xc7c9d1, 0.55)
      .setScrollFactor(0)
      .setDepth(100);
    const text = this.add
      .text(x, y, label, {
        fontFamily: '"IM Fell English SC", Georgia, serif',
        fontSize: '16px',
        color: '#c7c9d1',
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(101);
    const zone = this.add
      .zone(x, y, r * 2.4, r * 2.4)
      .setScrollFactor(0)
      .setDepth(102)
      .setInteractive({ useHandCursor: true });
    return { bg, text, zone };
  }

  _buildAnims() {
    for (const cfg of Object.values(ANIMS)) {
      if (this.anims.exists(cfg.key)) continue;
      this.anims.create({
        key: cfg.key,
        frames: this.anims.generateFrameNumbers(SHEET_KEY, {
          start: cfg.start,
          end: cfg.end,
        }),
        frameRate: cfg.rate,
        repeat: cfg.repeat,
      });
    }
  }

  _drawBackdrop() {
    // Soft moonlit gradient + a couple of silhouettes so movement is visible
    // against more than a flat background.
    const g = this.add.graphics();
    g.fillGradientStyle(0x0a0714, 0x0a0714, 0x1a1226, 0x2a1a2e, 1);
    g.fillRect(0, 0, GAME_WIDTH * 2, GAME_HEIGHT);
    g.setScrollFactor(0.4);

    const moon = this.add.circle(GAME_WIDTH * 0.78, 64, 22, 0xd6c9a6, 0.85);
    moon.setScrollFactor(0.2);

    const trees = this.add.graphics();
    trees.fillStyle(0x000000, 0.55);
    for (let i = 0; i < 14; i++) {
      const x = i * 96 + ((i * 37) % 24);
      const h = 60 + ((i * 53) % 40);
      trees.fillTriangle(x, GROUND_Y, x + 28, GROUND_Y - h, x + 56, GROUND_Y);
    }
    trees.setScrollFactor(0.7);
  }

  _buildPlaceholderSheet() {
    // Builds a 6x3 sheet of distinct frames so the animations look animated
    // even without the real art. Walk = blue, run = crimson, jump = gold.
    const palette = [
      { label: 'WALK', color: 0x4a78c0 },
      { label: 'RUN', color: 0xa11a2f },
      { label: 'JUMP', color: 0xd6a23a },
    ];

    const sheet = this.textures.createCanvas(SHEET_KEY, FRAME_W * COLS, FRAME_H * ROWS);
    const ctx = sheet.getContext();

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const fx = col * FRAME_W;
        const fy = row * FRAME_H;
        const { label, color } = palette[row];
        const bob = Math.sin((col / COLS) * Math.PI * 2) * 12;

        ctx.fillStyle = '#0a0714';
        ctx.fillRect(fx, fy, FRAME_W, FRAME_H);

        ctx.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
        const bodyW = 48;
        const bodyH = 110;
        const bx = fx + (FRAME_W - bodyW) / 2;
        const by = fy + (FRAME_H - bodyH) - 8 + bob;
        ctx.fillRect(bx, by, bodyW, bodyH);

        // Head
        ctx.fillStyle = '#d6c9a6';
        ctx.beginPath();
        ctx.arc(fx + FRAME_W / 2, by - 14, 18, 0, Math.PI * 2);
        ctx.fill();

        // Frame index + label
        ctx.fillStyle = '#c7c9d1';
        ctx.font = '20px serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${label} ${col + 1}`, fx + FRAME_W / 2, fy + 28);
      }
    }

    sheet.refresh();

    // Re-register the texture as a spritesheet with the right grid so
    // generateFrameNumbers picks up frames 0..17 in row-major order.
    const canvasEl = sheet.getSourceImage();
    this.textures.remove(SHEET_KEY);
    this.textures.addSpriteSheet(SHEET_KEY, canvasEl, {
      frameWidth: FRAME_W,
      frameHeight: FRAME_H,
    });
  }
}

function isDown(key) {
  if (!key) return false;
  if (Array.isArray(key)) return key.some((k) => k.isDown);
  if (key.isDown !== undefined) return key.isDown;
  return Object.values(key).some((k) => k.isDown);
}

function justDown(scene, key) {
  if (!key) return false;
  const check = (k) => Phaser.Input.Keyboard.JustDown(k);
  if (Array.isArray(key)) return key.some(check);
  if (key.isDown !== undefined) return check(key);
  return Object.values(key).some(check);
}
