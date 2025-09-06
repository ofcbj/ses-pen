// 게임 데이터
const gameState = {
    money: 10000000,
    reputation: 75,
    employees: [],
    projects: [],
    activeContracts: [],
    monthlyExpenses: {
        officeRent: 500000,
        utilities: 100000,
        equipment: 200000,
        marketing: 150000,
        other: 100000
    }
};

// 샘플 프로젝트 데이터
const sampleProjects = [
    {
        id: 1,
        title: "ECサイトリニューアル",
        client: "株式会社ショッピング",
        difficulty: "easy",
        duration: 3,
        monthlyRate: 650000,
        requiredSkills: ["HTML", "CSS", "JavaScript", "React"],
        description: "既存ECサイトのフロントエンド改修"
    },
    {
        id: 2,
        title: "金融システム開発",
        client: "みずほ銀行",
        difficulty: "hard",
        duration: 12,
        monthlyRate: 950000,
        requiredSkills: ["Java", "Spring", "Oracle", "AWS"],
        description: "新規金融取引システムの開発"
    },
    {
        id: 3,
        title: "モバイルアプリ開発",
        client: "スタートアップA社",
        difficulty: "medium",
        duration: 6,
        monthlyRate: 750000,
        requiredSkills: ["React Native", "TypeScript", "Firebase"],
        description: "iOS/Android対応アプリの新規開発"
    },
    {
        id: 4,
        title: "データ分析基盤構築",
        client: "リテール大手B社",
        difficulty: "hard",
        duration: 9,
        monthlyRate: 850000,
        requiredSkills: ["Python", "SQL", "AWS", "Spark"],
        description: "ビッグデータ分析基盤の設計と実装"
    },
    {
        id: 5,
        title: "社内システム保守",
        client: "製造業C社",
        difficulty: "easy",
        duration: 6,
        monthlyRate: 550000,
        requiredSkills: ["PHP", "MySQL", "Linux"],
        description: "既存社内システムの保守運用"
    }
];

// 샘플 인재 데이터
const sampleTalents = [
    {
        id: 1,
        name: "田中 太郎",
        level: "シニア (7年)",
        status: "available",
        skills: ["Java", "Spring", "AWS", "Oracle"],
        monthlyRate: 800000
    },
    {
        id: 2,
        name: "佐藤 花子",
        level: "ミドル (4年)",
        status: "available",
        skills: ["React", "TypeScript", "Node.js", "Firebase"],
        monthlyRate: 650000
    },
    {
        id: 3,
        name: "山田 次郎",
        level: "ジュニア (2年)",
        status: "deployed",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        monthlyRate: 450000
    },
    {
        id: 4,
        name: "鈴木 美咲",
        level: "シニア (8年)",
        status: "available",
        skills: ["Python", "SQL", "AWS", "Spark", "TensorFlow"],
        monthlyRate: 850000
    },
    {
        id: 5,
        name: "高橋 健一",
        level: "ミドル (5年)",
        status: "available",
        skills: ["PHP", "MySQL", "Linux", "Docker"],
        monthlyRate: 600000
    },
    {
        id: 6,
        name: "伊藤 結衣",
        level: "ジュニア (1年)",
        status: "available",
        skills: ["JavaScript", "React", "CSS", "Git"],
        monthlyRate: 400000
    },
    {
        id: 7,
        name: "渡辺 拓也",
        level: "シニア (10年)",
        status: "deployed",
        skills: ["Java", "Spring", "Kubernetes", "AWS", "PostgreSQL"],
        monthlyRate: 900000
    },
    {
        id: 8,
        name: "小林 真由",
        level: "ミドル (3年)",
        status: "available",
        skills: ["React Native", "TypeScript", "iOS", "Android"],
        monthlyRate: 700000
    }
];

// 초기화
function init() {
    gameState.projects = sampleProjects;
    gameState.employees = sampleTalents;
    updateUI();
}

// UI 업데이트
function updateUI() {
    document.getElementById('money').textContent = `¥${gameState.money.toLocaleString()}`;
    document.getElementById('reputation').textContent = `評判: ${gameState.reputation}`;
    document.getElementById('employees').textContent = `社員: ${gameState.employees.length}名`;
}

