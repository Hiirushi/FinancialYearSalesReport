using System.Collections.Generic;
using SalesReport.DataAccess.Repositories;
using SalesReport.Models;

namespace SalesReport.BusinessLogic.Services
{
    public class TopTenCustomerService
    {
        private readonly TopTenCustomerRepository repository;

        public TopTenCustomerService()
        {
            repository = new TopTenCustomerRepository();
        }

        public List<TopTenCustomerModel> GetTopTenCustomers(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            return repository.GetTopTenCustomers(
                financialYear,
                financialMonth,
                selectionType);
        }
    }
}
