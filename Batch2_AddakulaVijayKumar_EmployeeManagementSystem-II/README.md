# Employee Management System - Mini Project 2

### Batch: Batch 2
### Name: Addakula Vijay Kumar

## Features Implemented
- **Backend API**: ASP.NET Core 8 Web API with Entity Framework Core (SQL Server 2022).
- **Authentication**: JWT-based Authentication & BCrypt Password Hashing.
- **Authorization**: Role-Based Access Control (Admin / Viewer).
- **Database**: SQL Server with Migration & EF Core Code First Approach.
- **Backend Testing**: Unit Testing and Integration Testing using NUnit, Moq, and EF InMemory Database.
- **Frontend Refactoring**: Complete REST API integration via Fetch API (`storageService.js`, `authService.js`).
- **Pagination & Server-Side Filtering**: Replaced client-side operations with API-side querying.

## How to Run the Backend
1. Open a terminal and navigate to the `EMS.API` directory.
2. Run Database Migrations to create database and seed data:
   ```bash
   dotnet ef database update
   ```
3. Start the API Server:
   ```bash
   dotnet run
   ```
4. The API will start on `http://localhost:5000`. You can access the Swagger UI at `http://localhost:5000/swagger`.

## How to Run the Frontend
1. Open up the `frontend/index.html` via VS Code Live Server (or directly double-click in browser).
2. The UI connects to `http://localhost:5000/api` based on `frontend/js/config.js`.
3. Default Login Credentials:
   - **Admin Account:** `admin` / `admin123`
   - **Viewer Account:** `viewer` / `viewer123`

## Testing
Run NUnit backend tests by navigating into `EMS.Tests` and executing:
```bash
dotnet test
```
