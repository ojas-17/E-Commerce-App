using E_Commerce_App.Data.Model;

namespace E_Commerce_App.Data.DTO
{
    public class ProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string ImageUrl { get; set; }
        public ProductCategory CategoryValue { get; set; }
        public string Category => Enum.GetName(typeof(ProductCategory), CategoryValue);
        public int Price { get; set; }
        public int Quantity { get; set; }
        public string VendorId { get; set; }
        public ResponseUserDTO Vendor { get; set; }
    }
}
