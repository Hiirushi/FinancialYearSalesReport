using System.Web.Http;
using SalesReport.BusinessLogic.Services;

namespace SalesReport.Web.Controllers
{
    [RoutePrefix("api/ThreeYearSalesBySalesPerson")]
    public class ThreeYearSalesBySalesPersonController : ApiController
    {
        private readonly ThreeYearSalesBySalesPersonService service;

        public ThreeYearSalesBySalesPersonController()
        {
            service = new ThreeYearSalesBySalesPersonService();
        }

        [HttpGet]
        [Route("")]
        public IHttpActionResult Get(
            int financialYear,
            int financialMonth,
            string selectionType)
        {
            var data = service.GetThreeYearSalesBySalesPerson(
                financialYear,
                financialMonth,
                selectionType);

            return Ok(data);
        }
    }
}
