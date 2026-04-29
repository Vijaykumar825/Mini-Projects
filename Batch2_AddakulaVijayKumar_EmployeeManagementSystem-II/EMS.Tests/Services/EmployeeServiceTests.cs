using EMS.API.DTOs;
using EMS.API.Models;
using EMS.API.Services;
using Moq;
using NUnit.Framework;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace EMS.Tests.Services
{
    [TestFixture]
    public class EmployeeServiceTests
    {
        private Mock<IEmployeeRepository> _repoMock;
        private EmployeeService _service;

        [SetUp]
        public void Setup()
        {
            _repoMock = new Mock<IEmployeeRepository>();
            _service = new EmployeeService(_repoMock.Object);
        }

        [Test]
        public async Task GetByIdAsync_ValidId_ReturnsMappedDto()
        {
            var fakeEmployee = new Employee { Id = 1, FirstName = "Priya", LastName = "Prabhu", Email = "p@h.com", Phone = "1234567890", Department = "Engineering", Designation = "Developer", Status = "Active" };
            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(fakeEmployee);

            var result = await _service.GetByIdAsync(1);

            Assert.That(result, Is.Not.Null);
            Assert.That(result!.FirstName, Is.EqualTo("Priya"));
            _repoMock.Verify(r => r.GetByIdAsync(1), Times.Once);
        }

        [Test]
        public async Task GetByIdAsync_NonExistentId_ReturnsNull()
        {
            _repoMock.Setup(r => r.GetByIdAsync(9999)).ReturnsAsync((Employee?)null);

            var result = await _service.GetByIdAsync(9999);

            Assert.That(result, Is.Null);
            _repoMock.Verify(r => r.GetByIdAsync(9999), Times.Once);
        }
        
        [Test]
        public async Task CreateAsync_ValidDto_CallsAddAndSave()
        {
            var dto = new EmployeeRequestDto { FirstName = "New", LastName = "Emp", Email = "n@e.com", Phone = "123", Department = "HR", Designation = "X", JoinDate = "2023-01-01", Status = "Active" };
            _repoMock.Setup(r => r.AddAsync(It.IsAny<Employee>())).Returns(Task.CompletedTask);
            _repoMock.Setup(r => r.SaveChangesAsync()).Returns(Task.CompletedTask);

            var result = await _service.CreateAsync(dto);

            Assert.That(result, Is.Not.Null);
            Assert.That(result.FirstName, Is.EqualTo("New"));
            _repoMock.Verify(r => r.AddAsync(It.IsAny<Employee>()), Times.Once);
            _repoMock.Verify(r => r.SaveChangesAsync(), Times.Once);
        }
    }
}
