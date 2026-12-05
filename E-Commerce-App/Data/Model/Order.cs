using System.ComponentModel.DataAnnotations.Schema;

namespace E_Commerce_App.Data.Model
{
    public class Order
    {
        public int Id { get; set; }
        public DateTime OrderDate { get; set; }
        public int TotalPrice { get; set; }
        public Address Address { get; set; }

        public string UserId { get; set; }
        [ForeignKey(nameof(Order.UserId))]
        User User { get; set; }

        public ICollection<OrderItem> OrderItems { get; set; }

    }
}
