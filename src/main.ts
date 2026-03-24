import Phaser from 'phaser';

// 场景：加载图片 + 显示角色
class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  // 1. 加载资源
  preload() {
    this.load.image('player', '/src/assets/sprites/player.png');
  }

  // 2. 创建角色
  create() {
    // 在屏幕正中央显示像素主角
    this.add.image(160, 120, 'player');
  }
}

// 游戏配置
const config = {
  type: Phaser.AUTO,
  width: 320,
  height: 240,
  scene: MainScene,
  backgroundColor: '#000000' // 黑色画布
};

new Phaser.Game(config);