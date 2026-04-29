const authService = (function (validationService, storageService) {
    return {
        signup: function (userData) {
            const allAdmins = storageService.getAdmins();
            const errors = validationService.validateSignupForm(userData, allAdmins);
            if (errors) {
                return { success: false, errors };
            }
            
            storageService.saveAdmin({
                username: userData.username,
                password: userData.password // plain text per project requirements (in-memory)
            });

            return { success: true };
        },

        login: function (userData) {
            const errors = validationService.validateLoginForm(userData);
            if (errors) {
                return { success: false, errors };
            }

            const allAdmins = storageService.getAdmins();
            const validAdmin = allAdmins.find(
                a => a.username === userData.username && a.password === userData.password
            );

            if (validAdmin) {
                storageService.setSession(validAdmin.username);
                return { success: true };
            } else {
                return { 
                    success: false, 
                    errors: { global: "Invalid username or password" } 
                };
            }
        },

        logout: function () {
            storageService.clearSession();
        },

        isAuthenticated: function () {
            return storageService.getSession() !== null;
        },

        getCurrentUser: function () {
            return storageService.getSession();
        }
    };
})(
    typeof validationService !== 'undefined' ? validationService : (typeof require !== 'undefined' ? require('./validationService').validationService : {}),
    typeof storageService !== 'undefined' ? storageService : (typeof require !== 'undefined' ? require('./storageService').storageService : {})
);

if (typeof window !== 'undefined') {
    window.authService = authService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { authService };
}
