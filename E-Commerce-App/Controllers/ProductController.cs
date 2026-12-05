using E_Commerce_App.Data;
using E_Commerce_App.Data.DTO;
using E_Commerce_App.Data.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Globalization;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace E_Commerce_App.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly UserManager<User> _userManager;

        public ProductController(AppDbContext context, UserManager<User> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        [HttpGet("categories")]
        public async Task<ActionResult> GetCategories()
        {
            var categories = new List<string>();
            categories = Enum.GetValues(typeof(ProductCategory)).Cast<ProductCategory>().Select(x => x.ToString()).ToList();
            categories.Insert(0, "All");

            return Ok(new { message = "Categories fetched successfully", categories });
        }

        [HttpGet]
        public async Task<ActionResult> GetAllProducts([FromQuery] string query = "", [FromQuery] string category = "", [FromQuery] string sortBy = "Id", [FromQuery] string orderBy = "Ascending", [FromQuery] int page = 1, [FromQuery] int limit = 12)
        {
            //var username = User.FindFirst(ClaimTypes.Name)?.Value;
            //var id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            //var email = User.FindFirst(ClaimTypes.Email)?.Value;
            //var claims = String.Join(',', User.Claims);

            int skip = (page - 1) * limit;
            
            var products = _context.Products.Where(x => x.Name.ToLower().Contains(query.ToLower()));

            if (!category.IsNullOrEmpty() || category != "All")
            {
                ProductCategory productCategory;

                if (Enum.TryParse(category, true, out productCategory))
                {
                    products = products.Where(x => x.CategoryValue == productCategory);
                }
            }

            if (!sortBy.IsNullOrEmpty())
            {
                switch (sortBy.ToLower())
                {
                    case "id":
                        products = orderBy == "Ascending" ? products.OrderBy(x => x.Id) : products.OrderByDescending(x => x.Id);
                        break;

                    case "name":
                        products = orderBy == "Ascending" ? products.OrderBy(x => x.Name) : products.OrderByDescending(x => x.Name);
                        break;

                    case "category":
                        products = orderBy == "Ascending" ? products.OrderBy(x => x.CategoryValue) : products.OrderByDescending(x => x.CategoryValue);
                        break;

                    case "price":
                        products = orderBy == "Ascending" ? products.OrderBy(x => x.Price) : products.OrderByDescending(x => x.Price);
                        break;
                }
            }

            int totalProducts = products.Count();
            int totalPages = (int)Math.Ceiling(totalProducts / (double)limit);

            products = products.Skip(skip).Take(limit);

            var productsList = products.ToList();
            List<ProductDto> productsDto = new List<ProductDto>();

            foreach (var product in productsList)
            {
                var user = await _userManager.FindByIdAsync(product.VendorId);
                ResponseUserDTO userDto = new ResponseUserDTO()
                {
                    Id = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    UserName = user.UserName,
                    Email = user.Email
                };

                ProductDto productDto = new ProductDto()
                {
                    Id = product.Id,
                    Name = product.Name,
                    Description = product.Description,
                    ImageUrl = product.ImageUrl,
                    CategoryValue = product.CategoryValue,
                    Price = product.Price,
                    Quantity = product.Quantity,
                    VendorId = product.VendorId,
                    Vendor = userDto
                };

                productsDto.Add(productDto);
            }

            return Ok(new { message = "Products fetched successfully", products = productsDto, totalPages, page });
        }

        //[Authorize]
        [HttpGet("user-products/{id}")]
        public async Task<ActionResult> GetUserProducts([FromRoute] string id, [FromQuery] int page = 1, [FromQuery] int limit = 12)
        {
            //var id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (id == null)
            {
                return BadRequest("User Id is required");
            }

            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound("User not found");
            }

            int skip = (page - 1) * limit;

            var products = _context.Products.Where(x => x.VendorId == user.Id);

            int totalProducts = products.Count();
            int totalPages = (int)Math.Ceiling(totalProducts / (double)limit);

            var productsList = products.Skip(skip).Take(limit).ToList();

            List<ProductDto> productsDto = new List<ProductDto>();

            foreach (var product in productsList)
            {
                var vendor = await _userManager.FindByIdAsync(product.VendorId);
                ResponseUserDTO userDto = new ResponseUserDTO()
                {
                    Id = vendor.Id,
                    FirstName = vendor.FirstName,
                    LastName = vendor.LastName,
                    UserName = vendor.UserName,
                    Email = vendor.Email
                };

                ProductDto productDto = new ProductDto()
                {
                    Id = product.Id,
                    Name = product.Name,
                    Description = product.Description,
                    ImageUrl = product.ImageUrl,
                    CategoryValue = product.CategoryValue,
                    Price = product.Price,
                    Quantity = product.Quantity,
                    VendorId = product.VendorId,
                    Vendor = userDto
                };

                productsDto.Add(productDto);
            }

            return Ok(new { message = "User Products fetched successfully ", products = productsDto, totalPages });
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult> CreateProduct([FromBody] CreateProductDto productDto)
        {
            if(productDto == null)
            {
                return BadRequest("Products details are required");
            }

            var id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if(id == null)
            {
                return BadRequest("User id is requierd");
            }

            var user = await _userManager.FindByIdAsync(id);
            if(user == null)
            {
                return NotFound("User not found");
            }

            var product = new Product
            {
                Name = productDto.Name,
                Description= productDto.Description,
                ImageUrl = productDto.ImageUrl,
                CategoryValue = (ProductCategory)Enum.Parse(typeof(ProductCategory), productDto.Category),
                Price = productDto.Price,
                Quantity = productDto.Quantity,
                VendorId = user.Id
            };

            await _context.Products.AddAsync(product);
            await _context.SaveChangesAsync();

            var userDto = new ResponseUserDTO()
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                UserName = user.UserName,
                Email = user.Email
            };

            var productResponseDto = new ProductDto()
            {
                Id = product.Id,
                Name = product.Name,
                Description = product.Description,
                ImageUrl = product.ImageUrl,
                CategoryValue = product.CategoryValue,
                Price = product.Price,
                Quantity = product.Quantity,
                VendorId = product.VendorId,
                Vendor = userDto
            };

            return Ok(new { message = "Product created successfully", product = productResponseDto });
        }

        [Authorize]
        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateProduct([FromRoute] int id, [FromBody] CreateProductDto productDto)
        {
            if(productDto == null)
            {
                return BadRequest("Product details are required");
            }

            if(productDto.Id != id)
            {
                return BadRequest("Id mismatch");
            }

            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var user = await _userManager.FindByIdAsync(userId);
            if(user == null)
            {
                return NotFound("User not found");
            }

            var product = await _context.Products.FindAsync(id);
            if(product == null)
            {
                return NotFound("Product not found");
            }

            if(product.VendorId != user.Id)
            {
                return Unauthorized();
            }

            product.Name = productDto.Name;
            product.Description = productDto.Description;
            product.ImageUrl = productDto.ImageUrl;
            product.CategoryValue = (ProductCategory)Enum.Parse(typeof(ProductCategory), productDto.Category);
            product.Price = productDto.Price;
            product.Quantity = productDto.Quantity;

            await _context.SaveChangesAsync();

            var userDto = new ResponseUserDTO()
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                UserName = user.UserName,
                Email = user.Email
            };

            var productResponseDto = new ProductDto()
            {
                Id = product.Id,
                Name = product.Name,
                Description = product.Description,
                ImageUrl = product.ImageUrl,
                CategoryValue = product.CategoryValue,
                Price = product.Price,
                Quantity = product.Quantity,
                VendorId = product.VendorId,
                Vendor = userDto
            };

            return Ok(new { message = "Product updated successfully", product = productResponseDto });
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteProduct([FromRoute] int id)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var user = await _userManager.FindByIdAsync(userId);
            if (user == null)
            {
                return NotFound("User not found");
            }

            var product = await _context.Products.FindAsync(id);
            if (product == null)
            {
                return NotFound("Product not found");
            }

            if (product.VendorId != user.Id)
            {
                return Unauthorized();
            }

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            var userDto = new ResponseUserDTO()
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                UserName = user.UserName,
                Email = user.Email
            };

            var productResponseDto = new ProductDto()
            {
                Id = product.Id,
                Name = product.Name,
                Description = product.Description,
                ImageUrl = product.ImageUrl,
                CategoryValue = product.CategoryValue,
                Price = product.Price,
                Quantity = product.Quantity,
                VendorId = product.VendorId,
                Vendor = userDto
            };

            return Ok(new { message = "Product deleted successfully", product = productResponseDto });
        }

    }
}
