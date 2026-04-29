using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace EMS.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AppUsers",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Username = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Role = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AppUsers", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Employees",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FirstName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LastName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Phone = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Department = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Salary = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    JoinDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Employees", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "AppUsers",
                columns: new[] { "Id", "CreatedAt", "PasswordHash", "Role", "Username" },
                values: new object[,]
                {
                    { 1, new DateTime(2026, 4, 11, 16, 45, 46, 701, DateTimeKind.Utc).AddTicks(8141), "$2a$11$VPv0Gcb8DaZE8RQfm/Xma.sGHuTaNT2zJUUHmlDso6nW.DeF6mBf2", "Admin", "admin" },
                    { 2, new DateTime(2026, 4, 11, 16, 45, 46, 882, DateTimeKind.Utc).AddTicks(9710), "$2a$11$NJe8oW/4T6.sXowblcDEZOQovKoFbxMjE5kFbFzGpnx1mb21XEstW", "Viewer", "viewer" }
                });

            migrationBuilder.InsertData(
                table: "Employees",
                columns: new[] { "Id", "CreatedAt", "Department", "Designation", "Email", "FirstName", "JoinDate", "LastName", "Phone", "Salary", "Status", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(506), "Engineering", "Software Engineer", "john.doe@example.com", "John", new DateTime(2024, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(495), "Doe", "1234567890", 85000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(507) },
                    { 2, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(511), "Marketing", "Marketing Manager", "jane.smith@example.com", "Jane", new DateTime(2025, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(509), "Smith", "2345678901", 95000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(511) },
                    { 3, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(514), "HR", "HR Specialist", "bob.johnson@example.com", "Bob", new DateTime(2023, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(513), "Johnson", "3456789012", 65000m, "Inactive", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(514) },
                    { 4, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(519), "Finance", "Financial Analyst", "alice.williams@example.com", "Alice", new DateTime(2025, 10, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(516), "Williams", "4567890123", 80000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(519) },
                    { 5, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(522), "Operations", "Operations Manager", "charlie.brown@example.com", "Charlie", new DateTime(2022, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(521), "Brown", "5678901234", 90000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(522) },
                    { 6, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(525), "Engineering", "Senior Developer", "david.davis@example.com", "David", new DateTime(2024, 10, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(524), "Davis", "6789012345", 110000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(525) },
                    { 7, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(528), "Marketing", "Content Strategist", "emma.evans@example.com", "Emma", new DateTime(2025, 8, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(527), "Evans", "7890123456", 75000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(528) },
                    { 8, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(531), "HR", "Recruiter", "frank.franklin@example.com", "Frank", new DateTime(2026, 2, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(530), "Franklin", "8901234567", 60000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(531) },
                    { 9, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(534), "Finance", "Accountant", "grace.green@example.com", "Grace", new DateTime(2025, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(533), "Green", "9012345678", 70000m, "Inactive", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(534) },
                    { 10, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(544), "Operations", "Logistics Coordinator", "henry.harris@example.com", "Henry", new DateTime(2024, 6, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(543), "Harris", "0123456789", 65000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(544) },
                    { 11, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(547), "Engineering", "QA Tester", "ivy.irwin@example.com", "Ivy", new DateTime(2025, 1, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(546), "Irwin", "1122334455", 70000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(547) },
                    { 12, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(550), "Marketing", "SEO Specialist", "jack.jones@example.com", "Jack", new DateTime(2025, 6, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(549), "Jones", "2233445566", 68000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(550) },
                    { 13, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(553), "HR", "HR Manager", "katie.king@example.com", "Katie", new DateTime(2021, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(552), "King", "3344556677", 95000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(553) },
                    { 14, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(555), "Finance", "Finance Director", "leo.lee@example.com", "Leo", new DateTime(2023, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(555), "Lee", "4455667788", 130000m, "Active", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(556) },
                    { 15, new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(558), "Operations", "Operations Analyst", "mia.martin@example.com", "Mia", new DateTime(2025, 12, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(557), "Martin", "5566778899", 72000m, "Inactive", new DateTime(2026, 4, 11, 16, 45, 46, 883, DateTimeKind.Utc).AddTicks(559) }
                });

            migrationBuilder.CreateIndex(
                name: "IX_AppUsers_Username",
                table: "AppUsers",
                column: "Username",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Employees_Email",
                table: "Employees",
                column: "Email",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AppUsers");

            migrationBuilder.DropTable(
                name: "Employees");
        }
    }
}
