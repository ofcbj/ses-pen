class FinanceScene extends Phaser.Scene {
    constructor() {
        super({ key: 'FinanceScene' });
        this.currentTab = 'income';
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
        const windowHeight = 650;
        const windowX = width / 2;
        const windowY = height / 2;

        const window = this.add.rectangle(windowX, windowY, windowWidth, windowHeight, 0xffffff);
        window.setStrokeStyle(2, 0x2c3e50);

        // 헤더
        const header = this.add.rectangle(windowX, windowY - windowHeight / 2 + 30, windowWidth, 60, 0x2c3e50);

        this.add.text(windowX - windowWidth / 2 + 20, windowY - windowHeight / 2 + 15, '💰 財務管理', {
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

        // 월별 요약
        const summaryY = windowY - windowHeight / 2 + 90;
        this.createMonthlySummary(windowX, summaryY, windowWidth);

        // 탭 버튼
        const tabY = windowY - windowHeight / 2 + 180;
        this.createTabs(windowX, tabY, windowWidth);

        // 탭 컨텐츠
        this.incomeContainer = this.add.container(0, 0);
        this.expenseContainer = this.add.container(0, 0);

        this.createIncomeTab(windowX, windowY, windowWidth, windowHeight);
        this.createExpenseTab(windowX, windowY, windowWidth, windowHeight);

        // 초기 탭 설정
        this.switchTab('income');
    }

    createMonthlySummary(x, y, width) {
        const summaryBg = this.add.rectangle(x, y, width - 40, 70, 0xf8f9fa);
        summaryBg.setStrokeStyle(1, 0xe0e0e0);

        const totalIncome = this.gameState.getTotalIncome();
        const totalExpense = this.gameState.getTotalExpense();
        const netProfit = this.gameState.getNetProfit();

        // 수입
        this.add.text(x - width / 2 + 80, y - 20, '総収入', {
            fontFamily: 'Arial',
            fontSize: '14px',
            color: '#6b7280'
        });
        this.incomeText = this.add.text(x - width / 2 + 80, y + 5, `¥${totalIncome.toLocaleString()}`, {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#4CAF50',
            fontStyle: 'bold'
        });

        // 지출
        this.add.text(x - 50, y - 20, '総支出', {
            fontFamily: 'Arial',
            fontSize: '14px',
            color: '#6b7280'
        });
        this.expenseText = this.add.text(x - 50, y + 5, `¥${totalExpense.toLocaleString()}`, {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#F44336',
            fontStyle: 'bold'
        });

        // 순이익
        this.add.text(x + width / 2 - 220, y - 20, '純利益', {
            fontFamily: 'Arial',
            fontSize: '14px',
            color: '#6b7280'
        });
        const profitColor = netProfit >= 0 ? '#2196F3' : '#F44336';
        this.netProfitText = this.add.text(x + width / 2 - 220, y + 5, `¥${netProfit.toLocaleString()}`, {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: profitColor,
            fontStyle: 'bold'
        });
    }

    createTabs(x, y, width) {
        const tabWidth = 150;
        const tabHeight = 40;

        // 수입 탭
        this.incomeTabBg = this.add.rectangle(x - 80, y, tabWidth, tabHeight, 0x2196F3);
        this.incomeTabBg.setInteractive({ useHandCursor: true });
        this.incomeTabText = this.add.text(x - 80, y, '📈 収入', {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: '#ffffff',
            fontStyle: 'bold'
        });
        this.incomeTabText.setOrigin(0.5);

        this.incomeTabBg.on('pointerdown', () => {
            this.switchTab('income');
        });

        // 지출 탭
        this.expenseTabBg = this.add.rectangle(x + 80, y, tabWidth, tabHeight, 0xe0e0e0);
        this.expenseTabBg.setInteractive({ useHandCursor: true });
        this.expenseTabText = this.add.text(x + 80, y, '📉 支出', {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: '#6b7280',
            fontStyle: 'bold'
        });
        this.expenseTabText.setOrigin(0.5);

        this.expenseTabBg.on('pointerdown', () => {
            this.switchTab('expense');
        });
    }

    createIncomeTab(x, y, width, height) {
        const startY = y - height / 2 + 230;

        this.add.text(x - width / 2 + 40, startY, '📈 進行中の案件', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#2c3e50',
            fontStyle: 'bold'
        }).setDepth(1);

        const activeContracts = this.gameState.activeContracts.filter(c => c.status === 'active');

        if (activeContracts.length === 0) {
            const noDataText = this.add.text(x, startY + 100, '進行中の案件がありません', {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: '#6b7280'
            });
            noDataText.setOrigin(0.5);
            this.incomeContainer.add(noDataText);
        } else {
            activeContracts.forEach((contract, index) => {
                const project = this.gameState.projects.find(p => p.id === contract.projectId);
                const talent = this.gameState.employees.find(t => t.id === contract.talentId);

                if (project && talent) {
                    const itemY = startY + 40 + index * 120;
                    this.createIncomeItem(x, itemY, width, project, talent, contract);
                }
            });
        }

        this.incomeContainer.setVisible(false);
    }

    createIncomeItem(x, itemY, width, project, talent, contract) {
        const itemBg = this.add.rectangle(x, itemY, width - 60, 100, 0xf8f9fa);
        itemBg.setStrokeStyle(2, 0xe0e0e0);

        // 프로젝트 제목과 금액
        const title = this.add.text(x - width / 2 + 60, itemY - 30, project.title, {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: '#2c3e50',
            fontStyle: 'bold'
        });

        const amount = this.add.text(x + width / 2 - 200, itemY - 30, `¥${project.monthlyRate.toLocaleString()}/月`, {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#4CAF50',
            fontStyle: 'bold'
        });

        // 상세 정보
        const details = [
            `🏢 ${project.client}`,
            `👤 ${talent.name}`,
            `⏱️ 残り${contract.remainingMonths}ヶ月`,
            '✅ 進行中'
        ];

        details.forEach((detail, i) => {
            this.add.text(x - width / 2 + 60 + i * 180, itemY + 10, detail, {
                fontFamily: 'Arial',
                fontSize: '13px',
                color: '#6b7280'
            });
        });

        this.incomeContainer.add([itemBg, title, amount]);
    }

    createExpenseTab(x, y, width, height) {
        const startY = y - height / 2 + 230;

        this.add.text(x - width / 2 + 40, startY, '📉 月次支出', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#2c3e50',
            fontStyle: 'bold'
        }).setDepth(1);

        const expenses = [
            { name: 'オフィス賃貸料', amount: this.gameState.monthlyExpenses.officeRent, icon: '🏢' },
            { name: '光熱費', amount: this.gameState.monthlyExpenses.utilities, icon: '⚡' },
            { name: '設備・機材費', amount: this.gameState.monthlyExpenses.equipment, icon: '💻' },
            { name: 'マーケティング費', amount: this.gameState.monthlyExpenses.marketing, icon: '📢' },
            { name: 'その他経費', amount: this.gameState.monthlyExpenses.other, icon: '📋' }
        ];

        // 인건비 추가
        const deployedTalents = this.gameState.employees.filter(t => t.status === 'deployed');
        const totalSalary = deployedTalents.reduce((sum, t) => sum + t.monthlyRate, 0);

        if (totalSalary > 0) {
            expenses.push({ name: '人件費', amount: totalSalary, icon: '👥' });
        }

        expenses.forEach((expense, index) => {
            const itemY = startY + 40 + index * 70;
            this.createExpenseItem(x, itemY, width, expense);
        });

        this.expenseContainer.setVisible(false);
    }

    createExpenseItem(x, itemY, width, expense) {
        const itemBg = this.add.rectangle(x, itemY, width - 60, 60, 0xfff3e0);
        itemBg.setStrokeStyle(2, 0xffe0b2);

        const name = this.add.text(x - width / 2 + 60, itemY, `${expense.icon} ${expense.name}`, {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: '#2c3e50',
            fontStyle: 'bold'
        });
        name.setOrigin(0, 0.5);

        const amount = this.add.text(x + width / 2 - 200, itemY, `¥${expense.amount.toLocaleString()}/月`, {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#F44336',
            fontStyle: 'bold'
        });

        this.expenseContainer.add([itemBg, name, amount]);
    }

    switchTab(tabName) {
        this.currentTab = tabName;

        if (tabName === 'income') {
            this.incomeTabBg.setFillStyle(0x2196F3);
            this.incomeTabText.setColor('#ffffff');
            this.expenseTabBg.setFillStyle(0xe0e0e0);
            this.expenseTabText.setColor('#6b7280');
            this.incomeContainer.setVisible(true);
            this.expenseContainer.setVisible(false);
        } else {
            this.expenseTabBg.setFillStyle(0x2196F3);
            this.expenseTabText.setColor('#ffffff');
            this.incomeTabBg.setFillStyle(0xe0e0e0);
            this.incomeTabText.setColor('#6b7280');
            this.expenseContainer.setVisible(true);
            this.incomeContainer.setVisible(false);
        }
    }
}
