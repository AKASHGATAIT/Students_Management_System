
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using studentManagement.API.Data;
using studentManagement.API.Models;
using studentManagement.API.DTOs;

namespace StudentManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public StudentsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/students
        // Only Admin can view all students
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Student>>> GetStudents()
        {
            var students = await _context.Students.ToListAsync();
            return Ok(students);
        }

        // GET: api/students/1
        // Only Admin can view a student by ID
        [Authorize(Roles = "Admin")]
        [HttpGet("{id}")]
        public async Task<ActionResult<Student>> GetStudentById(int id)
        {
            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.Id == id);

            if (student == null)
                return NotFound("Student not found");

            return Ok(student);
        }

        // POST: api/students
        // Only Admin can add a student
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<ActionResult<Student>> AddStudent(Student student)
        {
            _context.Students.Add(student);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetStudentById),
                new { id = student.Id },
                student
            );
        }

        // GET: api/students/me
        // Logged-in student can view their own profile
        [Authorize(Roles = "Student")]
        [HttpGet("me")]
        public async Task<IActionResult> GetMyProfile()
        {
            var userIdValue = User.FindFirstValue(
                ClaimTypes.NameIdentifier
            );

            if (!int.TryParse(userIdValue, out int userId))
                return Unauthorized();

            var student = await _context.Students
                .Where(s => s.UserId == userId)
                .Select(s => new
                {
                    s.Id,
                    s.UserId,
                    s.Name,
                    s.Email,
                    s.Phone,
                    s.FatherName,
                    s.Address,
                    s.CourseName,
                    s.RollNumber,
                    s.Batch
                })
                .FirstOrDefaultAsync();

            if (student == null)
                return NotFound("Student profile not found.");

            return Ok(student);
        }

        // PUT: api/students/me
        // Logged-in student can update their own profile
        [Authorize(Roles = "Student")]
        [HttpPut("me")]
        public async Task<IActionResult> UpdateMyProfile(
            StudentUpdateDto request)
        {
            var userIdValue = User.FindFirstValue(
                ClaimTypes.NameIdentifier
            );

            if (!int.TryParse(userIdValue, out int userId))
                return Unauthorized();

            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.UserId == userId);

            if (student == null)
                return NotFound("Student profile not found.");

            student.Name = request.Name;
            student.Phone = request.Phone;
            student.FatherName = request.FatherName;
            student.Address = request.Address;
            student.CourseName = request.CourseName;
            student.RollNumber = request.RollNumber;
            student.Batch = request.Batch;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Profile updated successfully."
            });
        }
    }
}
