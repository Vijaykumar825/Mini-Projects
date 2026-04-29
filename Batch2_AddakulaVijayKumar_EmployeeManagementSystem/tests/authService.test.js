const { storageService } = require('../js/storageService');
const { authService } = require('../js/authService');

describe('authService Tests', () => {

    beforeEach(() => {
        storageService.resetAdmins([]);
        storageService.clearSession();
    });

    test('should successfully sign up a new admin', () => {
        const userData = { username: 'testuser', password: 'password123', confirmPassword: 'password123' };

        const result = authService.signup(userData);

        expect(result.success).toBe(true);
        const admins = storageService.getAdmins();
        expect(admins.length).toBe(1);
        expect(admins[0].username).toBe('testuser');
    });

    test('should fail signup if username already exists', () => {
        storageService.saveAdmin({ username: 'existing', password: 'pwd' });

        const userData = { username: 'existing', password: 'password123', confirmPassword: 'password123' };
        const result = authService.signup(userData);

        expect(result.success).toBe(false);
        expect(result.errors.username).toBe('Username must be unique');
    });

    test('should fail signup if passwords do not match', () => {
        const userData = { username: 'newuser', password: 'password123', confirmPassword: 'pass123' };
        const result = authService.signup(userData);

        expect(result.success).toBe(false);
        expect(result.errors.confirmPassword).toBe('Passwords do not match');
    });

    test('should fail login with incorrect credentials', () => {
        storageService.saveAdmin({ username: 'testuser', password: 'password123' });

        const userData = { username: 'testuser', password: 'wrongpassword' };
        const result = authService.login(userData);

        expect(result.success).toBe(false);
        expect(result.errors.global).toBe('Invalid username or password');
        expect(authService.isAuthenticated()).toBe(false);
    });

    test('should succeed login with correct credentials', () => {
        storageService.saveAdmin({ username: 'testuser', password: 'password123' });

        const userData = { username: 'testuser', password: 'password123' };
        const result = authService.login(userData);

        expect(result.success).toBe(true);
        expect(authService.isAuthenticated()).toBe(true);
        expect(authService.getCurrentUser()).toBe('testuser');
    });

    test('should clear session on logout', () => {
        storageService.setSession('testuser');
        expect(authService.isAuthenticated()).toBe(true);

        authService.logout();

        expect(authService.isAuthenticated()).toBe(false);
        expect(authService.getCurrentUser()).toBeNull();
    });

});
