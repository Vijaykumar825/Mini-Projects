const storageService = (function () {
    // In-memory array initialized from data.js or localStorage
    let items = [];
    let admins = [];
    let currentSession = null;

    if (typeof window !== 'undefined') {
        const storedEmployees = localStorage.getItem('ems_employees');
        if (storedEmployees) {
            items = JSON.parse(storedEmployees);
        } else if (window.initialEmployeeData) {
            items = JSON.parse(JSON.stringify(window.initialEmployeeData));
            localStorage.setItem('ems_employees', JSON.stringify(items));
        }

        const storedAdmins = localStorage.getItem('ems_admins');
        if (storedAdmins) {
            admins = JSON.parse(storedAdmins);
        }

        const storedSession = localStorage.getItem('ems_session');
        if (storedSession) {
            currentSession = storedSession;
        }
    }

    const _persistEmployees = () => {
        if (typeof window !== 'undefined') localStorage.setItem('ems_employees', JSON.stringify(items));
    };

    const _persistAdmins = () => {
        if (typeof window !== 'undefined') localStorage.setItem('ems_admins', JSON.stringify(admins));
    };

    const _persistSession = () => {
        if (typeof window !== 'undefined') {
            if (currentSession) {
                localStorage.setItem('ems_session', currentSession);
            } else {
                localStorage.removeItem('ems_session');
            }
        }
    };

    return {
        // Employee Storage Methods
        getEmployees: function () {
            return items;
        },
        saveEmployees: function (employees) {
            items = employees;
            _persistEmployees();
        },
        addEmployee: function (employee) {
            items.push(employee);
            _persistEmployees();
        },
        updateEmployee: function (employeeToUpdate) {
            const index = items.findIndex(emp => emp.id === employeeToUpdate.id);
            if (index !== -1) {
                items[index] = employeeToUpdate;
                _persistEmployees();
            }
        },
        deleteEmployee: function (id) {
            items = items.filter(emp => emp.id !== id);
            _persistEmployees();
        },
        getNextId: function () {
            if (items.length === 0) return 1;
            return Math.max(...items.map(emp => emp.id)) + 1;
        },

        // Admin Auth Methods
        getAdmins: function () {
            return admins;
        },
        saveAdmin: function (admin) {
            admins.push(admin);
            _persistAdmins();
        },
        setSession: function(username) {
            currentSession = username;
            _persistSession();
        },
        clearSession: function() {
            currentSession = null;
            _persistSession();
        },
        getSession: function() {
            return currentSession;
        },

        // Helper to reset data for tests
        resetData: function(newData) {
            items = newData ? JSON.parse(JSON.stringify(newData)) : [];
            _persistEmployees();
        },
        resetAdmins: function(newAdmins) {
            admins = newAdmins ? JSON.parse(JSON.stringify(newAdmins)) : [];
            _persistAdmins();
        }
    };
})();

if (typeof window !== 'undefined') {
    window.storageService = storageService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { storageService };
}
