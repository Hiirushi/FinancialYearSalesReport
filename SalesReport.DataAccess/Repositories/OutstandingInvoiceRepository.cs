using SalesReport.Models;
using Microsoft.Data.SqlClient;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;

namespace SalesReport.DataAccess.Repositories
{
    public class OutstandingInvoiceRepository
    {
        private readonly string connectionString =
            ConfigurationManager.ConnectionStrings["TestDBConnection"].ConnectionString;

        public List<OutstandingInvoice> GetOutstandingInvoices()
        {
            var invoices = new List<OutstandingInvoice>();

            using (SqlConnection connection = new SqlConnection(connectionString))
            using (SqlCommand command = new SqlCommand("usp_GetOutstandingInvoices", connection))
            {
                command.CommandType = CommandType.StoredProcedure;

                connection.Open();

                using (SqlDataReader reader = command.ExecuteReader())
                { 
                    while (reader.Read())
                    {
                        invoices.Add(new OutstandingInvoice
                        {
                            SalesPerson = reader["SalesPerson"].ToString(),
                            ClientCode = reader["ClientCode"].ToString(),
                            Customer = reader["Customer"].ToString(),
                            InvoiceNumber = reader["InvoiceNumber"].ToString(),

                            InvoiceDate = Convert.ToDateTime(reader["InvoiceDate"]),
                            DueDate = Convert.ToDateTime(reader["DueDate"]),

                            Owed = Convert.ToDecimal(reader["Owed"]),
                            CurrentBalance = Convert.ToDecimal(reader["CurrentBalance"])
                        });
                    }
                }
            }
            return invoices;
        }
    }
}
