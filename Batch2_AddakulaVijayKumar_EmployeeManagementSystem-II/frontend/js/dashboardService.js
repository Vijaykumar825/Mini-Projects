const dashboardService = (function (storageService) {
    return {
        getSummary: async function () {
            // Returns the single dashboard payload from the backend
            return await storageService.getDashboardSummary();
        }
    };
})(
    typeof storageService !== 'undefined' ? storageService : (typeof require !== 'undefined' ? require('./storageService').storageService : null)
);

if (typeof window !== 'undefined') {
    window.dashboardService = dashboardService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dashboardService };
}
