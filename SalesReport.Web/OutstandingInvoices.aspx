<%@ Page Title="" Language="C#" 
    MasterPageFile="~/Site.Master" 
    AutoEventWireup="true" 
    CodeBehind="OutstandingInvoices.aspx.cs" 
    Inherits="SalesReport.Web.OutstandingInvoices" %>

<asp:Content ID="BodyContent" 
    ContentPlaceHolderID="MainContent" 
    runat="server">

    <div class="container-fluid p-4">

        <div class="mb-4">
            <h2>Outstanding Invoices</h2>
        </div>

        <div id="outstandingInvoicesGrid"></div>

    </div>

    <script src="js/outstanding-invoices.js"></script>

</asp:Content>
