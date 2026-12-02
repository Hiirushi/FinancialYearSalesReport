using System.Collections.Generic;
using System.Configuration;
using System.Data;
using Microsoft.Data.SqlClient;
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
            var result = new List<ThreeYearSalesBySalesPersonModel>();

            using (var connection = new SqlConnection(connectionString))
            using (var command = new SqlCommand("usp_GetThreeYearSalesBySalesPerson", connection))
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
                        result.Add(new ThreeYearSalesBySalesPersonModel
                        {
                            SalesPerson = reader["SalesPerson"].ToString(),
                            SalesYear1 = (decimal)reader["SalesYear1"],
                            SalesYear2 = (decimal)reader["SalesYear2"],
                            SalesYear3 = (decimal)reader["SalesYear3"]
                        });
                    }
                }
            }

            return result;
        }
    }
}
