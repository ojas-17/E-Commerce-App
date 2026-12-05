using E_Commerce_App.Data.Model;

namespace E_Commerce_App.Data.DTO
{
    public class OrderDto
    {
        public int TotalPrice { get; set; }
        public Address Address { get; set; }
        public List<OrderItemDto> OrderItems { get; set; }

    }
}
