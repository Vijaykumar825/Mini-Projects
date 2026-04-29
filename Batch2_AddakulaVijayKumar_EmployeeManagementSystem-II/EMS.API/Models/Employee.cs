using System;
using System.ComponentModel.DataAnnotations;

namespace EMS.API.Models
{
    public class Employee
    {
        public int Id { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Email { get; set; }
        public required string Phone { get; set; }
        public required string Department { get; set; }
        public required string Designation { get; set; }
        public decimal Salary { get; set; }
        public DateTime JoinDate { get; set; }
        public required string Status { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }
}
