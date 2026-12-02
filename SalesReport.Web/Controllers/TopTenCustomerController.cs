using System.Web.Http;
using SalesReport.BusinessLogic.Services;

namespace SalesReport.Web.Controllers
{
    [RoutePrefix("api/TopTenCustomers")]
    public class TopTenCustomerController : ApiController
    {
        private readonly TopTenCustomerService service;

        public TopTenCustomerController()
        {
            service = new TopTenCustomerService();
        }

        [HttpGet]
        [Route("")]
        public IHttpActionResult Get(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            var data = service.GetTopTenCustomers(
                financialYear,
                financialMonth,
                selectionType);

            return Ok(data);
        }
    }
}
