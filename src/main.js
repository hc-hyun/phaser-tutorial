import Phaser from 'phaser';
import './styles.css';
import { GameScene } from './scenes/GameScene.js';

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
