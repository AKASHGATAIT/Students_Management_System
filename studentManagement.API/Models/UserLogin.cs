
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace studentManagement.API.Models
{
    [Table("user_login")]
    public class UserLogin
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("UserId")]
        public int UserId { get; set; }

        [Required]
        [Column("Username")]
        public string Username { get; set; } = string.Empty;

        [Required]
        [Column("email")]
        public string Email { get; set; } = string.Empty;

        [Required]
        [Column("mobile_number")]
        public string MobileNumber { get; set; } = string.Empty;

        [Required]
        [Column("PasswordHash")]
        public string PasswordHash { get; set; } = string.Empty;

        [Required]
        [Column("Role")]
        public string Role { get; set; } = "Student";

        [Column("admit_date", TypeName = "date")]
        public DateTime? AdmitDate { get; set; }

        // Navigation property
        public Student? Student { get; set; }
    }
}
