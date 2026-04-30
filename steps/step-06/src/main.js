import Phaser from 'phaser';
import tutorialMarkdown from '../TUTORIAL.md?raw';
import './styles.css';
import { createTutorialOverlay } from '../../../src/shared/tutorialOverlay.js';

const WORLD_WIDTH = 1600;
const WORLD_HEIGHT = 1200;
const TILE_SIZE = 64;
const PLAYER_SPEED = 230;
const ROUND_SECONDS = 45;
const GEM_POSITIONS = [
  [192, 192],
  [512, 192],
  [960, 256],
  [1344, 256],
  [320, 640],
  [768, 576],
  [1216, 640],
  [448, 960],
  [896, 960],
  [1408, 960]
];
const WALL_POSITIONS = [
  [384, 320],
  [448, 320],
  [512, 320],
  [896, 384],
  [960, 384],
  [1024, 384],
  [640, 704],
  [704, 704],
  [768, 704],
  [1152, 832],
  [1216, 832],
  [1280, 832],
  [256, 896],
  [320, 896]
];

class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload() {
    this.load.atlasXML('sokoban', '/assets/kenney/sokoban_spritesheet.png', '/assets/kenney/sokoban_spritesheet.xml');
    this.load.atlasXML('icons', '/assets/kenney/game_icons_white.png', '/assets/kenney/game_icons_white.xml');
  }

  create() {
    this.score = 0;
    this.remainingSeconds = ROUND_SECONDS;
    this.gameOver = false;

    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.createGround();
    this.createWalls();
    this.createGems();
    this.createPlayer();
    this.createUi();
    this.createTimer();
    this.createCamera();
    createTutorialOverlay(this, tutorialMarkdown);

    this.physics.add.collider(this.player, this.walls);
    this.physics.add.overlap(this.player, this.gems, this.collectGem, null, this);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');
    this.restartKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
  }

  update() {
    if (Phaser.Input.Keyboard.JustDown(this.restartKey)) {
      this.scene.restart();
      return;
    }

    if (this.gameOver) {
      this.player.setVelocity(0);
      return;
    }

    const x = Number(this.cursors.right.isDown || this.wasd.D.isDown) -
      Number(this.cursors.left.isDown || this.wasd.A.isDown);
    const y = Number(this.cursors.down.isDown || this.wasd.S.isDown) -
      Number(this.cursors.up.isDown || this.wasd.W.isDown);

    const direction = new Phaser.Math.Vector2(x, y).normalize();
    this.player.setVelocity(direction.x * PLAYER_SPEED, direction.y * PLAYER_SPEED);

    if (direction.lengthSq() > 0) {
      this.player.setFlipX(direction.x < 0);
    }
  }

  createGround() {
    const frames = ['ground_01.png', 'ground_02.png', 'ground_03.png'];

    for (let x = TILE_SIZE / 2; x < WORLD_WIDTH; x += TILE_SIZE) {
      for (let y = TILE_SIZE / 2; y < WORLD_HEIGHT; y += TILE_SIZE) {
        const frame = frames[((x / TILE_SIZE) + (y / TILE_SIZE)) % frames.length];
        this.add.image(x, y, 'sokoban', frame).setAlpha(0.92);
      }
    }
  }

  createWalls() {
    this.walls = this.physics.add.staticGroup();

    for (let x = TILE_SIZE / 2; x < WORLD_WIDTH; x += TILE_SIZE) {
      this.walls.create(x, TILE_SIZE / 2, 'sokoban', 'block_04.png');
      this.walls.create(x, WORLD_HEIGHT - TILE_SIZE / 2, 'sokoban', 'block_04.png');
    }

    for (let y = TILE_SIZE * 1.5; y < WORLD_HEIGHT - TILE_SIZE; y += TILE_SIZE) {
      this.walls.create(TILE_SIZE / 2, y, 'sokoban', 'block_04.png');
      this.walls.create(WORLD_WIDTH - TILE_SIZE / 2, y, 'sokoban', 'block_04.png');
    }

    WALL_POSITIONS.forEach(([x, y], index) => {
      this.walls.create(x, y, 'sokoban', index % 2 === 0 ? 'crate_05.png' : 'crate_16.png');
    });
  }

  createGems() {
    this.gems = this.physics.add.staticGroup();
    GEM_POSITIONS.forEach(([x, y]) => {
      this.gems.create(x, y, 'icons', 'star.png').setScale(0.8).refreshBody();
    });
  }

  createPlayer() {
    this.player = this.physics.add.sprite(128, 128, 'sokoban', 'player_01.png');
    this.player.setCollideWorldBounds(true);
    this.player.setDepth(5);
    this.player.body.setSize(34, 40);
    this.player.body.setOffset(4, 10);
  }

  createUi() {
    const textStyle = {
      fontFamily: 'Arial, sans-serif',
      fontSize: '24px',
      color: '#ffffff',
      stroke: '#111827',
      strokeThickness: 4
    };

    this.scoreText = this.add.text(18, 16, '점수: 0', textStyle).setScrollFactor(0).setDepth(20);
    this.timeText = this.add.text(18, 48, `시간: ${ROUND_SECONDS}`, textStyle).setScrollFactor(0).setDepth(20);
    this.messageText = this.add.text(480, 270, '', {
      ...textStyle,
      fontSize: '34px',
      align: 'center'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30);
  }

  createTimer() {
    this.roundTimer = this.time.addEvent({
      delay: 1000,
      callback: () => {
        this.remainingSeconds -= 1;
        this.timeText.setText(`시간: ${this.remainingSeconds}`);

        if (this.remainingSeconds <= 0) {
          this.finishGame('시간 종료\nR 키로 다시 시작');
        }
      },
      callbackScope: this,
      loop: true
    });
  }

  createCamera() {
    const camera = this.cameras.main;
    camera.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    camera.startFollow(this.player, true, 0.12, 0.12);
    camera.fadeIn(400, 17, 24, 39);
  }

  collectGem(player, gem) {
    gem.disableBody(true, true);
    this.score += 10;
    this.scoreText.setText(`점수: ${this.score}`);
    this.cameras.main.flash(90, 255, 255, 255);

    if (this.gems.countActive(true) === 0) {
      this.finishGame(`모두 수집!\n최종 점수: ${this.score}\nR 키로 다시 시작`);
    }
  }

  finishGame(message) {
    if (this.gameOver) {
      return;
    }

    this.gameOver = true;
    this.player.setVelocity(0);
    this.roundTimer.remove();
    this.messageText.setText(message);
    this.cameras.main.shake(160, 0.004);
  }
}

const config = {
  type: Phaser.AUTO,
  backgroundColor: '#111827',
  parent: 'game-container',
  scale: {
    parent: 'game-container',
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 960,
    height: 540
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [GameScene]
};

new Phaser.Game(config);
