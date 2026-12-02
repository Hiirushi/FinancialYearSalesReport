using System.Collections.Generic;
using SalesReport.DataAccess.Repositories;
using SalesReport.Models;

namespace SalesReport.BusinessLogic.Services
{
    public class SalesBySalesPersonService
    {
        private readonly SalesBySalesPersonRepository repository;

        public SalesBySalesPersonService()
        {
            repository = new SalesBySalesPersonRepository();
        }

        public List<SalesBySalesPersonModel> GetSalesBySalesPerson(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            return repository.GetSalesBySalesPerson(
                financialYear,
                financialMonth,
                selectionType);
        }
    }
}
