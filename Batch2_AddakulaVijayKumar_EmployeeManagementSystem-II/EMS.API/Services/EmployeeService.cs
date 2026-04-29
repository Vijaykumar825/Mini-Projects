using EMS.API.DTOs;
using EMS.API.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace EMS.API.Services
{
    public class EmployeeService
    {
        private readonly IEmployeeRepository _repository;

        public EmployeeService(IEmployeeRepository repository)
        {
            _repository = repository;
        }

        public async Task<PagedResult<EmployeeResponseDto>> GetAllAsync(EmployeeQueryParams query)
        {
            var queryable = _repository.GetQueryable();

            if (!string.IsNullOrEmpty(query.Search))
            {
                var lowerSearch = query.Search.ToLower();
                queryable = queryable.Where(e => (e.FirstName + " " + e.LastName).ToLower().Contains(lowerSearch) || e.Email.ToLower().Contains(lowerSearch));
            }

            if (!string.IsNullOrEmpty(query.Department))
            {
                queryable = queryable.Where(e => e.Department == query.Department);
            }

            if (!string.IsNullOrEmpty(query.Status))
            {
                queryable = queryable.Where(e => e.Status == query.Status);
            }

            // Apply ordering
            if (!string.IsNullOrEmpty(query.SortBy))
            {
                bool isDesc = query.SortDir?.ToLower() == "desc";
                switch (query.SortBy.ToLower())
                {
                    case "name":
                        queryable = isDesc ? queryable.OrderByDescending(e => e.LastName).ThenByDescending(e => e.FirstName) 
                                           : queryable.OrderBy(e => e.LastName).ThenBy(e => e.FirstName);
                        break;
                    case "salary":
                        queryable = isDesc ? queryable.OrderByDescending(e => e.Salary) : queryable.OrderBy(e => e.Salary);
                        break;
                    case "joindate":
                        queryable = isDesc ? queryable.OrderByDescending(e => e.JoinDate) : queryable.OrderBy(e => e.JoinDate);
                        break;
                    default:
                        queryable = queryable.OrderBy(e => e.Id);
                        break;
                }
            }

            var totalCount = await queryable.CountAsync();
            var totalPages = (int)Math.Ceiling(totalCount / (double)query.PageSize);

            // Fetch the paged data
            var employees = await queryable.Skip((query.Page - 1) * query.PageSize).Take(query.PageSize).ToListAsync();

            var data = employees.Select(MapToResponseDto);

            return new PagedResult<EmployeeResponseDto>
            {
                Data = data,
                TotalCount = totalCount,
                Page = query.Page,
                PageSize = query.PageSize,
                TotalPages = totalPages,
                HasNextPage = query.Page < totalPages,
                HasPrevPage = query.Page > 1
            };
        }

        public async Task<EmployeeResponseDto?> GetByIdAsync(int id)
        {
            var employee = await _repository.GetByIdAsync(id);
            if (employee == null) return null;
            return MapToResponseDto(employee);
        }

        public async Task<EmployeeResponseDto> CreateAsync(EmployeeRequestDto dto)
        {
            var employee = new Employee
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Phone = dto.Phone,
                Department = dto.Department,
                Designation = dto.Designation,
                Salary = dto.Salary,
                JoinDate = DateTime.Parse(dto.JoinDate),
                Status = dto.Status,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            await _repository.AddAsync(employee);
            await _repository.SaveChangesAsync();

            return MapToResponseDto(employee);
        }

        public async Task<EmployeeResponseDto?> UpdateAsync(int id, EmployeeRequestDto dto)
        {
            var employee = await _repository.GetByIdAsync(id);
            if (employee == null) return null;

            employee.FirstName = dto.FirstName;
            employee.LastName = dto.LastName;
            employee.Email = dto.Email;
            employee.Phone = dto.Phone;
            employee.Department = dto.Department;
            employee.Designation = dto.Designation;
            employee.Salary = dto.Salary;
            employee.JoinDate = DateTime.Parse(dto.JoinDate);
            employee.Status = dto.Status;
            employee.UpdatedAt = DateTime.UtcNow;

            await _repository.UpdateAsync(employee);
            await _repository.SaveChangesAsync();

            return MapToResponseDto(employee);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var employee = await _repository.GetByIdAsync(id);
            if (employee == null) return false;

            await _repository.DeleteAsync(employee);
            await _repository.SaveChangesAsync();
            return true;
        }

        public async Task<bool> EmailExistsAsync(string email, int? excludeId = null)
        {
            return await _repository.EmailExistsAsync(email, excludeId);
        }

        public async Task<DashboardSummaryDto> GetDashboardSummaryAsync()
        {
            var queryable = _repository.GetQueryable();
            var totalEmployees = await queryable.CountAsync();
            var activeEmployees = await queryable.CountAsync(e => e.Status == "Active");
            var inactiveEmployees = totalEmployees - activeEmployees;

            var allEmployees = await queryable.ToListAsync();
            // Perform group by in memory or DB? SQLite/SQL allows group by, but wait, DB might be simpler.
            // Let's do it with queryable directly
            var deptBreakdown = await queryable.GroupBy(e => e.Department)
                .Select(g => new { Department = g.Key, Count = g.Count() })
                .OrderBy(g => g.Department)
                .ToListAsync();
            
            var deptResult = deptBreakdown.Select(g => new { 
                department = g.Department, 
                count = g.Count, 
                percentage = totalEmployees > 0 ? (int)Math.Round((double)g.Count / totalEmployees * 100) : 0 
            });

            var recentEmployees = await queryable.OrderByDescending(e => e.CreatedAt).ThenByDescending(e => e.Id).Take(5).ToListAsync();

            return new DashboardSummaryDto
            {
                TotalEmployees = totalEmployees,
                ActiveEmployees = activeEmployees,
                InactiveEmployees = inactiveEmployees,
                TotalDepartments = deptBreakdown.Count,
                DepartmentBreakdown = deptResult,
                RecentEmployees = recentEmployees.Select(MapToResponseDto)
            };
        }

        private EmployeeResponseDto MapToResponseDto(Employee e)
        {
            return new EmployeeResponseDto
            {
                Id = e.Id,
                FirstName = e.FirstName,
                LastName = e.LastName,
                Email = e.Email,
                Phone = e.Phone,
                Department = e.Department,
                Designation = e.Designation,
                Salary = e.Salary,
                JoinDate = e.JoinDate.ToString("yyyy-MM-dd"), // UI expects this format possibly
                Status = e.Status,
                CreatedAt = e.CreatedAt,
                UpdatedAt = e.UpdatedAt
            };
        }
    }
}
