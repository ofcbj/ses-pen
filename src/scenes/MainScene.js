class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainScene' });
    }

    create() {
        this.gameState = this.registry.get('gameState');
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // 배경색
        this.cameras.main.setBackgroundColor('#e8f4f8');

        // 상단 바 배경
        const topBar = this.add.rectangle(width / 2, 40, width, 80, 0x2c3e50);

        // 회사 이름
        this.add.text(30, 25, 'テックパートナーズ株式会社', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
            fontStyle: 'bold'
        });

        // 통계 정보
        const statsX = width - 500;
        this.moneyText = this.add.text(statsX, 25, '', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        });

        this.reputationText = this.add.text(statsX + 200, 25, '', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        });

        this.employeesText = this.add.text(statsX + 350, 25, '', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        });

        // 사무실 배경
        this.createOfficeBackground();

        // 책상과 컴퓨터
        this.createDesk();

        // 액션 버튼들
        this.createActionButtons();

        // UI 업데이트
        this.updateUI();

        // ESC 키로 씬 닫기
        this.input.keyboard.on('keydown-ESC', () => {
            this.scene.stop('ProjectsScene');
            this.scene.stop('TalentsScene');
            this.scene.stop('FinanceScene');
        });
    }

    createOfficeBackground() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // 벽
        const wall = this.add.rectangle(width / 2, height / 2 + 100, width, height - 100, 0xf0e6d2);

        // 바닥
        const floor = this.add.rectangle(width / 2, height - 100, width, 200, 0xc4b5a0);

        // 창문
        const windowWidth = 200;
        const windowHeight = 250;
        const windowY = 250;

        for (let i = 0; i < 3; i++) {
            const x = 200 + i * 300;
            // 창틀
            const windowFrame = this.add.rectangle(x, windowY, windowWidth, windowHeight, 0x8b7355);
            // 유리
            const windowGlass = this.add.rectangle(x, windowY, windowWidth - 20, windowHeight - 20, 0x87ceeb, 0.6);

            // 창문 십자선
            this.add.rectangle(x, windowY, 5, windowHeight - 20, 0x8b7355);
            this.add.rectangle(x, windowY, windowWidth - 20, 5, 0x8b7355);
        }
    }

    createDesk() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // 책상
        const deskWidth = 400;
        const deskHeight = 200;
        const deskX = width / 2;
        const deskY = height - 200;

        const desk = this.add.rectangle(deskX, deskY, deskWidth, deskHeight, 0x8b6f47);

        // 책상 상판
        const deskTop = this.add.rectangle(deskX, deskY - deskHeight / 2, deskWidth + 20, 30, 0xa0826d);

        // 컴퓨터 모니터
        const monitorWidth = 180;
        const monitorHeight = 120;
        const monitorX = deskX;
        const monitorY = deskY - 120;

        // 모니터 화면
        const monitor = this.add.rectangle(monitorX, monitorY, monitorWidth, monitorHeight, 0x1a1a1a);

        // 모니터 테두리
        const monitorFrame = this.add.rectangle(monitorX, monitorY, monitorWidth + 10, monitorHeight + 10, 0x333333);
        monitorFrame.setStrokeStyle(3, 0x555555);

        // 모니터 화면을 위로
        monitor.setDepth(1);

        // 화면 효과 (파란빛)
        const screen = this.add.rectangle(monitorX, monitorY, monitorWidth - 20, monitorHeight - 20, 0x1e3a8a, 0.8);
        screen.setDepth(2);

        // 모니터 스탠드
        this.add.rectangle(monitorX, deskY - 50, 30, 20, 0x333333);
        this.add.rectangle(monitorX, deskY - 35, 60, 10, 0x333333);

        // 키보드
        this.add.rectangle(deskX, deskY - 10, 150, 50, 0x2a2a2a);

        // 마우스
        this.add.ellipse(deskX + 100, deskY - 10, 30, 40, 0x2a2a2a);
    }

    createActionButtons() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // 재무 버튼
        const financeBtn = this.createButton(width - 150, 130, '💰 財務管理', 0x4CAF50, () => {
            this.scene.launch('FinanceScene');
        });

        // 프로젝트 버튼
        const projectsBtn = this.createButton(width / 2 - 150, height - 80, '📋 案件リスト', 0x2196F3, () => {
            this.scene.launch('ProjectsScene');
        });

        // 인재 버튼
        const talentsBtn = this.createButton(width / 2 + 150, height - 80, '👥 人材リスト', 0x9C27B0, () => {
            this.scene.launch('TalentsScene');
        });
    }

    createButton(x, y, text, color, callback) {
        const button = this.add.container(x, y);

        const bg = this.add.rectangle(0, 0, 200, 60, color);
        bg.setInteractive({ useHandCursor: true });
        bg.setStrokeStyle(2, 0xffffff, 0.5);

        const label = this.add.text(0, 0, text, {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff',
            fontStyle: 'bold'
        });
        label.setOrigin(0.5);

        button.add([bg, label]);

        // 호버 효과
        bg.on('pointerover', () => {
            bg.setFillStyle(Phaser.Display.Color.GetColor(
                Math.min(255, Phaser.Display.Color.IntegerToColor(color).r + 30),
                Math.min(255, Phaser.Display.Color.IntegerToColor(color).g + 30),
                Math.min(255, Phaser.Display.Color.IntegerToColor(color).b + 30)
            ));
            button.setScale(1.05);
        });

        bg.on('pointerout', () => {
            bg.setFillStyle(color);
            button.setScale(1);
        });

        bg.on('pointerdown', () => {
            button.setScale(0.95);
        });

        bg.on('pointerup', () => {
            button.setScale(1.05);
            if (callback) callback();
        });

        return button;
    }

    updateUI() {
        this.moneyText.setText(`💰 ¥${this.gameState.money.toLocaleString()}`);
        this.reputationText.setText(`⭐ ${this.gameState.reputation}`);
        this.employeesText.setText(`👥 ${this.gameState.employees.length}名`);
    }

    update() {
        // 다른 씬에서 돌아왔을 때 UI 업데이트
        if (this.scene.isActive('MainScene')) {
            this.updateUI();
        }
    }
}
