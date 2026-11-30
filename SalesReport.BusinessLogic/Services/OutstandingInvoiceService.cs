using SalesReport.DataAccess.Repositories;
using SalesReport.Models;
using System.Collections.Generic;

namespace SalesReport.BusinessLogic.Services
{
    public class OutstandingInvoiceService
    {
        private readonly OutstandingInvoiceRepository repository;

        public OutstandingInvoiceService()
        {
            repository = new OutstandingInvoiceRepository();
        }

        public List<OutstandingInvoice> GetOutstandingInvoices()
        {
            return repository.GetOutstandingInvoices();
        }
    }
}
