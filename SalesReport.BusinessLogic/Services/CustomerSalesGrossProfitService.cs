using System.Collections.Generic;
using SalesReport.DataAccess.Repositories;
using SalesReport.Models;

namespace SalesReport.BusinessLogic.Services
{
    public class CustomerSalesGrossProfitService
    {
        private readonly CustomerSalesGrossProfitRepository repository;

        public CustomerSalesGrossProfitService()
        {
            repository = new CustomerSalesGrossProfitRepository();
        }

        public List<CustomerSalesGrossProfitModel> GetCustomerSalesGrossProfit(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            return repository.GetCustomerSalesGrossProfit(
                financialYear,
                financialMonth,
                selectionType);
        }
    }
}
