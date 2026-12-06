using SalesReport.BusinessLogic.Services;
using System.Web.Http;

namespace SalesReport.Web.Controllers
{
    [RoutePrefix("api/AccountMapping")]
    public class AccountMappingController : ApiController
    {
        private readonly AccountMappingService service;

        public AccountMappingController()
        {
            service = new AccountMappingService();
        }

        [HttpGet]
        [Route("")]
        public IHttpActionResult GetAccountMappingRecords(
            int? financialYear = null)
        {
            var records = service.GetAccountMappingRecords(
                financialYear
            );

            return Ok(records);
        }
    }
}