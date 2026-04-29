$(document).ready(function () {

    // State Variables
    const _state = {
        search: "",
        department: "All Departments",
        status: "All",
        sortBy: "Name",
        sortDir: "ASC",
        page: 1,
        pageSize: CONFIG.PAGE_SIZE
    };

    let employeeToDelete = null;
    let searchTimeout = null;

    // Initialization 
    async function init() {
        if (!authService.isAuthenticated()) {
            uiService.switchView('view-login');
        } else {
            const role = authService.isAdmin() ? 'Admin' : 'User';
            uiService.updateAdminName(authService.getCurrentUser());
            uiService.applyRoleUI(authService.isAdmin(), role);
            uiService.switchView('view-dashboard');
            await refreshDashboard();
            await refreshEmployeeTable();
        }
    }

    // Navigation Handlers 
    $('.nav-link').on('click', async function (e) {
        e.preventDefault();
        const target = $(this).data('target');
        if (target) {
            uiService.switchView(target);
            if (target === 'view-dashboard') {
                await refreshDashboard();
            } else if (target === 'view-employees') {
                await refreshEmployeeTable();
            }
        }
    });

    $('#btnLogout').on('click', function (e) {
        e.preventDefault();
        authService.logout();
        uiService.switchView('view-login');
        uiService.showToast("Logged out successfully");
    });

    $('.link-signup').on('click', function(e) {
        e.preventDefault();
        uiService.switchView('view-signup');
    });

    $('.link-login').on('click', function(e) {
        e.preventDefault();
        uiService.switchView('view-login');
    });

    // Auth Handlers
    $('#loginForm').submit(async function (e) {
        e.preventDefault();
        uiService.clearInlineErrors('loginForm');
        
        const formData = {
            username: $('#loginForm [name="username"]').val(),
            password: $('#loginForm [name="password"]').val()
        };

        const result = await authService.login(formData);
        if (result.success) {
            uiService.clearForm('loginForm');
            uiService.showToast("Logged in successfully");
            
            const role = authService.isAdmin() ? 'Admin' : 'User';
            uiService.updateAdminName(authService.getCurrentUser());
            uiService.applyRoleUI(authService.isAdmin(), role);
            
            uiService.switchView('view-dashboard');
            await refreshDashboard();
            await refreshEmployeeTable();
        } else {
            if (result.errors && result.errors.global) {
                uiService.showToast(result.errors.global, 'danger');
            } else {
                uiService.showInlineErrors('loginForm', result.errors);
            }
        }
    });

    $('#signupForm').submit(async function (e) {
        e.preventDefault();
        uiService.clearInlineErrors('signupForm');
        
        const formData = {
            username: $('#signupForm [name="username"]').val(),
            password: $('#signupForm [name="password"]').val(),
            confirmPassword: $('#signupForm [name="confirmPassword"]').val(),
            role: $('#signupForm [name="role"]').val()
        };

        // Add client-side validation logic
        const errs = validationService.validateSignupForm(formData); 
        // We removed existingAdmins parameter from it since it's verified on server.
        if (errs) {
            uiService.showInlineErrors('signupForm', errs);
            return;
        }

        const result = await authService.signup(formData);
        if (result.success) {
            uiService.clearForm('signupForm');
            uiService.showToast("Account created! Please log in.");
            uiService.switchView('view-login');
        } else {
            uiService.showInlineErrors('signupForm', result.errors || { global: "Signup failed" });
        }
    });

    // Dashboard & Data Refresh  
    async function refreshDashboard() {
        try {
            const summary = await dashboardService.getSummary();
            uiService.renderDashboardCards({
                totalEmployees: summary.totalEmployees,
                activeEmployees: summary.activeEmployees,
                inactiveEmployees: summary.inactiveEmployees,
                totalDepartments: summary.totalDepartments
            });
            uiService.renderDepartmentBreakdown(summary.departmentBreakdown);
            uiService.renderRecentEmployees(summary.recentEmployees, authService.isAdmin());
        } catch (err) {
            uiService.showToast("Failed to load dashboard data", 'danger');
        }
    }

    async function refreshEmployeeTable() {
        try {
            const queryParams = {
                page: _state.page,
                pageSize: _state.pageSize,
                sortBy: _state.sortBy,
                sortDir: _state.sortDir
            };

            if (_state.search) queryParams.search = _state.search;
            if (_state.department && _state.department !== "All Departments") queryParams.department = _state.department;
            if (_state.status && _state.status !== "All") queryParams.status = _state.status;

            const pagedResult = await employeeService.getEmployees(queryParams);
            uiService.renderEmployeeTable(pagedResult, authService.isAdmin());
        } catch (err) {
            uiService.showToast("Failed to load employees", 'danger');
        }
    }

    // Employee List Handlers  
    $('#searchInput').on('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(async () => {
            _state.search = $(this).val();
            _state.page = 1; // Reset to page 1 on search
            await refreshEmployeeTable();
        }, 350);
    });

    $('#filterDepartment').on('change', async function() {
        _state.department = $(this).val();
        _state.page = 1;
        await refreshEmployeeTable();
    });

    $('input[name="filterStatus"]').on('change', async function() {
        _state.status = $('input[name="filterStatus"]:checked').val();
        _state.page = 1;
        await refreshEmployeeTable();
    });

    $('#sortName, #sortSalary, #sortJoinDate').on('click', async function(e) {
        e.preventDefault();
        const newSortBy = $(this).data('sort').replace(' ', ''); // Join Date -> JoinDate
        
        if (_state.sortBy === newSortBy) {
            _state.sortDir = _state.sortDir === 'ASC' ? 'DESC' : 'ASC';
        } else {
            _state.sortBy = newSortBy;
            _state.sortDir = 'ASC';
        }
        
        $('.sort-icon').remove();
        const icon = _state.sortDir === 'ASC' ? 'bi-caret-up-fill' : 'bi-caret-down-fill';
        $(this).append(` <i class="bi ${icon} sort-icon"></i>`);

        _state.page = 1;
        await refreshEmployeeTable();
    });

    // Pagination Click Handler
    $(document).on('click', '.page-link', async function(e) {
        e.preventDefault();
        const page = $(this).data('page');
        if (page && page !== _state.page) {
            _state.page = page;
            await refreshEmployeeTable();
        }
    });

    // Employee CRUD Modal Triggers  
    $('[data-target="addEmployee"]').on('click', function (e) {
        e.preventDefault();
        uiService.clearForm('employeeForm');
        $('#employeeModalTitle').text('Add Employee');
        $('#btnSaveEmployee').text('Save Employee');
        uiService.showModal('employeeModal');
    });

    $(document).on('click', '.btn-edit', async function() {
        const id = $(this).data('id');
        try {
            const emp = await employeeService.getEmployeeById(id);
            if (emp) {
                uiService.populateForm('employeeForm', emp);
                $('#employeeModalTitle').text('Edit Employee');
                $('#btnSaveEmployee').text('Update Employee');
                uiService.showModal('employeeModal');
            }
        } catch (err) {
            uiService.showToast("Failed to fetch employee", 'danger');
        }
    });

    $(document).on('click', '.btn-view', async function() {
        const id = $(this).data('id');
        try {
            const emp = await employeeService.getEmployeeById(id);
            if (emp) {
                uiService.populateViewModal(emp);
                uiService.showModal('viewEmployeeModal');
            }
        } catch (err) {
            uiService.showToast("Failed to fetch employee", 'danger');
        }
    });

    $(document).on('click', '.btn-delete', async function() {
        employeeToDelete = $(this).data('id');
        try {
            const emp = await employeeService.getEmployeeById(employeeToDelete);
            $('#deleteEmployeeName').text(`${emp.firstName} ${emp.lastName}`);
            uiService.showModal('deleteEmployeeModal');
        } catch (err) {
            uiService.showToast("Failed to fetch employee details for delete", 'danger');
        }
    });

    //   Form Submissions  
    $('#employeeForm').submit(async function (e) {
        e.preventDefault();
        uiService.clearInlineErrors('employeeForm');

        const formData = {
            id: $('#employeeForm [name="id"]').val() ? parseInt($('#employeeForm [name="id"]').val()) : null,
            firstName: $('#employeeForm [name="firstName"]').val(),
            lastName: $('#employeeForm [name="lastName"]').val(),
            email: $('#employeeForm [name="email"]').val(),
            phone: $('#employeeForm [name="phone"]').val(),
            department: $('#employeeForm [name="department"]').val(),
            designation: $('#employeeForm [name="designation"]').val(),
            salary: $('#employeeForm [name="salary"]').val() ? parseFloat($('#employeeForm [name="salary"]').val()) : 0,
            joinDate: $('#employeeForm [name="joinDate"]').val(),
            status: $('#employeeForm [name="status"]').val()
        };

        const validationErrors = validationService.validateEmployeeForm(formData); 
        // Notice we omit employees list here since frontend no longer requires it for validation (delegated to backend).
        if (validationErrors) {
            uiService.showInlineErrors('employeeForm', validationErrors);
            return;
        }

        try {
            if (formData.id) {
                await employeeService.updateEmployee(formData);
            } else {
                await employeeService.addEmployee(formData);
            }

            uiService.hideModal('employeeModal');
            await refreshEmployeeTable();
            await refreshDashboard();
            uiService.showToast(formData.id ? "Employee updated successfully!" : "Employee added successfully!");
        } catch (err) {
            const serverErrors = validationService.mapServerErrors(err);
            uiService.showInlineErrors('employeeForm', serverErrors);
            if (serverErrors.global) {
                uiService.showToast(serverErrors.global, 'danger');
            }
        }
    });

    // Confirm Delete
    $('#btnConfirmDelete').on('click', async function() {
        if (employeeToDelete) {
            try {
                await employeeService.deleteEmployee(employeeToDelete);
                uiService.hideModal('deleteEmployeeModal');
                
                // If this is the last item on the page, and page is > 1, go to previous page
                // We don't have total memory here, let's just refresh. The server handles page boundaries gracefully or 
                // we can just re-fetch and if data is empty drop a page.
                const pagedResult = await employeeService.getEmployees({
                    page: _state.page, pageSize: _state.pageSize, 
                    search: _state.search, department: _state.department, status: _state.status
                });
                
                if (pagedResult.data.length === 0 && _state.page > 1) {
                    _state.page -= 1;
                }
                
                await refreshEmployeeTable();
                await refreshDashboard();
                uiService.showToast("Employee deleted successfully!");
                employeeToDelete = null;
            } catch (err) {
                uiService.showToast("Failed to delete employee", 'danger');
            }
        }
    });

    // Run Initialization
    init();
});