// 프로젝트 목록 표시
function showProjects() {
    const popup = document.getElementById('projectsPopup');
    const projectList = document.getElementById('projectList');
    
    projectList.innerHTML = '';
    
    gameState.projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.className = 'project-item';
        projectElement.innerHTML = `
            <div class="project-header">
                <div class="project-title">${project.title}</div>
                <div class="project-difficulty difficulty-${project.difficulty}">
                    ${project.difficulty === 'easy' ? '初級' : project.difficulty === 'medium' ? '中級' : '上級'}
                </div>
            </div>
            <div style="color: #6b7280; margin-bottom: 10px;">${project.client}</div>
            <div class="project-details">
                <div class="detail-item">
                    <span>⏱️</span>
                    <span>${project.duration}ヶ月</span>
                </div>
                <div class="detail-item">
                    <span>💰</span>
                    <span>¥${project.monthlyRate.toLocaleString()}/月</span>
                </div>
                <div class="detail-item">
                    <span>💵</span>
                    <span>総額: ¥${(project.monthlyRate * project.duration).toLocaleString()}</span>
                </div>
            </div>
            <div class="project-skills">
                ${project.requiredSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        `;
        projectElement.onclick = () => selectProject(project);
        projectList.appendChild(projectElement);
    });
    
    popup.classList.add('active');
}

// 인재 목록 표시
function showTalents() {
    const popup = document.getElementById('talentsPopup');
    const talentList = document.getElementById('talentList');
    
    talentList.innerHTML = '';
    
    gameState.employees.forEach(talent => {
        const talentElement = document.createElement('div');
        talentElement.className = 'talent-card';
        talentElement.innerHTML = `
            <div class="talent-avatar">${talent.name.charAt(0)}</div>
            <div class="talent-name">${talent.name}</div>
            <div class="talent-level">${talent.level}</div>
            <div class="talent-status status-${talent.status}">
                ${talent.status === 'available' ? '待機中' : '派遣中'}
            </div>
            <div class="talent-skills">
                ${talent.skills.map(skill => `<span class="talent-skill">${skill}</span>`).join('')}
            </div>
        `;
        talentElement.onclick = () => selectTalent(talent);
        talentList.appendChild(talentElement);
    });
    
    popup.classList.add('active');
}

// 팝업 닫기
function closePopup(popupId) {
    document.getElementById(popupId).classList.remove('active');
}


// 재무 팝업 표시
function showFinance() {
    const popup = document.getElementById('financePopup');
    updateFinanceData();
    popup.classList.add('active');
}

// 탭 전환
function switchTab(tabName) {
    // 모든 탭 버튼과 패널 비활성화
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
    
    // 선택된 탭 활성화
    event.target.classList.add('active');
    document.getElementById(tabName + 'Tab').classList.add('active');
}

// 재무 데이터 업데이트
function updateFinanceData() {
    updateIncomeData();
    updateExpenseData();
    updateMonthlySummary();
}

// 수입 데이터 업데이트
function updateIncomeData() {
    const incomeList = document.getElementById('incomeList');
    incomeList.innerHTML = '';
    
    // 현재 진행 중인 프로젝트들 (파견된 인재가 있는 프로젝트)
    const activeProjects = gameState.activeContracts.filter(contract => 
        contract.status === 'active'
    );
    
    if (activeProjects.length === 0) {
        incomeList.innerHTML = '<div style="text-align: center; color: #6b7280; padding: 40px;">進行中の案件がありません</div>';
        return;
    }
    
    activeProjects.forEach(contract => {
        const project = gameState.projects.find(p => p.id === contract.projectId);
        const talent = gameState.employees.find(t => t.id === contract.talentId);
        
        if (project && talent) {
            const incomeElement = document.createElement('div');
            incomeElement.className = 'finance-card';
            incomeElement.innerHTML = `
                <div class="finance-header-info">
                    <div class="finance-item-title">${project.title}</div>
                    <div class="finance-amount">¥${project.monthlyRate.toLocaleString()}/月</div>
                </div>
                <div class="finance-details">
                    <div class="finance-detail-item">
                        <span>🏢</span>
                        <span>${project.client}</span>
                    </div>
                    <div class="finance-detail-item">
                        <span>👤</span>
                        <span>${talent.name}</span>
                    </div>
                    <div class="finance-detail-item">
                        <span>⏱️</span>
                        <span>残り${contract.remainingMonths}ヶ月</span>
                    </div>
                    <div class="finance-detail-item">
                        <span class="project-status status-active">進行中</span>
                    </div>
                </div>
            `;
            incomeList.appendChild(incomeElement);
        }
    });
}

