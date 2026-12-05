using System.ComponentModel.DataAnnotations.Schema;

namespace E_Commerce_App.Data.Model
{
    public class OrderItem
    {
        public int Id { get; set; }

        public int ProductId { get; set; }
        [ForeignKey(nameof(OrderItem.ProductId))]
        public Product Product { get; set; }
        public int Quantity { get; set; }
        public int Price { get; set; }

        public int OrderId { get; set; }
        [ForeignKey(nameof(OrderItem.OrderId))]
        public Order Order { get; set; }
    }
}
