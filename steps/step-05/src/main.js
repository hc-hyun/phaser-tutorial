import Phaser from 'phaser';
import tutorialMarkdown from '../TUTORIAL.md?raw';
import './styles.css';
import { createTutorialOverlay } from '../../../src/shared/tutorialOverlay.js';

const TILE_SIZE = 64;
const PLAYER_SPEED = 230;
const ROUND_SECONDS = 30;
const GEM_POSITIONS = [[192, 160], [448, 160], [736, 224], [256, 416], [672, 416]];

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

    for (let x = TILE_SIZE / 2; x < this.scale.width; x += TILE_SIZE) {
      for (let y = TILE_SIZE / 2; y < this.scale.height; y += TILE_SIZE) {
        this.add.image(x, y, 'sokoban', 'ground_03.png');
      }
    }

    this.walls = this.physics.add.staticGroup();
    [[384, 288], [448, 288], [512, 288], [640, 352]].forEach(([x, y]) => {
      this.walls.create(x, y, 'sokoban', 'crate_05.png');
    });

    this.gems = this.physics.add.staticGroup();
    GEM_POSITIONS.forEach(([x, y]) => {
      this.gems.create(x, y, 'icons', 'star.png').setScale(0.8).refreshBody();
    });

    this.player = this.physics.add.sprite(96, 96, 'sokoban', 'player_01.png');
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(34, 40);
    this.player.body.setOffset(4, 10);

    this.physics.add.collider(this.player, this.walls);
    this.physics.add.overlap(this.player, this.gems, this.collectGem, null, this);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');
    this.restartKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);

    const textStyle = {
      fontFamily: 'Arial, sans-serif',
      fontSize: '24px',
      color: '#ffffff',
      stroke: '#111827',
      strokeThickness: 4
    };
    this.scoreText = this.add.text(20, 18, '점수: 0', textStyle);
    this.timeText = this.add.text(20, 50, `시간: ${ROUND_SECONDS}`, textStyle);
    this.messageText = this.add.text(480, 270, '', { ...textStyle, fontSize: '34px', align: 'center' }).setOrigin(0.5);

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

    createTutorialOverlay(this, tutorialMarkdown);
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
  }

  collectGem(player, gem) {
    gem.disableBody(true, true);
    this.score += 10;
    this.scoreText.setText(`점수: ${this.score}`);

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
    arcade: { gravity: { y: 0 }, debug: false }
  },
  scene: [GameScene]
};

new Phaser.Game(config);
