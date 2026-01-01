using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using sujal_portfolio.Models;

namespace sujal_portfolio.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options) { }

        public DbSet<ContactFormModel> ContactForms { get; set; }
    }
}
