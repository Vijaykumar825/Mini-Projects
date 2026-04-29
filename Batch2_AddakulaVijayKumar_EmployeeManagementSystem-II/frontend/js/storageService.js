const storageService = (function () {
    function _headers() {
        const headers = { "Content-Type": "application/json" };
        if (typeof window !== 'undefined' && window.authService) {
            const token = window.authService.getToken();
            if (token) headers["Authorization"] = `Bearer ${token}`;
        }
        return headers;
    }

    return {
        getEmployees: async function (queryParams = {}) {
            const q = new URLSearchParams(queryParams).toString();
            const url = `${CONFIG.API_BASE_URL}/employees${q ? '?' + q : ''}`;
            
            const response = await fetch(url, { headers: _headers() });
            if (!response.ok) throw new Error('Failed to fetch employees');
            return await response.json();
        },
        
        getEmployeeById: async function(id) {
            const response = await fetch(`${CONFIG.API_BASE_URL}/employees/${id}`, { headers: _headers() });
            if (!response.ok) throw new Error('Failed to fetch employee');
            return await response.json();
        },

        addEmployee: async function (employee) {
            const response = await fetch(`${CONFIG.API_BASE_URL}/employees`, {
                method: 'POST',
                headers: _headers(),
                body: JSON.stringify(employee)
            });
            if (response.status === 409) {
                const data = await response.json();
                throw { status: 409, message: data.message };
            }
            if (!response.ok) throw new Error('Failed to add employee');
            return await response.json();
        },

        updateEmployee: async function (employeeToUpdate) {
            const response = await fetch(`${CONFIG.API_BASE_URL}/employees/${employeeToUpdate.id}`, {
                method: 'PUT',
                headers: _headers(),
                body: JSON.stringify(employeeToUpdate)
            });
            if (response.status === 409) {
                const data = await response.json();
                throw { status: 409, message: data.message };
            }
            if (!response.ok) throw new Error('Failed to update employee');
            return await response.json();
        },

        deleteEmployee: async function (id) {
            const response = await fetch(`${CONFIG.API_BASE_URL}/employees/${id}`, {
                method: 'DELETE',
                headers: _headers()
            });
            if (!response.ok) throw new Error('Failed to delete employee');
            return await response.json();
        },

        getDashboardSummary: async function() {
            const response = await fetch(`${CONFIG.API_BASE_URL}/employees/dashboard`, { headers: _headers() });
            if (!response.ok) throw new Error('Failed to fetch dashboard summary');
            return await response.json();
        }
    };
})();

if (typeof window !== 'undefined') {
    window.storageService = storageService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { storageService };
}
