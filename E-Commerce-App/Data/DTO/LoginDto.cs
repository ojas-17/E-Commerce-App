using System.ComponentModel.DataAnnotations;

namespace E_Commerce_App.Data.DTO
{
    public class LoginDto
    {
        [Required]
        public string UserName { get; set; }
        [Required]
        public string Password { get; set; }
    }
}
