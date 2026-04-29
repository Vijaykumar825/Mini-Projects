const employeeService = (function (storageService) {
    return {
        // Now getting parameters directly matching the API
        getEmployees: async function (queryParams) {
            return await storageService.getEmployees(queryParams);
        },

        addEmployee: async function (employeeData) {
            return await storageService.addEmployee(employeeData);
        },

        updateEmployee: async function (employeeData) {
            return await storageService.updateEmployee(employeeData);
        },

        deleteEmployee: async function (id) {
            return await storageService.deleteEmployee(id);
        },

        getEmployeeById: async function(id) {
            return await storageService.getEmployeeById(id);
        }
    };
})(
    typeof window !== 'undefined' ? window.storageService : require('./storageService').storageService
);

if (typeof window !== 'undefined') {
    window.employeeService = employeeService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { employeeService };
}
