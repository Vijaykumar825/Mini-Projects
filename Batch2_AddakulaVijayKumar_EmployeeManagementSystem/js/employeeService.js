const employeeService = (function (storageService, validationService) {

    return {
        getAllEmployees: function () {
            return storageService.getEmployees();
        },

        getEmployeeById: function (id) {
            return storageService.getEmployees().find(emp => emp.id === id) || null;
        },

        addEmployee: function (employeeData) {
            const allEmployees = storageService.getEmployees();
            const errors = validationService.validateEmployeeForm(employeeData, allEmployees);
            if (errors) {
                return { success: false, errors };
            }

            const newEmployee = {
                ...employeeData,
                id: storageService.getNextId(),
                salary: Number(employeeData.salary)
            };

            storageService.addEmployee(newEmployee);
            return { success: true, employee: newEmployee };
        },

        updateEmployee: function (employeeData) {
            const allEmployees = storageService.getEmployees();
            const errors = validationService.validateEmployeeForm(employeeData, allEmployees);
            if (errors) {
                return { success: false, errors };
            }

            const updatedEmployee = {
                ...employeeData,
                salary: Number(employeeData.salary)
            };
            storageService.updateEmployee(updatedEmployee);
            return { success: true, employee: updatedEmployee };
        },

        deleteEmployee: function (id) {
            storageService.deleteEmployee(id);
            return { success: true };
        },

        searchEmployees: function (query, employeesList = null) {
            const listToSearch = employeesList || storageService.getEmployees();
            if (!query) return listToSearch;
            
            const lowerQuery = query.toLowerCase();
            return listToSearch.filter(emp => {
                const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
                return fullName.includes(lowerQuery) || 
                       emp.email.toLowerCase().includes(lowerQuery);
            });
        },

        filterEmployees: function (department, status, employeesList = null) {
            let listToFilter = employeesList || storageService.getEmployees();
            
            if (department && department !== "All Departments" && department !== "All") {
                listToFilter = listToFilter.filter(emp => emp.department === department);
            }
            if (status && status !== "All") {
                listToFilter = listToFilter.filter(emp => emp.status === status);
            }
            return listToFilter;
        },

        sortEmployees: function (sortBy, direction, employeesList = null) {
            const listToSort = [...(employeesList || storageService.getEmployees())];
            
            return listToSort.sort((a, b) => {
                let valA, valB;
                
                switch (sortBy) {
                    case "Name":
                        valA = `${a.firstName} ${a.lastName}`.toLowerCase();
                        valB = `${b.firstName} ${b.lastName}`.toLowerCase();
                        break;
                    case "Salary":
                        valA = Number(a.salary);
                        valB = Number(b.salary);
                        break;
                    case "Join Date":
                        valA = new Date(a.joinDate).getTime();
                        valB = new Date(b.joinDate).getTime();
                        break;
                    default:
                        return 0;
                }

                if (valA < valB) return direction === "ASC" ? -1 : 1;
                if (valA > valB) return direction === "ASC" ? 1 : -1;
                return 0;
            });
        }
    };

})(
    typeof storageService !== 'undefined' ? storageService : (typeof require !== 'undefined' ? require('./storageService').storageService : {}),
    typeof validationService !== 'undefined' ? validationService : (typeof require !== 'undefined' ? require('./validationService').validationService : {})
);

if (typeof window !== 'undefined') {
    window.employeeService = employeeService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { employeeService };
}
