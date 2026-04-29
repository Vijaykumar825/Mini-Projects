using EMS.API.Models;
using System.Linq;
using System.Threading.Tasks;

namespace EMS.API.Services
{
    public interface IEmployeeRepository
    {
        IQueryable<Employee> GetQueryable();
        Task<Employee?> GetByIdAsync(int id);
        Task AddAsync(Employee employee);
        Task UpdateAsync(Employee employee);
        Task DeleteAsync(Employee employee);
        Task<bool> EmailExistsAsync(string email, int? excludeId = null);
        Task SaveChangesAsync();
    }
}
