using System.Web.Http;
using SalesReport.BusinessLogic.Services;

namespace SalesReport.Web.Controllers
{
    [RoutePrefix("api/CustomerSalesGrossProfit")]
    public class CustomerSalesGrossProfitController : ApiController
    {
        private readonly CustomerSalesGrossProfitService service;

        public CustomerSalesGrossProfitController()
        {
            service = new CustomerSalesGrossProfitService();
        }

        [HttpGet]
        [Route("")]
        public IHttpActionResult Get(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            var data = service.GetCustomerSalesGrossProfit(
                financialYear,
                financialMonth,
                selectionType);

            return Ok(data);
        }
    }
}
