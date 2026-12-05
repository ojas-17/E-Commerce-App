using E_Commerce_App.Data;
using E_Commerce_App.Data.DTO;
using E_Commerce_App.Data.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace E_Commerce_App.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<User> _userManager;
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthController(UserManager<User> userManager, AppDbContext context, IConfiguration configuration)
        {
            _userManager = userManager;
            _context = context;
            _configuration = configuration;
        }

        private async Task<string> GenerateJWTToken(User user)
        {
            var securityKey = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(_configuration["JWT:Secret"]));
            var signingCredentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user.UserName),
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };

            var token = new JwtSecurityToken(
                issuer: _configuration["JWT:Issuer"],
                audience: _configuration["JWT:Audience"],
                expires: DateTime.UtcNow.AddHours(9),
                claims: claims,
                signingCredentials: signingCredentials);

            var jwtToken = new JwtSecurityTokenHandler().WriteToken(token);

            return jwtToken;
        }


        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
        {
            if(!ModelState.IsValid)
            {
                return BadRequest("Please provide all details");
            }

            User user = new User()
            {
                FirstName = registerDto.FirstName,
                LastName = registerDto.LastName,
                UserName = registerDto.UserName,
                Email = registerDto.Email,
            };

            var result = await _userManager.CreateAsync(user, registerDto.Password);
            if(result.Succeeded)
            {
                ResponseUserDTO responseUserDTO = new ()
                {
                    Id = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    UserName = user.UserName,
                    Email = user.Email,
                };
                return Ok(new {message = "User Created", user = responseUserDTO });
            }

            //var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            return BadRequest("User could not be created");
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
        {
            if(!ModelState.IsValid)
            {
                return BadRequest("Please provide all details");
            }

            var user = await _userManager.FindByNameAsync(loginDto.UserName);
            if(user != null)
            {
                ResponseUserDTO responseUserDTO = new()
                {
                    Id = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    UserName = user.UserName,
                    Email = user.Email
                };

                var token = await GenerateJWTToken(user);

                var cookieOptions = new CookieOptions
                {
                    HttpOnly = true,
                    Secure = true,
                    SameSite = SameSiteMode.None,
                    Expires = DateTimeOffset.UtcNow.AddHours(9)
                };

                Response.Cookies.Append("access_token", token, cookieOptions);
                return Ok(new {user = responseUserDTO, token});
            }

            return BadRequest();
        }

        [HttpGet("logout")]
        public IActionResult Logout()
        {
            var cookieOptions = new CookieOptions
            {
                Secure = true,
                SameSite = SameSiteMode.None,
            };

            Response.Cookies.Delete("access_token", cookieOptions);
            return Ok("User logged out");
        }

        [Authorize]
        [HttpGet("get-user")]
        public async Task<IActionResult> GetUser()
        {
            var id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if(id.IsNullOrEmpty())
            {
                return BadRequest("No access token found");
            }

            var user = await _userManager.FindByIdAsync(id);
            if(user == null)
            {
                return NotFound("User not found");
            }

            var responseUserDTO = new ResponseUserDTO()
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                UserName = user.UserName,
                Email = user.Email,
            };

            return Ok(new {message = "User fetched successfully", user = responseUserDTO });
        }

        [Authorize]
        [HttpPut("update-user")]
        public async Task<IActionResult> UpdateUser([FromBody] RegisterDto registerDto)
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

            user.FirstName = registerDto.FirstName;
            user.LastName = registerDto.LastName;
            user.UserName = registerDto.UserName;
            user.Email = registerDto.Email;

            await _userManager.UpdateAsync(user);

            return Ok(new { message = "User updated successfully", user });
        }

    }
}
