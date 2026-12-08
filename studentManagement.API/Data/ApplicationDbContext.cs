
using Microsoft.EntityFrameworkCore;
using studentManagement.API.Models;

namespace studentManagement.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(
            DbContextOptions<ApplicationDbContext> options
        ) : base(options)
        {
        }

        // Database tables
        public DbSet<Student> Students { get; set; }

        public DbSet<UserLogin> UserLogins { get; set; }

        // Configure relationships
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // One UserLogin has one Student profile
            modelBuilder.Entity<UserLogin>()
                .HasOne(u => u.Student)
                .WithOne(s => s.UserLogin)
                .HasForeignKey<Student>(s => s.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
