import Phaser from 'phaser';
import tutorialMarkdown from '../TUTORIAL.md?raw';
import './styles.css';
import { createTutorialOverlay } from '../../../src/shared/tutorialOverlay.js';

const TILE_SIZE = 64;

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
        this.add.image(x, y, 'sokoban', 'ground_01.png');
      }
    }

    this.add.image(centerX, centerY, 'sokoban', 'player_01.png').setScale(1.4);
    this.add.image(centerX - 128, centerY, 'sokoban', 'crate_05.png');
    this.add.image(centerX + 128, centerY, 'sokoban', 'block_04.png');
    this.add.text(20, 18, 'Step 02: preload()로 Kenney 아틀라스를 로드했습니다.', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '22px',
      color: '#ffffff',
      stroke: '#111827',
      strokeThickness: 4
    });

    createTutorialOverlay(this, tutorialMarkdown);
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
    width: 1280 ,
    height: 720
  },
  scene: [GameScene]
};

new Phaser.Game(config);
