<%@ Page Title="Account Mapping"
    Language="C#"
    MasterPageFile="~/Site.Master"
    AutoEventWireup="true"
    CodeBehind="AccountMapping.aspx.cs"
    Inherits="SalesReport.Web.AccountMapping" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">

    <div class="container-fluid">

        <h3>Account Structure</h3>

        <div class="card">
            <div class="card-body">

                <div id="accountMappingTreeView"></div>

            </div>
        </div>

    </div>

    <script src="js/account-mapping.js"></script>

</asp:Content>
