using System.Collections.Generic;
using Microsoft.Data.SqlClient;
using System.Configuration;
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
            var result = new List<CustomerSalesGrossProfitModel>();

            using (var connection = new SqlConnection(connectionString))
            using (var command = new SqlCommand(
                "usp_GetCustomerSalesGrossProfit", connection))
            {
                command.CommandType = System.Data.CommandType.StoredProcedure;

                command.Parameters.AddWithValue("@FinancialYear", financialYear);
                command.Parameters.AddWithValue("@FinancialMonth", financialMonth);
                command.Parameters.AddWithValue("@SelectionType", selectionType);

                connection.Open();

                using (var reader = command.ExecuteReader())
                {
                    while (reader.Read())
                    {
                        result.Add(new CustomerSalesGrossProfitModel
                        {
                            SalesPerson = reader["SalesPerson"].ToString(),
                            Sales = (decimal)reader["Sales"],
                            GrossProfit = (decimal)reader["GrossProfit"],
                            GrossProfitPercentage = (decimal)reader["GrossProfitPercentage"]
                        });
                    }
                }
            }

            return result;
        }
    }
}
