
namespace SalesReport.Models
{
    public class CustomerSalesGrossProfitModel
    {
        public string SalesPerson { get; set; }

        public decimal Sales { get; set; }

        public decimal GrossProfit { get; set; }

        public decimal GrossProfitPercentage { get; set; }
    }
}
