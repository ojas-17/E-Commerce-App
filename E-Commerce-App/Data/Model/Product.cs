using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace E_Commerce_App.Data.Model
{
    public class Product
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string ImageUrl { get; set; }
        public ProductCategory CategoryValue { get; set; }
        public string Category => Enum.GetName(typeof(ProductCategory), CategoryValue);
        public int Price { get; set; }
        public int Quantity { get; set; }
        public string VendorId { get; set; }
        [ForeignKey(nameof(Product.VendorId))]
        public User Vendor { get; set; }
    }

    public enum ProductCategory
    {
        //Electronics,
        //Clothing,
        //Food,
        //Furniture


        beauty,
        fragrances,
        furniture,
        groceries,
        home_decoration,
        kitchen_accessories,
        laptops,
        mens_shirts,
        mens_shoes,
        mens_watches,
        mobile_accessories,
        motorcycle,
        skin_care,
        smartphones,
        sports_accessories,
        sunglasses,
        tablets,
        tops,
        vehicle,
        womens_bags,
        womens_dresses,
        womens_jewellery,
        womens_shoes,
        womens_watches
    }
}
