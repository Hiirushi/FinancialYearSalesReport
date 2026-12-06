using SalesReport.DataAccess.Repositories;
using SalesReport.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace SalesReport.BusinessLogic.Services
{
    public class AccountMappingService
    {
        private readonly AccountMappingRepository repository;

        public AccountMappingService()
        {
            repository = new AccountMappingRepository();
        }

        public List<AccountMappingModel> GetAccountMappingRecords(
            int? financialYear = null)
        {
            var records = repository.GetAccountMappingRecords(
                financialYear
            );

            // Initialize child collections for all accounts
            foreach (var account in records)
            {
                account.Items = new List<AccountMappingModel>();
            }

            var rootAccounts = new List<AccountMappingModel>();

            // Group records by their account mapping header
            foreach (var headerGroup in records.GroupBy(x => x.HeaderID))
            {
                var accountDictionary = headerGroup.ToDictionary(
                    x => x.DetailID
                );

                // Build parent-child relationships
                foreach (var account in headerGroup)
                {
                    if (accountDictionary.TryGetValue(
                        account.DisplayParentID,
                        out var parent))
                    {
                        parent.Items.Add(account);
                    }
                    else
                    {
                        // Records without a matching parent become root accounts
                        rootAccounts.Add(account);
                    }
                }
            }

            // Sort the hierarchy
            SortAccounts(rootAccounts);

            return rootAccounts;
        }

        // Sort accounts by DisplayOrder
        // Accounts without parents are displayed at the end
        private void SortAccounts(List<AccountMappingModel> accounts)
        {
            accounts.Sort((a, b) =>
            {
                // Check whether each account has child accounts
                bool aHasChildren = a.Items.Any();
                bool bHasChildren = b.Items.Any();

                // Accounts without children come last
                int comparison = bHasChildren.CompareTo(aHasChildren);

                if (comparison != 0)
                {
                    return comparison;
                }

                // Maintain DisplayOrder
                return Nullable.Compare(a.DisplayOrder, b.DisplayOrder);
            });

            // Sort child accounts recursively
            foreach (var account in accounts)
            {
                SortAccounts(account.Items);
            }
        }
    }
}