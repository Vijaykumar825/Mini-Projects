const { storageService } = require('../js/storageService');
const { dashboardService } = require('../js/dashboardService');

const mockData = [
    { id: 1, department: "Engineering", status: "Active" },
    { id: 2, department: "Engineering", status: "Active" },
    { id: 3, department: "Marketing", status: "Inactive" },
    { id: 4, department: "Finance", status: "Active" }
];

describe('dashboardService Tests', () => {

    beforeEach(() => {
        storageService.resetData(mockData);
    });

    test('should compute KPI data correctly', () => {
        const kpi = dashboardService.getKpiData();

        expect(kpi.totalEmployees).toBe(4);
        expect(kpi.activeEmployees).toBe(3);
        expect(kpi.inactiveEmployees).toBe(1);
        expect(kpi.totalDepartments).toBe(3);
    });

    test('should compute department breakdown correctly', () => {
        const breakdown = dashboardService.getDepartmentBreakdown();

        expect(breakdown.length).toBe(3);
        
        const engineeringInfo = breakdown.find(d => d.name === "Engineering");
        expect(engineeringInfo.count).toBe(2);
        expect(engineeringInfo.percentage).toBe(50);

        const marketingInfo = breakdown.find(d => d.name === "Marketing");
        expect(marketingInfo.count).toBe(1);
        expect(marketingInfo.percentage).toBe(25);
    });

    test('should get recent employees sorted by descending ID', () => {
        const recent = dashboardService.getRecentEmployees(2);

        expect(recent.length).toBe(2);
        expect(recent[0].id).toBe(4);
        expect(recent[1].id).toBe(3);
    });
    
    test('should handle empty dataset correctly', () => {
        storageService.resetData([]);
        
        const kpi = dashboardService.getKpiData();
        expect(kpi.totalEmployees).toBe(0);
        expect(kpi.totalDepartments).toBe(0);
        
        const breakdown = dashboardService.getDepartmentBreakdown();
        expect(breakdown.length).toBe(0);
        
        const recent = dashboardService.getRecentEmployees(5);
        expect(recent.length).toBe(0);
    });

});
