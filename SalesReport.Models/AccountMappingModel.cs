using System.Collections.Generic;

namespace SalesReport.Models
{
    public class AccountMappingModel
    {
        public int HeaderID { get; set; }

        public string ReportKey { get; set; }

        public int DetailID { get; set; }

        public int? ParentID { get; set; }

        public int DisplayParentID { get; set; }

        public string AccountNumber { get; set; }

        public string AccountName { get; set; }

        public int? DisplayOrder { get; set; }

        public string DisplayText
        {
            get
            {
                return AccountNumber + " - " + AccountName;
            }
        }

        public List<AccountMappingModel> Items { get; set; }
    }
}