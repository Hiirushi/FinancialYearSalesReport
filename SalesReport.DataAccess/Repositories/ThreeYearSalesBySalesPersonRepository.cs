
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using SalesReport.Models;

namespace SalesReport.DataAccess.Repositories
{
    public class ThreeYearSalesBySalesPersonRepository
    {
        private readonly string connectionString =
            ConfigurationManager.ConnectionStrings["TestDBConnection"].ConnectionString;

        public List<ThreeYearSalesBySalesPersonModel> GetThreeYearSalesBySalesPerson(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            using (var db = new SalesReportDataDataContext(connectionString))
            {
                var result = db.usp_GetThreeYearSalesBySalesPerson(
                    financialYear,
                    financialMonth,
                    selectionType);

                return result.Select(x => new ThreeYearSalesBySalesPersonModel
                {
                    SalesPerson = x.SalesPerson,
                    SalesYear1 = x.SalesYear1 ?? 0,
                    SalesYear2 = x.SalesYear2 ?? 0,
                    SalesYear3 = x.SalesYear3 ?? 0
                }).ToList();
            }
        }
    }
}
