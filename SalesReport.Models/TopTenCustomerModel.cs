
namespace SalesReport.Models
{
    public class TopTenCustomerModel
    {
        public string CustomerName { get; set; }

        public decimal Sales { get; set; }

        public decimal GrossProfit { get; set; }

        public decimal GrossProfitPercentage { get; set; }
    }
}
