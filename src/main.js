// Phaser 게임 설정
const config = {
    type: Phaser.AUTO,
    width: 1200,
    height: 800,
    parent: 'game-container',
    backgroundColor: '#e8f4f8',
    scene: [
        BootScene,
        MainScene,
        ProjectsScene,
        TalentsScene,
        FinanceScene
    ],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    }
};

// 게임 인스턴스 생성
const game = new Phaser.Game(config);
