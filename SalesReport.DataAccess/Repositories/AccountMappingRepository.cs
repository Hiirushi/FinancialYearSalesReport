
using SalesReport.Models;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;

namespace SalesReport.DataAccess.Repositories
{
    public class AccountMappingRepository
    {
        private readonly string connectionString;

        public AccountMappingRepository()
        {
            connectionString = ConfigurationManager
                .ConnectionStrings["TestDBConnection"]
                .ConnectionString;
        }

        public List<AccountMappingModel> GetAccountMappingRecords(
    int? financialYear = null)
        {
            using (SalesReportDataDataContext db =
                   new SalesReportDataDataContext(connectionString))
            {
                var records = db.usp_GetAccountMappingRecords(
                    financialYear
                );

                return records.Select(x => new AccountMappingModel
                {
                    HeaderID = x.HeaderID,
                    ReportKey = x.ReportKey,
                    DetailID = x.DetailID,
                    ParentID = x.ParentID,
                    DisplayParentID = x.DisplayParentID,
                    AccountNumber = x.AccountNumber,
                    AccountName = x.AccountName,
                    DisplayOrder = x.DisplayOrder

                }).ToList();
            }
        }

    }
}
