using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using studentManagement.API.Data;
using studentManagement.API.DTOs;
using studentManagement.API.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace StudentManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IPasswordHasher<UserLogin> _passwordHasher;
        private readonly IConfiguration _configuration;

        public AuthController(
            ApplicationDbContext context,
            IPasswordHasher<UserLogin> passwordHasher,
            IConfiguration configuration)
        {
            _context = context;
            _passwordHasher = passwordHasher;
            _configuration = configuration;
        }

        // STUDENT REGISTRATION

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            bool emailExists = await _context.UserLogins
                .AnyAsync(x => x.Email == request.Email);

            if (emailExists)
                return BadRequest(new { message = "Email already exists." });

            bool mobileExists = await _context.UserLogins
                .AnyAsync(x => x.MobileNumber == request.MobileNumber);

            if (mobileExists)
                return BadRequest(new { message = "Mobile number already exists." });

            await using var transaction =
                await _context.Database.BeginTransactionAsync();

            try
            {
                var user = new UserLogin
                {
                    Username = request.Username,
                    Email = request.Email,
                    MobileNumber = request.MobileNumber,
                    Role = "Student",
                    AdmitDate = DateTime.Today
                };

                user.PasswordHash = _passwordHasher.HashPassword(
                    user,
                    request.Password
                );

                // Save login account first to generate UserId
                _context.UserLogins.Add(user);
                await _context.SaveChangesAsync();

                // Create the corresponding student profile
                var student = new Student
                {
                    UserId = user.UserId,
                    Name = user.Username,
                    Email = user.Email,
                    Phone = user.MobileNumber,
                    FatherName = string.Empty,
                    Address = string.Empty
                };

                _context.Students.Add(student);
                await _context.SaveChangesAsync();

                await transaction.CommitAsync();

                return Ok(new
                {
                    message = "Student registered successfully.",
                    userId = user.UserId
                });
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }


        // STUDENT AND ADMIN LOGIN
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            var user = await _context.UserLogins
                .FirstOrDefaultAsync(x => x.Email == request.Email);

            if (user == null)
            {
                return Unauthorized(new{message = "Invalid email or password."});
            }
            var result = _passwordHasher.VerifyHashedPassword(user,user.PasswordHash,request.Password);
            if (result == PasswordVerificationResult.Failed)
            {
                return Unauthorized(new{ message = "Invalid email or password."});
            }

            // Generate JWT token
            var token = GenerateJwtToken(user);

            return Ok(new
            {
                message = "Login successful.",
                token = token,
                userId = user.UserId,
                username = user.Username,
                email = user.Email,
                role = user.Role
            });
        }

        // GENERATE JWT TOKEN
        private string GenerateJwtToken(UserLogin user)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
                new Claim(ClaimTypes.Name, user.Username),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role)
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
            var credentials = new SigningCredentials(key,SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(2),
                signingCredentials: credentials
            );
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}