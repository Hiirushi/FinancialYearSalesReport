using System;

namespace SalesReport.Models
{
    public class OutstandingInvoice
    {
        public string SalesPerson { get; set; }
        public string ClientCode { get; set; }
        public string Customer { get; set; }
        public string InvoiceNumber { get; set; }
        public DateTime InvoiceDate { get; set; }
        public DateTime DueDate { get; set; }
        public decimal Owed { get; set; }
        public decimal CurrentBalance { get; set; }
    }
}