// 지출 데이터 업데이트
function updateExpenseData() {
    const expenseList = document.getElementById('expenseList');
    expenseList.innerHTML = '';
    
    // 고정 지출들
    const fixedExpenses = [
        { name: 'オフィス賃貸料', amount: gameState.monthlyExpenses.officeRent, icon: '🏢' },
        { name: '光熱費', amount: gameState.monthlyExpenses.utilities, icon: '⚡' },
        { name: '設備・機材費', amount: gameState.monthlyExpenses.equipment, icon: '💻' },
        { name: 'マーケティング費', amount: gameState.monthlyExpenses.marketing, icon: '📢' },
        { name: 'その他経費', amount: gameState.monthlyExpenses.other, icon: '📋' }
    ];
    
    // 인재 급여
    const deployedTalents = gameState.employees.filter(talent => talent.status === 'deployed');
    const totalSalary = deployedTalents.reduce((sum, talent) => sum + talent.monthlyRate, 0);
    
    if (totalSalary > 0) {
        fixedExpenses.push({ name: '人件費', amount: totalSalary, icon: '👥' });
    }
    
    fixedExpenses.forEach(expense => {
        const expenseElement = document.createElement('div');
        expenseElement.className = 'finance-card expense';
        expenseElement.innerHTML = `
            <div class="finance-header-info">
                <div class="finance-item-title">${expense.icon} ${expense.name}</div>
                <div class="finance-amount expense">¥${expense.amount.toLocaleString()}/月</div>
            </div>
        `;
        expenseList.appendChild(expenseElement);
    });
}

// 월별 요약 업데이트
function updateMonthlySummary() {
    // 총 수입 계산
    const totalIncome = gameState.activeContracts
        .filter(contract => contract.status === 'active')
        .reduce((sum, contract) => {
            const project = gameState.projects.find(p => p.id === contract.projectId);
            return sum + (project ? project.monthlyRate : 0);
        }, 0);
    
    // 총 지출 계산
    const totalExpense = Object.values(gameState.monthlyExpenses).reduce((sum, expense) => sum + expense, 0) +
        gameState.employees
            .filter(talent => talent.status === 'deployed')
            .reduce((sum, talent) => sum + talent.monthlyRate, 0);
    
    // 순이익 계산
    const netProfit = totalIncome - totalExpense;
    
    // UI 업데이트
    document.getElementById('totalIncome').textContent = `¥${totalIncome.toLocaleString()}`;
    document.getElementById('totalExpense').textContent = `¥${totalExpense.toLocaleString()}`;
    document.getElementById('netProfit').textContent = `¥${netProfit.toLocaleString()}`;
    
    // 순이익 색상 조정
    const netProfitElement = document.getElementById('netProfit');
    netProfitElement.className = 'summary-value net';
    if (netProfit < 0) {
        netProfitElement.classList.add('expense');
        netProfitElement.classList.remove('net');
    }
}

// 프로젝트 선택 시 계약 생성
function selectProject(project) {
    console.log('Selected project:', project);
    // 여기에 프로젝트 선택 로직 추가
    // 임시로 계약 생성 (실제로는 인재 선택 후 생성)
    const contract = {
        id: Date.now(),
        projectId: project.id,
        talentId: null,
        status: 'pending',
        startDate: new Date(),
        remainingMonths: project.duration
    };
    gameState.activeContracts.push(contract);
    updateUI();
}

// 인재 선택 시 계약에 할당
function selectTalent(talent) {
    console.log('Selected talent:', talent);
    // 여기에 인재 선택 로직 추가
    // 대기 중인 계약이 있으면 할당
    const pendingContract = gameState.activeContracts.find(contract => 
        contract.status === 'pending' && contract.talentId === null
    );
    
    if (pendingContract && talent.status === 'available') {
        pendingContract.talentId = talent.id;
        pendingContract.status = 'active';
        talent.status = 'deployed';
        updateUI();
    }
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // ESC 키로 팝업 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.popup-overlay.active, .finance-popup.active').forEach(popup => {
                popup.classList.remove('active');
            });
        }
    });

    // 팝업 외부 클릭시 닫기
    document.querySelectorAll('.popup-overlay, .finance-popup').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
}

// DOM이 로드된 후 초기화
document.addEventListener('DOMContentLoaded', () => {
    init();
    setupEventListeners();
});
