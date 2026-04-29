const { storageService } = require('../js/storageService');
const { employeeService } = require('../js/employeeService');

describe('employeeService Tests', () => {

    beforeEach(() => {
        storageService.resetData([]);
    });

    const validEmployee = {
        firstName: "Test",
        lastName: "User",
        email: "test.user@xyz.com",
        phone: "1234567890",
        department: "Engineering",
        designation: "Developer",
        salary: 50000,
        joinDate: "2023-01-01",
        status: "Active"
    };

    test('should add a valid employee successfully', () => {
        const result = employeeService.addEmployee(validEmployee);

        expect(result.success).toBe(true);
        expect(result.employee.id).toBeDefined();

        const allEmployees = employeeService.getAllEmployees();
        expect(allEmployees.length).toBe(1);
    });

    test('should fail to add an employee with missing required fields', () => {
        const invalidEmployee = { ...validEmployee, email: "" };
        const result = employeeService.addEmployee(invalidEmployee);

        expect(result.success).toBe(false);
        expect(result.errors.email).toBeDefined();

        const allEmployees = employeeService.getAllEmployees();
        expect(allEmployees.length).toBe(0);
    });

    test('should update an existing employee successfully', () => {
        const addResult = employeeService.addEmployee(validEmployee);
        const empId = addResult.employee.id;

        const updatedData = { ...addResult.employee, salary: 60000 };
        const result = employeeService.updateEmployee(updatedData);

        expect(result.success).toBe(true);
        expect(result.employee.salary).toBe(60000);

        const fetched = employeeService.getEmployeeById(empId);
        expect(fetched.salary).toBe(60000);
    });

    test('should delete an employee successfully by ID', () => {
        const addResult = employeeService.addEmployee(validEmployee);
        expect(employeeService.getAllEmployees().length).toBe(1);

        const result = employeeService.deleteEmployee(addResult.employee.id);

        expect(result.success).toBe(true);
        expect(employeeService.getAllEmployees().length).toBe(0);
    });

    test('should search employees by name or email case-insensitive', () => {
        employeeService.addEmployee({ ...validEmployee, firstName: "Alice", email: "alice@abc.com" });
        employeeService.addEmployee({ ...validEmployee, firstName: "Bob", email: "bob@xyz.com" });

        const searchResult1 = employeeService.searchEmployees("ali");
        expect(searchResult1.length).toBe(1);
        expect(searchResult1[0].firstName).toBe("Alice");

        const searchResult2 = employeeService.searchEmployees("xyz.com");
        expect(searchResult2.length).toBe(1);
        expect(searchResult2[0].firstName).toBe("Bob");
    });

    test('should filter employees by department and status', () => {
        employeeService.addEmployee({ ...validEmployee, email: "1@test.com", department: "HR", status: "Active" });
        employeeService.addEmployee({ ...validEmployee, email: "2@test.com", department: "Engineering", status: "Inactive" });
        employeeService.addEmployee({ ...validEmployee, email: "3@test.com", department: "HR", status: "Inactive" });

        const filtered1 = employeeService.filterEmployees("HR", "All");
        expect(filtered1.length).toBe(2);

        const filtered2 = employeeService.filterEmployees("All Departments", "Inactive");
        expect(filtered2.length).toBe(2);

        const filtered3 = employeeService.filterEmployees("HR", "Active");
        expect(filtered3.length).toBe(1);
    });

    test('should sort employees correctly', () => {
        employeeService.addEmployee({ ...validEmployee, email: "z@test.com", firstName: "Zebra", salary: 20000 });
        employeeService.addEmployee({ ...validEmployee, email: "a@test.com", firstName: "Apple", salary: 50000 });
        employeeService.addEmployee({ ...validEmployee, email: "m@test.com", firstName: "Monkey", salary: 10000 });

        const sortedByNameAsc = employeeService.sortEmployees("Name", "ASC");
        expect(sortedByNameAsc[0].firstName).toBe("Apple");
        expect(sortedByNameAsc[2].firstName).toBe("Zebra");

        const sortedBySalaryDesc = employeeService.sortEmployees("Salary", "DESC");
        expect(sortedBySalaryDesc[0].salary).toBe(50000);
        expect(sortedBySalaryDesc[2].salary).toBe(10000);
    });

});
