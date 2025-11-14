class ProjectsScene extends Phaser.Scene {
    constructor() {
        super({ key: 'ProjectsScene' });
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
        const windowWidth = 900;
        const windowHeight = 600;
        const windowX = width / 2;
        const windowY = height / 2;

        const window = this.add.rectangle(windowX, windowY, windowWidth, windowHeight, 0xffffff);
        window.setStrokeStyle(2, 0x2c3e50);

        // 헤더
        const header = this.add.rectangle(windowX, windowY - windowHeight / 2 + 30, windowWidth, 60, 0x2c3e50);

        this.add.text(windowX - windowWidth / 2 + 20, windowY - windowHeight / 2 + 15, '📋 利用可能な案件', {
            fontFamily: 'Arial',
            fontSize: '24px',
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
        });
        closeBtn.on('pointerover', () => {
            closeBtn.setScale(1.2);
        });
        closeBtn.on('pointerout', () => {
            closeBtn.setScale(1);
        });

        // 프로젝트 리스트 컨테이너
        const listContainer = this.add.container(0, 0);

        const startY = windowY - windowHeight / 2 + 80;
        const itemHeight = 150;
        const padding = 15;

        this.gameState.projects.forEach((project, index) => {
            const itemY = startY + index * (itemHeight + padding);

            // 프로젝트 카드 배경
            const cardBg = this.add.rectangle(windowX, itemY, windowWidth - 40, itemHeight, 0xf8f9fa);
            cardBg.setStrokeStyle(2, 0xe0e0e0);
            cardBg.setInteractive({ useHandCursor: true });

            // 난이도 색상
            const difficultyColors = {
                easy: 0x4CAF50,
                medium: 0xFF9800,
                hard: 0xF44336
            };

            const difficultyLabels = {
                easy: '初級',
                medium: '中級',
                hard: '上級'
            };

            // 프로젝트 제목
            const title = this.add.text(windowX - windowWidth / 2 + 60, itemY - 50, project.title, {
                fontFamily: 'Arial',
                fontSize: '20px',
                color: '#2c3e50',
                fontStyle: 'bold'
            });

            // 난이도 배지
            const difficulty = this.add.rectangle(windowX + windowWidth / 2 - 100, itemY - 50, 80, 30, difficultyColors[project.difficulty]);
            const difficultyText = this.add.text(windowX + windowWidth / 2 - 100, itemY - 50, difficultyLabels[project.difficulty], {
                fontFamily: 'Arial',
                fontSize: '14px',
                color: '#ffffff'
            });
            difficultyText.setOrigin(0.5);

            // 클라이언트
            const client = this.add.text(windowX - windowWidth / 2 + 60, itemY - 20, project.client, {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: '#6b7280'
            });

            // 상세 정보
            const detailsY = itemY + 20;
            const details = [
                `⏱️ ${project.duration}ヶ月`,
                `💰 ¥${project.monthlyRate.toLocaleString()}/月`,
                `💵 総額: ¥${(project.monthlyRate * project.duration).toLocaleString()}`
            ];

            details.forEach((detail, i) => {
                this.add.text(windowX - windowWidth / 2 + 60 + i * 250, detailsY, detail, {
                    fontFamily: 'Arial',
                    fontSize: '14px',
                    color: '#2c3e50'
                });
            });

            // 스킬 태그
            const skillsY = itemY + 50;
            project.requiredSkills.forEach((skill, i) => {
                const skillX = windowX - windowWidth / 2 + 60 + i * 100;
                const skillBg = this.add.rectangle(skillX + 35, skillsY, 90, 25, 0xe3f2fd);
                const skillText = this.add.text(skillX + 35, skillsY, skill, {
                    fontFamily: 'Arial',
                    fontSize: '12px',
                    color: '#1976d2'
                });
                skillText.setOrigin(0.5);

                listContainer.add([skillBg, skillText]);
            });

            // 호버 효과
            cardBg.on('pointerover', () => {
                cardBg.setFillStyle(0xe8f5e9);
            });

            cardBg.on('pointerout', () => {
                cardBg.setFillStyle(0xf8f9fa);
            });

            cardBg.on('pointerdown', () => {
                this.selectProject(project);
            });

            listContainer.add([cardBg, title, difficulty, difficultyText, client]);
        });

        // 스크롤 가능하게 만들기 (간단한 구현)
        const maxScroll = Math.max(0, (itemHeight + padding) * this.gameState.projects.length - (windowHeight - 100));
        let currentScroll = 0;

        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {
            if (this.scene.isActive('ProjectsScene')) {
                currentScroll = Phaser.Math.Clamp(currentScroll + deltaY * 0.5, 0, maxScroll);
                listContainer.setY(-currentScroll);
            }
        });
    }

    selectProject(project) {
        console.log('Selected project:', project);

        // 선택된 프로젝트를 전역에 저장 (다음 씬에서 사용)
        this.registry.set('selectedProject', project);

        // 프로젝트 씬을 닫고 인재 선택 씬 열기
        this.scene.stop();
        this.scene.launch('TalentsScene');
    }
}
