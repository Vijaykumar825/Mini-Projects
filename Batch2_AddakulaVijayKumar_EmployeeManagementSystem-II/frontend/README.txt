Employee Management System (EMS)

1. Description
A Frontend-only Employee Management System built using HTML5, CSS3, Bootstrap 5, and Vanilla ES6 JavaScript (with jQuery for DOM manipulation). The application relies solely on browser memory for data persistence according to requirements.

2. Features
- Admin authentication (Signup/Login)
- Interactive Dashboard with workforce insights and KPIs
- Employee details grid with filtering, sorting, searching
- Full CRUD capabilities for Employee management
- Service-oriented frontend architecture

3. Setup Instructions
- Open `index.html` in any modern web browser to run the application. No server is required.
- Sign up with a username and password to create an admin account (stored in memory).
- Login to access the dashboard.

4. Running Tests
Ensure Node.js is installed.
Run the following commands in the `employee-management-dashboard` directory:

  npm install
  npm test

5. Architecture
- `js/data.js` - Pre-loaded mock dataset.
- `js/storageService.js` - Handles all in-memory data access operations.
- `js/authService.js` - User authentication logic.
- `js/employeeService.js` - Business logic for employees (add, update, delete, search, filter, sort).
- `js/validationService.js` - Input form validation.
- `js/dashboardService.js` - Computing KPI metadata from data source.
- `js/uiService.js` - Contains all View/DOM manipulation, separating presentation from logic.
- `js/app.js` - Controller orchestrator parsing events to invoke services.
