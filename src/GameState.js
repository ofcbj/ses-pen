// 게임 상태 관리 클래스
class GameState {
    constructor() {
        this.money = 10000000;
        this.reputation = 75;
        this.employees = [];
        this.projects = [];
        this.activeContracts = [];
        this.monthlyExpenses = {
            officeRent: 500000,
            utilities: 100000,
            equipment: 200000,
            marketing: 150000,
            other: 100000
        };

        this.initializeData();
    }

    initializeData() {
        this.projects = this.getSampleProjects();
        this.employees = this.getSampleTalents();
    }

    getSampleProjects() {
        return [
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
    }

    getSampleTalents() {
        return [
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
    }

    // 수입 계산
    getTotalIncome() {
        return this.activeContracts
            .filter(contract => contract.status === 'active')
            .reduce((sum, contract) => {
                const project = this.projects.find(p => p.id === contract.projectId);
                return sum + (project ? project.monthlyRate : 0);
            }, 0);
    }

    // 지출 계산
    getTotalExpense() {
        const fixedExpense = Object.values(this.monthlyExpenses).reduce((sum, expense) => sum + expense, 0);
        const salaryExpense = this.employees
            .filter(talent => talent.status === 'deployed')
            .reduce((sum, talent) => sum + talent.monthlyRate, 0);
        return fixedExpense + salaryExpense;
    }

    // 순이익 계산
    getNetProfit() {
        return this.getTotalIncome() - this.getTotalExpense();
    }

    // 프로젝트 계약 생성
    createContract(projectId, talentId) {
        const project = this.projects.find(p => p.id === projectId);
        const talent = this.employees.find(t => t.id === talentId);

        if (!project || !talent || talent.status !== 'available') {
            return false;
        }

        const contract = {
            id: Date.now(),
            projectId: projectId,
            talentId: talentId,
            status: 'active',
            startDate: new Date(),
            remainingMonths: project.duration
        };

        this.activeContracts.push(contract);
        talent.status = 'deployed';
        return true;
    }

    // 계약 종료
    endContract(contractId) {
        const contract = this.activeContracts.find(c => c.id === contractId);
        if (!contract) return false;

        const talent = this.employees.find(t => t.id === contract.talentId);
        if (talent) {
            talent.status = 'available';
        }

        this.activeContracts = this.activeContracts.filter(c => c.id !== contractId);
        return true;
    }
}
