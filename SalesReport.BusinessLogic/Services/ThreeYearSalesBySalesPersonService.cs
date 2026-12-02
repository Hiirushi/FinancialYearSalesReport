
using System.Collections.Generic;
using SalesReport.DataAccess.Repositories;
using SalesReport.Models;

namespace SalesReport.BusinessLogic.Services
{
    public class ThreeYearSalesBySalesPersonService
    {
        private readonly ThreeYearSalesBySalesPersonRepository repository;

        public ThreeYearSalesBySalesPersonService()
        {
            repository = new ThreeYearSalesBySalesPersonRepository();
        }

        public List<ThreeYearSalesBySalesPersonModel> GetThreeYearSalesBySalesPerson(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            return repository.GetThreeYearSalesBySalesPerson(
                financialYear,
                financialMonth,
                selectionType);
        }
    }
}
