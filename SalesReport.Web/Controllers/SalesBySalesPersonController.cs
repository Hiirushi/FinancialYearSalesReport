using System.Web.Http;
using SalesReport.BusinessLogic.Services;

namespace SalesReport.Web.Controllers
{
    [RoutePrefix("api/SalesBySalesPerson")]
    public class SalesBySalesPersonController : ApiController
    {
        private readonly SalesBySalesPersonService service;

        public SalesBySalesPersonController()
        {
            service = new SalesBySalesPersonService();
        }

        [HttpGet]
        [Route("")]
        public IHttpActionResult Get(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            var data = service.GetSalesBySalesPerson(
                financialYear,
                financialMonth,
                selectionType);

            return Ok(data);
        }
    }
}
