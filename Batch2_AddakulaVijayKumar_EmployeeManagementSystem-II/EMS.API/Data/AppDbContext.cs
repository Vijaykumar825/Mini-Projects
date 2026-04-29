using Microsoft.EntityFrameworkCore;
using EMS.API.Models;
using System;

namespace EMS.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Employee> Employees { get; set; }
        public DbSet<AppUser> AppUsers { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.Email)
                .IsUnique();

            modelBuilder.Entity<AppUser>()
                .HasIndex(u => u.Username)
                .IsUnique();

            // Seed Users
            modelBuilder.Entity<AppUser>().HasData(
                new AppUser { Id = 1, Username = "admin", PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"), Role = "Admin", CreatedAt = DateTime.UtcNow },
                new AppUser { Id = 2, Username = "viewer", PasswordHash = BCrypt.Net.BCrypt.HashPassword("viewer123"), Role = "User", CreatedAt = DateTime.UtcNow }
            );

            // Seed Employees (matching MP1 dataset as requested)
            modelBuilder.Entity<Employee>().HasData(
                new Employee { Id = 1, FirstName = "John", LastName = "Doe", Email = "john.doe@example.com", Phone = "1234567890", Department = "Engineering", Designation = "Software Engineer", Salary = 85000, JoinDate = DateTime.UtcNow.AddYears(-2), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 2, FirstName = "Jane", LastName = "Smith", Email = "jane.smith@example.com", Phone = "2345678901", Department = "Marketing", Designation = "Marketing Manager", Salary = 95000, JoinDate = DateTime.UtcNow.AddYears(-1), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 3, FirstName = "Bob", LastName = "Johnson", Email = "bob.johnson@example.com", Phone = "3456789012", Department = "HR", Designation = "HR Specialist", Salary = 65000, JoinDate = DateTime.UtcNow.AddYears(-3), Status = "Inactive", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 4, FirstName = "Alice", LastName = "Williams", Email = "alice.williams@example.com", Phone = "4567890123", Department = "Finance", Designation = "Financial Analyst", Salary = 80000, JoinDate = DateTime.UtcNow.AddMonths(-6), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 5, FirstName = "Charlie", LastName = "Brown", Email = "charlie.brown@example.com", Phone = "5678901234", Department = "Operations", Designation = "Operations Manager", Salary = 90000, JoinDate = DateTime.UtcNow.AddYears(-4), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 6, FirstName = "David", LastName = "Davis", Email = "david.davis@example.com", Phone = "6789012345", Department = "Engineering", Designation = "Senior Developer", Salary = 110000, JoinDate = DateTime.UtcNow.AddMonths(-18), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 7, FirstName = "Emma", LastName = "Evans", Email = "emma.evans@example.com", Phone = "7890123456", Department = "Marketing", Designation = "Content Strategist", Salary = 75000, JoinDate = DateTime.UtcNow.AddMonths(-8), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 8, FirstName = "Frank", LastName = "Franklin", Email = "frank.franklin@example.com", Phone = "8901234567", Department = "HR", Designation = "Recruiter", Salary = 60000, JoinDate = DateTime.UtcNow.AddMonths(-2), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 9, FirstName = "Grace", LastName = "Green", Email = "grace.green@example.com", Phone = "9012345678", Department = "Finance", Designation = "Accountant", Salary = 70000, JoinDate = DateTime.UtcNow.AddYears(-1), Status = "Inactive", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 10, FirstName = "Henry", LastName = "Harris", Email = "henry.harris@example.com", Phone = "0123456789", Department = "Operations", Designation = "Logistics Coordinator", Salary = 65000, JoinDate = DateTime.UtcNow.AddMonths(-22), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 11, FirstName = "Ivy", LastName = "Irwin", Email = "ivy.irwin@example.com", Phone = "1122334455", Department = "Engineering", Designation = "QA Tester", Salary = 70000, JoinDate = DateTime.UtcNow.AddMonths(-15), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 12, FirstName = "Jack", LastName = "Jones", Email = "jack.jones@example.com", Phone = "2233445566", Department = "Marketing", Designation = "SEO Specialist", Salary = 68000, JoinDate = DateTime.UtcNow.AddMonths(-10), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 13, FirstName = "Katie", LastName = "King", Email = "katie.king@example.com", Phone = "3344556677", Department = "HR", Designation = "HR Manager", Salary = 95000, JoinDate = DateTime.UtcNow.AddYears(-5), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 14, FirstName = "Leo", LastName = "Lee", Email = "leo.lee@example.com", Phone = "4455667788", Department = "Finance", Designation = "Finance Director", Salary = 130000, JoinDate = DateTime.UtcNow.AddYears(-3), Status = "Active", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow },
                new Employee { Id = 15, FirstName = "Mia", LastName = "Martin", Email = "mia.martin@example.com", Phone = "5566778899", Department = "Operations", Designation = "Operations Analyst", Salary = 72000, JoinDate = DateTime.UtcNow.AddMonths(-4), Status = "Inactive", CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow }
            );
        }
    }
}
