import Phaser from 'phaser';
import tutorialMarkdown from '../TUTORIAL.md?raw';
import './styles.css';
import { createTutorialOverlay } from '../../../src/shared/tutorialOverlay.js';

const TILE_SIZE = 64;
const PLAYER_SPEED = 230;

class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload() {
    this.load.atlasXML(
      'sokoban',
      '/assets/kenney/sokoban_spritesheet.png',
      '/assets/kenney/sokoban_spritesheet.xml'
    );
  }

  create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    for (let x = TILE_SIZE / 2; x < this.scale.width; x += TILE_SIZE) {
      for (let y = TILE_SIZE / 2; y < this.scale.height; y += TILE_SIZE) {
        this.add.image(x, y, 'sokoban', 'ground_02.png');
      }
    }

    this.player = this.physics.add.sprite(centerX, centerY, 'sokoban', 'player_01.png');
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(34, 40);
    this.player.body.setOffset(4, 10);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');

    this.add.text(20, 18, 'Step 03: 방향키 또는 WASD로 이동합니다.', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '22px',
      color: '#ffffff',
      stroke: '#111827',
      strokeThickness: 4
    });

    createTutorialOverlay(this, tutorialMarkdown);
  }

  update() {
    const x = Number(this.cursors.right.isDown || this.wasd.D.isDown) -
      Number(this.cursors.left.isDown || this.wasd.A.isDown);
    const y = Number(this.cursors.down.isDown || this.wasd.S.isDown) -
      Number(this.cursors.up.isDown || this.wasd.W.isDown);

    const direction = new Phaser.Math.Vector2(x, y).normalize();
    this.player.setVelocity(direction.x * PLAYER_SPEED, direction.y * PLAYER_SPEED);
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
