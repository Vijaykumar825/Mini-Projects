const authService = (function () {
    let _session = null; // { username, role, token }

    return {
        signup: async function (userData) {
            try {
                const response = await fetch(`${CONFIG.API_BASE_URL}/auth/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        username: userData.username, 
                        password: userData.password,
                        role: userData.role || 'User'
                    })
                });
                
                if (response.ok) {
                    return { success: true };
                } else if (response.status === 409 || response.status === 400) {
                    const data = await response.json();
                    return { success: false, errors: { username: data.message || "Registration failed" } };
                } else {
                    return { success: false, errors: { global: "Server error" } };
                }
            } catch (err) {
                return { success: false, errors: { global: "Network error" } };
            }
        },

        login: async function (userData) {
            try {
                const response = await fetch(`${CONFIG.API_BASE_URL}/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(userData)
                });
                const data = await response.json();
                
                if (response.ok && data.success) {
                    _session = { username: data.username, role: data.role, token: data.token };
                    return { success: true };
                } else {
                    return { success: false, errors: { global: data.message || "Invalid credentials" } };
                }
            } catch (err) {
                return { success: false, errors: { global: "Network error" } };
            }
        },

        logout: function () {
            _session = null;
        },

        isAuthenticated: function () {
            return _session !== null;
        },

        getCurrentUser: function () {
            return _session ? _session.username : null;
        },

        getToken: function() {
            return _session ? _session.token : null;
        },

        isAdmin: function() {
            return _session && _session.role === 'Admin';
        }
    };
})();

if (typeof window !== 'undefined') {
    window.authService = authService;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { authService };
}
