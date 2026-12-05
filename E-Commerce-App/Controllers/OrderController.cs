using E_Commerce_App.Data;
using E_Commerce_App.Data.DTO;
using E_Commerce_App.Data.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;

namespace E_Commerce_App.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly UserManager<User> _userManager;

        public OrderController(AppDbContext context, UserManager<User> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        [Authorize]
        [HttpGet]
        public async Task<ActionResult> GetAllOrders()
        {
            var id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (id.IsNullOrEmpty())
            {
                return BadRequest("No access token found");
            }

            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound("User not found");
            }

            var orders = _context.Orders.Where(item => item.UserId == user.Id).ToList();
            foreach (var order in orders)
            {
                order.Address = await _context.Addresses.FirstOrDefaultAsync(item => item.OrderId == order.Id);
                order.OrderItems = _context.OrderItems.Where(item => item.OrderId == order.Id).ToList();
                foreach(var item in order.OrderItems)
                {
                    item.Product = await _context.Products.FindAsync(item.ProductId);

                    var vendor = item.Product.Vendor;
                    //var type = vendor.GetType();
                    //foreach (var prop in type.GetProperties())
                    //{
                    //    if (prop.Name == "Id" || prop.Name == "FirstName" || prop.Name == "LastName" || prop.Name == "UserName" || prop.Name == "Email")
                    //        continue;

                    //    prop.SetValue(vendor, null);
                    //}
                    item.Product.Vendor = null;
                }
            }

            return Ok(new { message = "Orders fetched successfully", orders });
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult> CreateOrder([FromBody] OrderDto orderDto)
        {
            if(!ModelState.IsValid)
            {
                return BadRequest("Please provide all details");
            }

            var id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (id.IsNullOrEmpty())
            {
                return BadRequest("No access token found");
            }

            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound("User not found");
            }

            var order = new Order()
            {
                OrderDate = DateTime.Now,
                TotalPrice = orderDto.TotalPrice,
                Address = orderDto.Address,
                UserId = user.Id,
                OrderItems = orderDto.OrderItems.Select(item => new OrderItem
                {
                    ProductId = item.ProductId,
                    Quantity = item.Quantity,
                    Price = item.Price,
                }).ToList()
            };

            await _context.Orders.AddAsync(order);

            foreach (var item in orderDto.OrderItems)
            {
                var product = await _context.Products.FindAsync(item.ProductId);
                if (product != null)
                {
                    product.Quantity -= item.Quantity;
                }
            }

            await _context.SaveChangesAsync();

            foreach (var item in orderDto.OrderItems)
            {
                var product = await _context.Products.FindAsync(item.ProductId);
                if (product != null)
                {
                    product.Vendor = null;
                }
            }

            return Ok(new {message = "Order created successfully", order});
        }
    }
}
