using E_Commerce_App.Data.Model;

namespace E_Commerce_App.Data.DTO
{
    public class CreateProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string ImageUrl { get; set; }
        public string Category { get; set; }
        public int Price { get; set; }
        public int Quantity { get; set; }
    }
}
