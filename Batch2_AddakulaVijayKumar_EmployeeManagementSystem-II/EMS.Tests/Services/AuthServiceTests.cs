using EMS.API.Data;
using EMS.API.DTOs;
using EMS.API.Models;
using EMS.API.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Moq;
using NUnit.Framework;
using System.Threading.Tasks;

namespace EMS.Tests.Services
{
    [TestFixture]
    public class AuthServiceTests
    {
        private AppDbContext _db;
        private Mock<IConfiguration> _configMock;
        private AuthService _service;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(databaseName: "TestAuthDb_" + System.Guid.NewGuid().ToString())
                .Options;

            _db = new AppDbContext(options);

            _configMock = new Mock<IConfiguration>();
            _configMock.Setup(c => c["Jwt:Key"]).Returns("TestSecretKey_32Chars_ForNUnit!!");
            _configMock.Setup(c => c["Jwt:Issuer"]).Returns("EMS.API");
            _configMock.Setup(c => c["Jwt:Audience"]).Returns("EMS.Client");

            _service = new AuthService(_db, _configMock.Object);
        }

        [TearDown]
        public void TearDown()
        {
            _db.Dispose();
        }

        [Test]
        public async Task RegisterAsync_NewUser_ReturnsSuccess()
        {
            var req = new AuthRequestDto { Username = "newadmin", Password = "password123", Role = "Admin" };
            
            var result = await _service.RegisterAsync(req);

            Assert.That(result.Success, Is.True);
        }

        [Test]
        public async Task RegisterAsync_DuplicateUsername_ReturnsFailure()
        {
            await _service.RegisterAsync(new AuthRequestDto { Username = "dup", Password = "pwd" });
            
            var result = await _service.RegisterAsync(new AuthRequestDto { Username = "dup", Password = "pwd" });

            Assert.That(result.Success, Is.False);
        }

        [Test]
        public async Task LoginAsync_ValidCredentials_ReturnsToken()
        {
            await _service.RegisterAsync(new AuthRequestDto { Username = "admin", Password = "admin123" });

            var result = await _service.LoginAsync(new AuthRequestDto { Username = "admin", Password = "admin123" });

            Assert.That(result.Success, Is.True);
            Assert.That(result.Token, Is.Not.Null.And.Not.Empty);
        }

        [Test]
        public async Task LoginAsync_InvalidCredentials_ReturnsFailure()
        {
            await _service.RegisterAsync(new AuthRequestDto { Username = "admin", Password = "admin123" });

            var result = await _service.LoginAsync(new AuthRequestDto { Username = "admin", Password = "wrongpassword" });

            Assert.That(result.Success, Is.False);
            Assert.That(result.Token, Is.Null.Or.Empty);
        }
    }
}
