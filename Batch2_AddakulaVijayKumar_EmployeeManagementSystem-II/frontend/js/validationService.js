const validationService = (function () {

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const validatePhone = (phone) => {
        const re = /^\d{10}$/;
        return re.test(String(phone));
    };

    return {
        validateSignupForm: function (data, existingAdmins) {
            let errors = {};
            if (!data.username) errors.username = "Username is required";
            if (existingAdmins && existingAdmins.some(admin => admin.username === data.username)) {
                errors.username = "Username must be unique";
            }
            if (!data.password) {
                errors.password = "Password is required";
            } else if (data.password.length < 6) {
                errors.password = "Password must be at least 6 characters";
            }
            if (!data.confirmPassword) {
                errors.confirmPassword = "Confirm password is required";
            } else if (data.password !== data.confirmPassword) {
                errors.confirmPassword = "Passwords do not match";
            }
            return Object.keys(errors).length ? errors : null;
        },

        validateLoginForm: function (data) {
            let errors = {};
            if (!data.username) errors.username = "Username is required";
            if (!data.password) errors.password = "Password is required";
            return Object.keys(errors).length ? errors : null;
        },

        validateEmployeeForm: function (data, employees = []) {
            let errors = {};
            
            if (!data.firstName) errors.firstName = "First Name is required";
            if (!data.lastName) errors.lastName = "Last Name is required";
            
            if (!data.email) {
                errors.email = "Email is required";
            } else if (!validateEmail(data.email)) {
                errors.email = "Invalid email format";
            } else if (employees.some(emp => emp.email.toLowerCase() === data.email.toLowerCase() && emp.id !== data.id)) {
                errors.email = "Email already exists";
            }

            if (!data.phone) {
                errors.phone = "Phone is required";
            } else if (!validatePhone(data.phone)) {
                errors.phone = "Phone must be exactly 10 digits";
            }

            if (!data.department) errors.department = "Department is required";
            if (!data.designation) errors.designation = "Designation is required";

            if (!data.salary) {
                errors.salary = "Salary is required";
            } else if (isNaN(data.salary) || Number(data.salary) <= 0) {
                errors.salary = "Salary must be a positive number";
            }

            if (!data.joinDate) errors.joinDate = "Join date is required";
            
            if (!data.status) errors.status = "Status is required";

            return Object.keys(errors).length ? errors : null;
        },

        mapServerErrors: function(errorResponse) {
            let errors = {};
            if (errorResponse && errorResponse.status === 409) {
                errors.email = errorResponse.message || "Email already exists";
            } else if (errorResponse && errorResponse.message) {
                errors.global = errorResponse.message;
            } else {
                errors.global = "An unexpected error occurred.";
            }
            return errors;
        }
    };
})();

if (typeof window !== 'undefined') {
    window.validationService = validationService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validationService };
}
