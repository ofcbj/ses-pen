class TalentsScene extends Phaser.Scene {
    constructor() {
        super({ key: 'TalentsScene' });
    }

    create() {
        this.gameState = this.registry.get('gameState');
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // 반투명 배경 오버레이
        const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);
        overlay.setInteractive();
        overlay.on('pointerdown', () => {
            this.scene.stop();
        });

        // 팝업 윈도우
        const windowWidth = 1000;
        const windowHeight = 650;
        const windowX = width / 2;
        const windowY = height / 2;

        const window = this.add.rectangle(windowX, windowY, windowWidth, windowHeight, 0xffffff);
        window.setStrokeStyle(2, 0x2c3e50);

        // 헤더
        const header = this.add.rectangle(windowX, windowY - windowHeight / 2 + 30, windowWidth, 60, 0x2c3e50);

        // 선택된 프로젝트가 있으면 표시
        const selectedProject = this.registry.get('selectedProject');
        const headerTitle = selectedProject
            ? `👥 エンジニアリスト - ${selectedProject.title}`
            : '👥 エンジニアリスト';

        this.add.text(windowX - windowWidth / 2 + 20, windowY - windowHeight / 2 + 15, headerTitle, {
            fontFamily: 'Arial',
            fontSize: '22px',
            color: '#ffffff',
            fontStyle: 'bold'
        });

        // 닫기 버튼
        const closeBtn = this.add.text(windowX + windowWidth / 2 - 40, windowY - windowHeight / 2 + 15, '×', {
            fontFamily: 'Arial',
            fontSize: '32px',
            color: '#ffffff'
        });
        closeBtn.setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => {
            this.scene.stop();
            this.registry.remove('selectedProject');
        });
        closeBtn.on('pointerover', () => {
            closeBtn.setScale(1.2);
        });
        closeBtn.on('pointerout', () => {
            closeBtn.setScale(1);
        });

        // 인재 카드 그리드
        const cardWidth = 220;
        const cardHeight = 260;
        const padding = 20;
        const cardsPerRow = 4;
        const startX = windowX - windowWidth / 2 + 40 + cardWidth / 2;
        const startY = windowY - windowHeight / 2 + 100;

        const listContainer = this.add.container(0, 0);

        this.gameState.employees.forEach((talent, index) => {
            const col = index % cardsPerRow;
            const row = Math.floor(index / cardsPerRow);
            const cardX = startX + col * (cardWidth + padding);
            const cardY = startY + row * (cardHeight + padding);

            this.createTalentCard(talent, cardX, cardY, cardWidth, cardHeight, listContainer, selectedProject);
        });

        // 스크롤
        const maxScroll = Math.max(0, (cardHeight + padding) * Math.ceil(this.gameState.employees.length / cardsPerRow) - (windowHeight - 120));
        let currentScroll = 0;

        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {
            if (this.scene.isActive('TalentsScene')) {
                currentScroll = Phaser.Math.Clamp(currentScroll + deltaY * 0.5, 0, maxScroll);
                listContainer.setY(-currentScroll);
            }
        });
    }

    createTalentCard(talent, x, y, width, height, container, selectedProject) {
        // 카드 배경
        const cardBg = this.add.rectangle(x, y, width, height, 0xffffff);
        cardBg.setStrokeStyle(2, 0xe0e0e0);

        // 상태에 따른 배경색
        if (talent.status === 'deployed') {
            cardBg.setFillStyle(0xf5f5f5);
        }

        // 아바타 (이름의 첫 글자)
        const avatarBg = this.add.circle(x, y - height / 2 + 50, 35, 0x2196F3);
        const avatarText = this.add.text(x, y - height / 2 + 50, talent.name.charAt(0), {
            fontFamily: 'Arial',
            fontSize: '28px',
            color: '#ffffff',
            fontStyle: 'bold'
        });
        avatarText.setOrigin(0.5);

        // 이름
        const nameText = this.add.text(x, y - height / 2 + 100, talent.name, {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: '#2c3e50',
            fontStyle: 'bold'
        });
        nameText.setOrigin(0.5);

        // 레벨
        const levelText = this.add.text(x, y - height / 2 + 125, talent.level, {
            fontFamily: 'Arial',
            fontSize: '13px',
            color: '#6b7280'
        });
        levelText.setOrigin(0.5);

        // 상태
        const statusColor = talent.status === 'available' ? 0x4CAF50 : 0x9e9e9e;
        const statusLabel = talent.status === 'available' ? '待機中' : '派遣中';
        const statusBg = this.add.rectangle(x, y - height / 2 + 155, 80, 25, statusColor);
        const statusText = this.add.text(x, y - height / 2 + 155, statusLabel, {
            fontFamily: 'Arial',
            fontSize: '12px',
            color: '#ffffff'
        });
        statusText.setOrigin(0.5);

        // 스킬
        const skillsY = y - height / 2 + 185;
        const skillsToShow = talent.skills.slice(0, 4);
        skillsToShow.forEach((skill, i) => {
            const row = Math.floor(i / 2);
            const col = i % 2;
            const skillX = x - 50 + col * 100;
            const skillY = skillsY + row * 25;

            const skillBg = this.add.rectangle(skillX, skillY, 90, 22, 0xf3e5f5);
            const skillText = this.add.text(skillX, skillY, skill, {
                fontFamily: 'Arial',
                fontSize: '11px',
                color: '#7b1fa2'
            });
            skillText.setOrigin(0.5);

            container.add([skillBg, skillText]);
        });

        // 인터랙션 (선택된 프로젝트가 있고 인재가 가능할 때만)
        if (talent.status === 'available') {
            cardBg.setInteractive({ useHandCursor: true });

            cardBg.on('pointerover', () => {
                cardBg.setFillStyle(0xe8f5e9);
                cardBg.setScale(1.02);
            });

            cardBg.on('pointerout', () => {
                cardBg.setFillStyle(0xffffff);
                cardBg.setScale(1);
            });

            cardBg.on('pointerdown', () => {
                if (selectedProject) {
                    this.assignTalentToProject(talent, selectedProject);
                } else {
                    this.showTalentDetails(talent);
                }
            });
        }

        container.add([cardBg, avatarBg, avatarText, nameText, levelText, statusBg, statusText]);
    }

    assignTalentToProject(talent, project) {
        const success = this.gameState.createContract(project.id, talent.id);

        if (success) {
            // 성공 메시지
            const width = this.cameras.main.width;
            const height = this.cameras.main.height;

            const messageBox = this.add.rectangle(width / 2, height / 2, 400, 200, 0x4CAF50);
            messageBox.setStrokeStyle(2, 0xffffff);

            const messageText = this.add.text(width / 2, height / 2 - 30, `${talent.name}を\n${project.title}に\n派遣しました！`, {
                fontFamily: 'Arial',
                fontSize: '18px',
                color: '#ffffff',
                align: 'center',
                fontStyle: 'bold'
            });
            messageText.setOrigin(0.5);

            const okButton = this.add.rectangle(width / 2, height / 2 + 60, 100, 40, 0xffffff);
            okButton.setInteractive({ useHandCursor: true });
            const okText = this.add.text(width / 2, height / 2 + 60, 'OK', {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: '#4CAF50',
                fontStyle: 'bold'
            });
            okText.setOrigin(0.5);

            okButton.on('pointerdown', () => {
                messageBox.destroy();
                messageText.destroy();
                okButton.destroy();
                okText.destroy();
                this.registry.remove('selectedProject');
                this.scene.stop();
            });

            // 3초 후 자동으로 닫기
            this.time.delayedCall(3000, () => {
                if (messageBox.active) {
                    messageBox.destroy();
                    messageText.destroy();
                    okButton.destroy();
                    okText.destroy();
                    this.registry.remove('selectedProject');
                    this.scene.stop();
                }
            });
        }
    }

    showTalentDetails(talent) {
        console.log('Talent details:', talent);
    }
}
