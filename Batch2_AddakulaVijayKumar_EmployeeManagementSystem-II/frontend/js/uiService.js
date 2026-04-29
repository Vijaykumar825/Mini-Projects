const uiService = (function () {

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const getAvatarInitials = (firstName, lastName) => {
        return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    };

    const getStatusBadgeClass = (status) => {
        return status === 'Active' ? 'bg-success' : 'bg-danger';
    };

    const getDepartmentBadgeClass = (dept) => {
        const map = {
            'Engineering': 'bg-primary',
            'Marketing': 'bg-warning text-dark',
            'HR': 'bg-info text-dark',
            'Finance': 'bg-success',
            'Operations': 'bg-secondary'
        };
        return map[dept] || 'bg-dark';
    };

    return {
        renderEmployeeTable: function (pagedResult, isAdmin) {
            const $tbody = $('#employeeTableBody');
            $tbody.empty();
            
            const employees = pagedResult.data || [];

            if (employees.length === 0) {
                $tbody.append('<tr><td colspan="9" class="text-center">No employees found</td></tr>');
                $('#employeeCount').text('Showing 0 employees');
                this.renderPagination(pagedResult);
                return;
            }

            const startIdx = (pagedResult.page - 1) * pagedResult.pageSize + 1;
            const endIdx = Math.min(pagedResult.page * pagedResult.pageSize, pagedResult.totalCount);
            $('#employeeCount').text(`Showing ${startIdx}–${endIdx} of ${pagedResult.totalCount} employees`);

            employees.forEach((emp) => {
                const avatar = getAvatarInitials(emp.firstName, emp.lastName);
                const statusBadge = getStatusBadgeClass(emp.status);
                const deptBadge = getDepartmentBadgeClass(emp.department);

                // Hide edit/delete for non-admins
                let actionButtons = `<button class="btn btn-sm btn-outline-info me-1 btn-view" data-id="${emp.id}" title="View Details"><i class="bi bi-eye"></i></button>`;
                
                if (isAdmin === true) {
                    actionButtons += `
                        <button class="btn btn-sm btn-outline-warning me-1 btn-edit" data-id="${emp.id}" title="Edit Employee"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-delete" data-id="${emp.id}" title="Delete Employee"><i class="bi bi-trash"></i></button>
                    `;
                }

                const tr = `
                    <tr>
                        <td>#${emp.id}</td>
                        <td>
                            <div class="d-flex align-items-center">
                                <div class="avatar bg-primary text-white rounded-circle d-flex justify-content-center align-items-center me-2" style="width: 35px; height: 35px; font-size:14px;">
                                    ${avatar}
                                </div>
                                <span>${emp.firstName} ${emp.lastName}</span>
                            </div>
                        </td>
                        <td>${emp.email}</td>
                        <td><span class="badge ${deptBadge}">${emp.department}</span></td>
                        <td>${emp.designation}</td>
                        <td>${formatCurrency(emp.salary)}</td>
                        <td>${formatDate(emp.joinDate)}</td>
                        <td><span class="badge rounded-pill ${statusBadge}">${emp.status}</span></td>
                        <td>${actionButtons}</td>
                    </tr>
                `;
                $tbody.append(tr);
            });

            this.renderPagination(pagedResult);
        },

        renderPagination: function (pagedResult) {
            const $pagination = $('#paginationControls');
            $pagination.empty();
            $('#paginationInfo').text(`Page ${pagedResult.page} of ${pagedResult.totalPages || 1}`);

            if (pagedResult.totalPages <= 1) return;

            const prevDisabled = pagedResult.hasPrevPage ? '' : 'disabled';
            $pagination.append(`<li class="page-item ${prevDisabled}"><a class="page-link" href="#" data-page="${pagedResult.page - 1}">Previous</a></li>`);

            for (let i = 1; i <= pagedResult.totalPages; i++) {
                const active = i === pagedResult.page ? 'active' : '';
                $pagination.append(`<li class="page-item ${active}"><a class="page-link" href="#" data-page="${i}">${i}</a></li>`);
            }

            const nextDisabled = pagedResult.hasNextPage ? '' : 'disabled';
            $pagination.append(`<li class="page-item ${nextDisabled}"><a class="page-link" href="#" data-page="${pagedResult.page + 1}">Next</a></li>`);
        },

        renderDashboardCards: function (kpiData) {
            $('#kpiTotalEmployees').text(kpiData.totalEmployees);
            $('#kpiActiveEmployees').text(kpiData.activeEmployees);
            $('#kpiInactiveEmployees').text(kpiData.inactiveEmployees);
            $('#kpiTotalDepartments').text(kpiData.totalDepartments);
        },

        renderDepartmentBreakdown: function (breakdownData) {
            const $container = $('#departmentBreakdownContainer');
            $container.empty();

            breakdownData.forEach(item => {
                const badgeClass = getDepartmentBadgeClass(item.department);
                let bgClass = badgeClass.replace('bg-', 'bg-');
                if (bgClass.includes('text-dark')) {
                    bgClass = bgClass.replace('text-dark', '').trim();
                }

                const row = `
                    <div class="d-flex align-items-center mb-3">
                        <div class="w-25"><span class="badge ${badgeClass}">${item.department}</span></div>
                        <div class="w-25 text-center fw-bold">${item.count}</div>
                        <div class="w-50 mx-2">
                            <div class="progress" style="height: 8px;">
                                <div class="progress-bar ${bgClass}" role="progressbar" style="width: ${item.percentage}%" aria-valuenow="${item.percentage}" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                        </div>
                        <div class="ms-2 text-end" style="width: 40px;">${item.percentage}%</div>
                    </div>
                `;
                $container.append(row);
            });
        },

        renderRecentEmployees: function (employees, isAdmin) {
            const $container = $('#recentEmployeesContainer');
            $container.empty();

            if (!employees || employees.length === 0) {
                $container.append('<div class="text-center text-muted p-3">No recent employees</div>');
                return;
            }

            employees.forEach(emp => {
                const avatar = getAvatarInitials(emp.firstName, emp.lastName);
                const statusBadge = getStatusBadgeClass(emp.status);
                const deptBadge = getDepartmentBadgeClass(emp.department);

                let actionButtons = '';
                if (isAdmin === true) {
                    actionButtons = `
                        <button class="btn btn-sm btn-outline-warning me-1 btn-edit" data-id="${emp.id}"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-delete" data-id="${emp.id}"><i class="bi bi-trash"></i></button>
                    `;
                }

                const item = `
                    <div class="d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
                        <div class="d-flex align-items-center">
                            <div class="avatar bg-primary text-white rounded-circle d-flex justify-content-center align-items-center me-3" style="width: 40px; height: 40px;">
                                ${avatar}
                            </div>
                            <div>
                                <h6 class="mb-0">${emp.firstName} ${emp.lastName}</h6>
                                <small class="text-muted">${emp.designation}</small>
                            </div>
                        </div>
                        <div class="text-end mt-2 mt-md-0">
                            <span class="badge ${deptBadge} me-1 d-none d-sm-inline-block">${emp.department}</span>
                            <span class="badge rounded-pill ${statusBadge} me-2">${emp.status}</span>
                            ${actionButtons}
                        </div>
                    </div>
                `;
                $container.append(item);
            });
        },

        showModal: function (modalId) {
            const modalElement = document.getElementById(modalId);
            if (modalElement) {
                const modal = new bootstrap.Modal(modalElement);
                modal.show();
                $(modalElement).data('bs.modal.instance', modal);
            }
        },

        hideModal: function (modalId) {
            const modalElement = document.getElementById(modalId);
            if (modalElement) {
                const modal = bootstrap.Modal.getInstance(modalElement) || $(modalElement).data('bs.modal.instance');
                if (modal) {
                    modal.hide();
                }
            }
        },

        showToast: function (message, type = 'success') {
            const toastId = 'toast-' + Date.now();
            const bgClass = type === 'success' ? 'bg-success' : 'bg-danger';
            
            const toastHtml = `
                <div id="${toastId}" class="toast align-items-center text-white ${bgClass} border-0" role="alert" aria-live="assertive" aria-atomic="true">
                    <div class="d-flex">
                        <div class="toast-body">
                            ${message}
                        </div>
                        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                    </div>
                </div>
            `;

            $('#toastContainer').append(toastHtml);
            const toastElement = document.getElementById(toastId);
            const bsToast = new bootstrap.Toast(toastElement, { delay: 3000 });
            bsToast.show();

            toastElement.addEventListener('hidden.bs.toast', function () {
                $(this).remove();
            });
        },

        showInlineErrors: function (formId, errors) {
            this.clearInlineErrors(formId);
            if (!errors) return;

            Object.keys(errors).forEach(field => {
                const $input = $(`#${formId} [name="${field}"]`);
                if ($input.length) {
                    $input.addClass('is-invalid');
                    let $feedback = $input.siblings('.invalid-feedback');
                    if ($feedback.length === 0) {
                        $input.after(`<div class="invalid-feedback">${errors[field]}</div>`);
                    } else {
                        $feedback.text(errors[field]);
                    }
                }
            });
        },

        clearInlineErrors: function (formId) {
            $(`#${formId} .is-invalid`).removeClass('is-invalid');
            $(`#${formId} .invalid-feedback`).remove();
        },

        clearForm: function (formId) {
            $(`#${formId}`)[0].reset();
            this.clearInlineErrors(formId);
            $(`#${formId} input[type="hidden"]`).val('');
        },

        populateForm: function (formId, data) {
            this.clearForm(formId);
            Object.keys(data).forEach(key => {
                if (key === 'joinDate' && data[key]) {
                    const dateObj = new Date(data[key]);
                    const formatted = dateObj.toISOString().split('T')[0];
                    $(`#${formId} [name="${key}"]`).val(formatted);
                } else {
                    const $input = $(`#${formId} [name="${key}"]`);
                    if ($input.length) {
                        $input.val(data[key]);
                    }
                }
            });
        },

        populateViewModal: function (data) {
            $('#viewName').text(`${data.firstName} ${data.lastName}`);
            $('#viewEmail').text(data.email);
            $('#viewPhone').text(data.phone);
            $('#viewDesignation').text(data.designation);
            $('#viewSalary').text(formatCurrency(data.salary));
            $('#viewJoinDate').text(formatDate(data.joinDate));
            
            const deptBadge = getDepartmentBadgeClass(data.department);
            $('#viewDepartmentBadge').text(data.department).removeClass().addClass(`badge rounded-pill px-3 py-1 fw-medium ${deptBadge}`);
            
            const statusBadge = getStatusBadgeClass(data.status);
            $('#viewStatusBadge').text(data.status).removeClass().addClass(`badge rounded-pill px-3 py-1 ${statusBadge}`);
            
            const avatar = getAvatarInitials(data.firstName, data.lastName);
            $('#viewAvatar').text(avatar);
        },

        switchView: function (viewId) {
            $('.app-view').addClass('d-none');
            $(`#${viewId}`).removeClass('d-none');
            
            if (viewId === 'view-login' || viewId === 'view-signup') {
                $('#mainNavbar').addClass('d-none');
            } else {
                $('#mainNavbar').removeClass('d-none');
            }
            
            $('.nav-link').removeClass('active');
            $(`.nav-link[data-target="${viewId}"]`).addClass('active');
        },
        
        applyRoleUI: function (isAdmin, roleName) {
            $('#navbarRoleBadge').text(roleName);
            if (isAdmin) {
                $('[data-target="addEmployee"]').removeClass('d-none');
            } else {
                $('[data-target="addEmployee"]').addClass('d-none');
            }
        },

        updateAdminName: function(username) {
            $('#navbarAdminName').text(username);
        }
    };
})();

if (typeof window !== 'undefined') {
    window.uiService = uiService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { uiService };
}
