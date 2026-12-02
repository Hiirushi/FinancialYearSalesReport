using System.Collections.Generic;
using System.Configuration;
using System.Data;
using Microsoft.Data.SqlClient;
using SalesReport.Models;

namespace SalesReport.DataAccess.Repositories
{
    public class TopTenCustomerRepository
    {
        private readonly string connectionString =
            ConfigurationManager.ConnectionStrings["TestDBConnection"].ConnectionString;

        public List<TopTenCustomerModel> GetTopTenCustomers(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            var result = new List<TopTenCustomerModel>();

            using (var connection = new SqlConnection(connectionString))
            using (var command = new SqlCommand("usp_GetTopTenCustomers", connection))
            {
                command.CommandType = CommandType.StoredProcedure;

                command.Parameters.AddWithValue("@FinancialYear", financialYear);
                command.Parameters.AddWithValue("@FinancialMonth", financialMonth);
                command.Parameters.AddWithValue("@SelectionType", selectionType);

                connection.Open();

                using (var reader = command.ExecuteReader())
                {
                    while (reader.Read())
                    {
                        result.Add(new TopTenCustomerModel
                        {
                            CustomerName = reader["CustomerName"].ToString(),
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
