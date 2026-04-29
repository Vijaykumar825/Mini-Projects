$(document).ready(function () {

    // State Variables
    let currentSearchQuery = "";
    let currentDepartmentFilter = "All Departments";
    let currentStatusFilter = "All";
    let currentSortBy = "Name";
    let currentSortDirection = "ASC";
    let employeeToDelete = null;

    // Initialization 
    function init() {
        if (!authService.isAuthenticated()) {
            uiService.switchView('view-login');
        } else {
            uiService.updateAdminName(authService.getCurrentUser());
            uiService.switchView('view-dashboard');
            refreshDashboard();
            refreshEmployeeTable();
        }
    }

    // Navigation Handlers 
    $('.nav-link').on('click', function (e) {
        e.preventDefault();
        const target = $(this).data('target');
        if (target) {
            uiService.switchView(target);
            if (target === 'view-dashboard') {
                refreshDashboard();
            } else if (target === 'view-employees') {
                refreshEmployeeTable();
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

    //  Auth Handlers
    $('#loginForm').submit(function (e) {
        e.preventDefault();
        uiService.clearInlineErrors('loginForm');
        
        const formData = {
            username: $('#loginForm [name="username"]').val(),
            password: $('#loginForm [name="password"]').val()
        };

        const result = authService.login(formData);
        if (result.success) {
            uiService.clearForm('loginForm');
            uiService.showToast("Logged in successfully");
            uiService.updateAdminName(authService.getCurrentUser());
            uiService.switchView('view-dashboard');
            refreshDashboard();
            refreshEmployeeTable();
        } else {
            if (result.errors.global) {
                uiService.showToast(result.errors.global, 'danger');
            } else {
                uiService.showInlineErrors('loginForm', result.errors);
            }
        }
    });

    $('#signupForm').submit(function (e) {
        e.preventDefault();
        uiService.clearInlineErrors('signupForm');
        
        const formData = {
            username: $('#signupForm [name="username"]').val(),
            password: $('#signupForm [name="password"]').val(),
            confirmPassword: $('#signupForm [name="confirmPassword"]').val()
        };

        const result = authService.signup(formData);
        if (result.success) {
            uiService.clearForm('signupForm');
            uiService.showToast("Account created! Please log in.");
            uiService.switchView('view-login');
        } else {
            uiService.showInlineErrors('signupForm', result.errors);
        }
    });

    //   Dashboard & Data Refresh  
    function refreshDashboard() {
        const kpi = dashboardService.getKpiData();
        const breakdown = dashboardService.getDepartmentBreakdown();
        const recent = dashboardService.getRecentEmployees(5);

        uiService.renderDashboardCards(kpi);
        uiService.renderDepartmentBreakdown(breakdown);
        uiService.renderRecentEmployees(recent);
    }

    function refreshEmployeeTable() {
        // Apply search, filter, sort
        let employees = employeeService.searchEmployees(currentSearchQuery);
        employees = employeeService.filterEmployees(currentDepartmentFilter, currentStatusFilter, employees);
        employees = employeeService.sortEmployees(currentSortBy, currentSortDirection, employees);
        
        uiService.renderEmployeeTable(employees);
    }

    //   Employee List Handlers  
    
    // Search
    $('#searchInput').on('input', function() {
        currentSearchQuery = $(this).val();
        refreshEmployeeTable();
    });

    // Filtering
    $('#filterDepartment').on('change', function() {
        currentDepartmentFilter = $(this).val();
        refreshEmployeeTable();
    });

    $('input[name="filterStatus"]').on('change', function() {
        currentStatusFilter = $('input[name="filterStatus"]:checked').val();
        refreshEmployeeTable();
    });

    // Sorting
    $('#sortName, #sortSalary, #sortJoinDate').on('click', function(e) {
        e.preventDefault();
        const newSortBy = $(this).data('sort');
        
        if (currentSortBy === newSortBy) {
            // Toggle direction
            currentSortDirection = currentSortDirection === 'ASC' ? 'DESC' : 'ASC';
        } else {
            currentSortBy = newSortBy;
            currentSortDirection = 'ASC';
        }
        
        // Update UI indicators if necessary
        $('.sort-icon').remove();
        const icon = currentSortDirection === 'ASC' ? 'bi-caret-up-fill' : 'bi-caret-down-fill';
        $(this).append(` <i class="bi ${icon} sort-icon"></i>`);

        refreshEmployeeTable();
    });

    //   Employee CRUD Modal Triggers  

    // Open Add Modal
    $('[data-target="addEmployee"]').on('click', function (e) {
        e.preventDefault();
        uiService.clearForm('employeeForm');
        $('#employeeModalTitle').text('Add Employee');
        $('#btnSaveEmployee').text('Save Employee');
        uiService.showModal('employeeModal');
    });

    // Open Edit Modal
    $(document).on('click', '.btn-edit', function() {
        const id = $(this).data('id');
        const emp = employeeService.getEmployeeById(id);
        if (emp) {
            uiService.populateForm('employeeForm', emp);
            $('#employeeModalTitle').text('Edit Employee');
            $('#btnSaveEmployee').text('Update Employee');
            uiService.showModal('employeeModal');
        }
    });

    // Open View Modal
    $(document).on('click', '.btn-view', function() {
        const id = $(this).data('id');
        const emp = employeeService.getEmployeeById(id);
        if (emp) {
            uiService.populateViewModal(emp);
            uiService.showModal('viewEmployeeModal');
        }
    });

    // Open Delete Modal
    $(document).on('click', '.btn-delete', function() {
        employeeToDelete = $(this).data('id');
        const emp = employeeService.getEmployeeById(employeeToDelete);
        $('#deleteEmployeeName').text(`${emp.firstName} ${emp.lastName}`);
        uiService.showModal('deleteEmployeeModal');
    });

    //   Form Submissions  

    // Save Employee Form
    $('#employeeForm').submit(function (e) {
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
            salary: $('#employeeForm [name="salary"]').val(),
            joinDate: $('#employeeForm [name="joinDate"]').val(),
            status: $('#employeeForm [name="status"]').val()
        };

        let result;
        if (formData.id) {
            result = employeeService.updateEmployee(formData);
        } else {
            result = employeeService.addEmployee(formData);
        }

        if (result.success) {
            uiService.hideModal('employeeModal');
            refreshEmployeeTable();
            refreshDashboard();
            uiService.showToast(formData.id ? "Employee updated successfully!" : "Employee added successfully!");
        } else {
            uiService.showInlineErrors('employeeForm', result.errors);
        }
    });

    // Confirm Delete
    $('#btnConfirmDelete').on('click', function() {
        if (employeeToDelete) {
            const result = employeeService.deleteEmployee(employeeToDelete);
            if (result.success) {
                uiService.hideModal('deleteEmployeeModal');
                refreshEmployeeTable();
                refreshDashboard();
                uiService.showToast("Employee deleted successfully!");
                employeeToDelete = null;
            }
        }
    });

    // Run Initialization
    init();
});
