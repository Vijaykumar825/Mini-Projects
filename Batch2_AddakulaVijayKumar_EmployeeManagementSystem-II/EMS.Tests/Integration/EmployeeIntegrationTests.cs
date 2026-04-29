using EMS.API.Data;
using EMS.API.Models;
using EMS.API.Services;
using Microsoft.EntityFrameworkCore;
using NUnit.Framework;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace EMS.Tests.Integration
{
    [TestFixture]
    public class EmployeeIntegrationTests
    {
        private AppDbContext _db;
        private EmployeeRepository _repo;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(databaseName: "TestDB_" + Guid.NewGuid().ToString())
                .Options;
            
            _db = new AppDbContext(options);
            _repo = new EmployeeRepository(_db);
        }

        [TearDown]
        public void TearDown()
        {
            _db.Dispose();
        }

        [Test]
        public async Task AddAsync_PersistsAndRetrievable()
        {
            var emp = new Employee { FirstName = "Int", LastName = "Test", Email = "int@test.com", Phone = "123", Department = "HR", Designation = "C", Status = "Active" };
            await _repo.AddAsync(emp);
            await _repo.SaveChangesAsync();

            var retrieved = await _repo.GetByIdAsync(emp.Id);
            Assert.That(retrieved, Is.Not.Null);
            Assert.That(retrieved!.Email, Is.EqualTo("int@test.com"));
        }

        [Test]
        public async Task DeleteAsync_RemovesRecord()
        {
            var emp = new Employee { FirstName = "Int", LastName = "Test", Email = "int2@test.com", Phone = "123", Department = "HR", Designation = "C", Status = "Active" };
            await _repo.AddAsync(emp);
            await _repo.SaveChangesAsync();

            await _repo.DeleteAsync(emp);
            await _repo.SaveChangesAsync();

            var retrieved = await _repo.GetByIdAsync(emp.Id);
            Assert.That(retrieved, Is.Null);
        }

        [Test]
        public async Task EmailExistsAsync_EnforcesUniqueness()
        {
            var emp = new Employee { FirstName = "Int", LastName = "Test", Email = "unique@test.com", Phone = "123", Department = "HR", Designation = "C", Status = "Active" };
            await _repo.AddAsync(emp);
            await _repo.SaveChangesAsync();

            var exists = await _repo.EmailExistsAsync("unique@test.com");
            Assert.That(exists, Is.True);
        }
    }
}
