
using System.ComponentModel.DataAnnotations;

namespace studentManagement.API.DTOs
{
    public class StudentUpdateDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        public string FatherName { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public string CourseName { get; set; } = string.Empty;

        public string RollNumber { get; set; } = string.Empty;

        public string Batch { get; set; } = string.Empty;
    }
}
