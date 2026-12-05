using E_Commerce_App.Controllers;
using E_Commerce_App.Data;
using E_Commerce_App.Data.Model;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Moq;

namespace E_Commerce_App_Tests
{
    public class UnitTest1
    {
        [Fact]
        public async Task GetAllProducts()
        {
            var vendorId = "51e7bf83-ed4d-40d5-843c-84f6ab38aa3a";

            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(databaseName: "TestDb")
                .Options;

            using (var context = new AppDbContext(options))
            {
                var product = new Product
                {
                    Name = "Product1",
                    Description = "Product1 description",
                    ImageUrl = "image-url",
                    CategoryValue = ProductCategory.beauty,
                    Price = 10,
                    Quantity = 20,
                    VendorId = vendorId
                };

                context.Products.Add(product);
                context.SaveChanges();
            }

            var MockUserManager = new Mock<UserManager<User>>(Mock.Of<IUserStore<User>>(), null, null, null, null, null, null, null, null);

            MockUserManager.Setup(x => x.FindByIdAsync(vendorId))
                .ReturnsAsync(new User
                {
                    Id = "1",
                    FirstName = "a",
                    LastName = "b",
                    UserName = "ab",
                    Email = "ab@gmail.com"
                });

            using (var context = new AppDbContext(options))
            {
                var controller = new ProductController(context, MockUserManager.Object);

                var result = await controller.GetAllProducts();

                var okResult = Assert.IsType<OkObjectResult>(result);
                dynamic response = okResult.Value;

                Assert.Equal("Products fetched successfully", (string)response.message);
                Assert.Equal("Product1", (string)response.products[0].Name);
                Assert.Equal("Product1 description", (string)response.products[0].Description);
                Assert.Equal("image-url", (string)response.products[0].ImageUrl);

            }
        }
    }
}