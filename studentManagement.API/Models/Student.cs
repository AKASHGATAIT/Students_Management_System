
using System.ComponentModel.DataAnnotations.Schema;

namespace studentManagement.API.Models
{
    public class Student
    {
        public int Id { get; set; }

        // Foreign key to user_login table
        public int? UserId { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        public string FatherName { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        [Column("CourceName")]
        public string CourseName { get; set; } = string.Empty;

        public string RollNumber { get; set; } = string.Empty;

        [Column("batch")]
        public string Batch { get; set; } = string.Empty;

        // Navigation property
        public UserLogin? UserLogin { get; set; }
    }
}
