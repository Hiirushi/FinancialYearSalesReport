
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using Microsoft.Data.SqlClient;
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
            var result = new List<SalesBySalesPersonModel>();

            using (var connection = new SqlConnection(connectionString))
            using (var command = new SqlCommand("usp_GetSalesBySalesPerson", connection))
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
                        result.Add(new SalesBySalesPersonModel
                        {
                            SalesPerson = reader["SalesPerson"].ToString(),
                            Sales = (decimal)reader["Sales"],
                            SalesPercentage = (decimal)reader["SalesPercentage"]
                        });
                    }
                }
            }

            return result;
        }
    }
}
