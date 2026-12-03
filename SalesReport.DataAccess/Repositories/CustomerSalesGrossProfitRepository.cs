
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using SalesReport.Models;

namespace SalesReport.DataAccess.Repositories
{
    public class CustomerSalesGrossProfitRepository
    {
        private readonly string connectionString =
            ConfigurationManager.ConnectionStrings["TestDBConnection"].ConnectionString;

        public List<CustomerSalesGrossProfitModel> GetCustomerSalesGrossProfit(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            using (var db = new SalesReportDataDataContext(connectionString))
            {
                var result = db.usp_GetCustomerSalesGrossProfit(
                    financialYear,
                    financialMonth,
                    selectionType);

                return result.Select(x => new CustomerSalesGrossProfitModel
                {
                    SalesPerson = x.SalesPerson,
                    Sales = x.Sales ?? 0,
                    GrossProfit = x.GrossProfit ?? 0,
                    GrossProfitPercentage = x.GrossProfitPercentage ?? 0
                }).ToList();
            }
        }
    }
}
