using SalesReport.BusinessLogic.Services;
using System.Web.Http;

namespace SalesReport.Web.Controllers
{
    public class OutstandingInvoicesController : ApiController
    {
        private readonly OutstandingInvoiceService service;

        public OutstandingInvoicesController()
        {
            service = new OutstandingInvoiceService();
        }

        [HttpGet]
        [Route("api/outstandinginvoices")]
        public IHttpActionResult GetOutstandingInvoices()
        {
            var invoices = service.GetOutstandingInvoices();
            return Ok(invoices);
        }
    }
}