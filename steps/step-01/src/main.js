import Phaser from 'phaser';
import tutorialMarkdown from '../TUTORIAL.md?raw';
import './styles.css';
import { createTutorialOverlay } from '../../../src/shared/tutorialOverlay.js';

class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    this.add.text(centerX, centerY - 40, 'Step 01', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '42px',
      color: '#ffffff'
    }).setOrigin(0.5);

    this.add.text(centerX, centerY + 18, 'Phaser.Game과 Scene이 준비되었습니다.', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '22px',
      color: '#dbeafe'
    }).setOrigin(0.5);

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
    width: 1280,
    height: 720
  },
  scene: [GameScene]
};

new Phaser.Game(config);
