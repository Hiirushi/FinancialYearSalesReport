<%@ Page Title="Sales Analytics Dashboard"
    Language="C#"
    MasterPageFile="~/Site.Master"
    AutoEventWireup="true"
    CodeBehind="SalesDashboard.aspx.cs"
    Inherits="SalesReport.Web.SalesDashboard" %>

<asp:Content ID="DashboardContent"
    ContentPlaceHolderID="MainContent"
    runat="server">

    <div class="container-fluid">

        <!-- Dashboard Title -->
        <div class="mb-4">
            <h2>Sales Analytics Dashboard</h2>
        </div>

        <!-- Dashboard Filters -->
        <div class="card dashboard-filter-card">
            <div class="card-body">
                <div class="dashboard-filter-row">

                    <div class="filter-item">
                        <label for="financialYear">Financial Year</label>
                        <input id="financialYear" />
                    </div>

                    <div class="filter-item">
                        <label for="financialMonth">Month</label>
                        <input id="financialMonth" />
                    </div>

                    <div class="filter-item">
                        <label for="selectionType">Selection Type</label>
                        <input id="selectionType" />
                    </div>

                </div>
            </div>
        </div>

        <!-- Customer Sales & Gross Profit -->
        <div class="row mb-4">
            <div class="col-12">
                <div class="card">
                    <div class="card-body">
                        <!-- Section Title and Controls -->
                        <div class="dashboard-section-header">

                            <h4>Customer Sales &amp; Gross Profit</h4>

                            <div class="chart-toolbar"
                                data-chart="customerSalesChart">

                                <button type="button" class="chart-print" title="Print">
                                    <i class="bi bi-printer"></i>
                                </button>

                                <button type="button" class="chart-settings" title="Settings">
                                    <i class="bi bi-gear"></i>
                                </button>

                                <!-- Settings Panel -->
                                <div class="chart-settings-panel">

                                    <label>
                                        <input type="checkbox"
                                            class="show-legend"
                                            checked />
                                        Show Legend
                                   
                                    </label>

                                    <label>
                                        <input type="checkbox"
                                            class="show-labels" />
                                        Show Data Labels
                                   
                                    </label>

                                    <label>
                                        <input type="checkbox"
                                            class="show-gridlines" />
                                        Show Gridlines
                                   
                                    </label>

                                </div>

                            </div>

                        </div>

                        <div class="chart-scroll-container">
                            <div id="customerSalesChart"
                                class="dashboard-chart">
                            </div>
                        </div>

                    </div>
                </div>

            </div>

        </div>


        <!-- Sales Person Charts -->
        <div class="row mb-4">


            <!-- Sales by Sales Person -->
            <div class="col-md-6 mb-3">
                <div class="card h-100">
                    <div class="card-body">

                        <!-- Section Title and Controls -->
                        <div class="dashboard-section-header">

                            <h4>Sales by Sales Person</h4>

                            <div class="chart-toolbar"
                                data-chart="salesPersonChart">

                                <button type="button" class="chart-print" title="Print">
                                    <i class="bi bi-printer"></i>
                                </button>

                                <button type="button" class="chart-settings" title="Settings">
                                    <i class="bi bi-gear"></i>
                                </button>

                                <!-- Settings Panel -->
                                <div class="chart-settings-panel">

                                    <label>
                                        <input type="checkbox"
                                            class="show-legend"
                                            checked />
                                        Show Legend
                                   
                                    </label>

                                    <label>
                                        <input type="checkbox"
                                            class="show-labels" />
                                        Show Data Labels
                                   
                                    </label>

                                </div>

                            </div>

                        </div>

                        <div class="chart-scroll-container">
                            <div id="salesPersonChart"
                                class="dashboard-chart">
                            </div>
                        </div>

                    </div>
                </div>

            </div>


            <!-- 3 Yr Sales by Sales Person -->
            <div class="col-md-6 mb-3">

                <div class="card h-100">
                    <div class="card-body">

                        <!-- Section Title and Controls -->
                        <div class="dashboard-section-header">

                            <h4>3 Yr Sales by Sales Person</h4>

                            <div class="chart-toolbar"
                                data-chart="threeYearSalesChart">

                                <button type="button" class="chart-print" title="Print">
                                    <i class="bi bi-printer"></i>
                                </button>

                                <button type="button" class="chart-settings" title="Settings">
                                    <i class="bi bi-gear"></i>
                                </button>

                                <!-- Settings Panel -->
                                <div class="chart-settings-panel">

                                    <label>
                                        <input type="checkbox"
                                            class="show-legend"
                                            checked />
                                        Show Legend
                                   
                                    </label>

                                    <label>
                                        <input type="checkbox"
                                            class="show-labels" />
                                        Show Data Labels
                                   
                                    </label>

                                    <label>
                                        <input type="checkbox"
                                            class="show-gridlines" />
                                        Show Gridlines
                                   
                                    </label>

                                </div>

                            </div>

                        </div>

                        <div class="chart-scroll-container">
                            <div id="threeYearSalesChart"
                                class="dashboard-chart">
                            </div>
                        </div>

                    </div>
                </div>

            </div>

        </div>


        <!-- Top Ten Customers -->
        <div class="row mb-4">
            <div class="col-12">
                <div class="card">
                    <div class="card-body">

                        <!-- Section Title and Controls -->
                        <div class="dashboard-section-header">

                            <h4>Top Ten Customers</h4>

                            <div class="grid-toolbar">

                                <button type="button" class="grid-print" title="Print">
                                    <i class="bi bi-printer"></i>
                                </button>

                                <button type="button" class="grid-settings" title="Settings">
                                    <i class="bi bi-gear"></i>
                                </button>

                                <!-- Grid Settings Panel -->
                                <div class="grid-settings-panel">

                                    <label>
                                        <input type="checkbox"
                                            class="grid-show-sales"
                                            checked />
                                        Show Sales
                                   
                                    </label>

                                    <label>
                                        <input type="checkbox"
                                            class="grid-show-profit"
                                            checked />
                                        Show Gross Profit
                                   
                                    </label>

                                    <label>
                                        <input type="checkbox"
                                            class="grid-show-percentage"
                                            checked />
                                        Show Gross Profit (%)
                                   
                                    </label>

                                </div>

                            </div>

                        </div>

                        <div id="topTenCustomersGrid"></div>

                    </div>
                </div>

            </div>

        </div>

    </div>

    <script src="js/SalesDashboard.js"></script>

</asp:Content>
