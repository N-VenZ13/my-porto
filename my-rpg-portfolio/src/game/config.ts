import Phaser from 'phaser';
import { MainScene } from './scenes/MainScene';

export const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container', // Harus match dengan ID div di React
    backgroundColor: '#0a110a',
    
    // CONFIG SKALA DIPERBAIKI
    scale: {
        mode: Phaser.Scale.RESIZE, // Game akan mengikuti ukuran div parent
        width: '100%',
        height: '100%',
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0, x: 0 },
            debug: true // Matikan ini nanti kalau sudah release
        }
    },
    scene: [MainScene]
};