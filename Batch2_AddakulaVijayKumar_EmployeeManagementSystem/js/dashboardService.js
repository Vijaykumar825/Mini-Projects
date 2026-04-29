const dashboardService = (function (storageService) {

    return {
        getKpiData: function () {
            const employees = storageService.getEmployees();
            
            const totalEmployees = employees.length;
            const activeEmployees = employees.filter(emp => emp.status === "Active").length;
            const inactiveEmployees = employees.filter(emp => emp.status === "Inactive").length;
            
            // Calculate unique departments
            const departments = new Set(employees.map(emp => emp.department));
            const totalDepartments = departments.size;

            return {
                totalEmployees,
                activeEmployees,
                inactiveEmployees,
                totalDepartments
            };
        },

        getDepartmentBreakdown: function () {
            const employees = storageService.getEmployees();
            const breakdown = {};
            const total = employees.length || 1; // avoid division by zero
            
            employees.forEach(emp => {
                if (!breakdown[emp.department]) {
                    breakdown[emp.department] = 0;
                }
                breakdown[emp.department]++;
            });

            const breakdownArray = Object.keys(breakdown).map(dept => {
                return {
                    name: dept,
                    count: breakdown[dept],
                    percentage: Math.round((breakdown[dept] / total) * 100)
                };
            });

            // Sort by count descending
            breakdownArray.sort((a, b) => b.count - a.count);

            return breakdownArray;
        },

        getRecentEmployees: function (count = 5) {
            const employees = [...storageService.getEmployees()];
            // Sort by ID descending assuming ID is auto-incremented
            employees.sort((a, b) => b.id - a.id);
            return employees.slice(0, count);
        }
    };

})(
    typeof storageService !== 'undefined' ? storageService : (typeof require !== 'undefined' ? require('./storageService').storageService : {})
);

if (typeof window !== 'undefined') {
    window.dashboardService = dashboardService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dashboardService };
}
