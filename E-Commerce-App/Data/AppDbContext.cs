using E_Commerce_App.Data.Model;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace E_Commerce_App.Data
{
    public class AppDbContext: IdentityDbContext<User>
    {
        public AppDbContext(DbContextOptions<AppDbContext> options): base(options)
        {
        }

        public DbSet<Product> Products { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }
        public DbSet<Address> Addresses { get; set; }

        //public override int SaveChanges()
        //{
        //    foreach(var entry in ChangeTracker.Entries<Product>())
        //    {
        //        if(entry.State == EntityState.Added ||  entry.State == EntityState.Modified)
        //        {
        //            entry.Entity.CategoryName = Enum.GetName(typeof(ProductCategory), entry.Entity.Category);
        //        }
        //    }

        //    return base.SaveChanges();
        //}

        protected override void OnModelCreating(ModelBuilder builder)
        {
            builder.Entity<Product>()
                .Property(p => p.CategoryValue)
                .HasConversion<string>();


            builder.Entity<Product>()
                .HasOne(p => p.Vendor)
                .WithMany()
                .HasForeignKey(p => p.VendorId)
                .OnDelete(DeleteBehavior.Restrict);


            base.OnModelCreating(builder);
        }
    }
}
