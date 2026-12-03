
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using SalesReport.Models;

namespace SalesReport.DataAccess.Repositories
{
    public class SalesBySalesPersonRepository
    {
        private readonly string connectionString =
            ConfigurationManager.ConnectionStrings["TestDBConnection"].ConnectionString;

        public List<SalesBySalesPersonModel> GetSalesBySalesPerson(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            using (var db = new SalesReportDataDataContext(connectionString))
            {
                var result = db.usp_GetSalesBySalesPerson(
                    financialYear,
                    financialMonth,
                    selectionType);

                return result.Select(x => new SalesBySalesPersonModel
                {
                    SalesPerson = x.SalesPerson,
                    Sales = x.Sales ?? 0,
                    SalesPercentage = x.SalesPercentage ?? 0
                }).ToList();
            }
        }
    }
}
