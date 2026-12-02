// Resize all dashboard charts
function resizeDashboardCharts() {

    $(".dashboard-chart").each(function () {

        var chart = $(this).data("kendoChart");

        if (chart) {
            chart.resize(); //recalculate the chart's dimensions
        }

    });

}

// Document Ready
$(document).ready(function () {

    // Resize charts when browser window changes size
    $(window).on("resize", function () {
        resizeDashboardCharts();
    });

    // Financial Year dropdown
    $("#financialYear").kendoDropDownList({
        dataSource: [2017, 2018, 2019],
        value: 2019
    });


    // Financial Month dropdown
    $("#financialMonth").kendoDropDownList({
        dataSource: [
            { text: "July", value: 1 },
            { text: "August", value: 2 },
            { text: "September", value: 3 },
            { text: "October", value: 4 },
            { text: "November", value: 5 },
            { text: "December", value: 6 },
            { text: "January", value: 7 },
            { text: "February", value: 8 },
            { text: "March", value: 9 },
            { text: "April", value: 10 },
            { text: "May", value: 11 },
            { text: "June", value: 12 }
        ],
        dataTextField: "text",
        dataValueField: "value",
        value: 5
    });


    // Selection dropdown
    $("#selectionType").kendoDropDownList({
        dataSource: [
            { text: "Month", value: "MONTH" },
            { text: "Year to Date", value: "YTD" }
        ],
        dataTextField: "text",
        dataValueField: "value",
        value: "YTD"
    });


    // Initialize dashboard sections
    loadCustomerSalesChart();
    loadSalesPersonChart();
    loadThreeYearSalesChart();
    loadTopTenCustomersGrid();


    // Filter change events
    $("#financialYear").data("kendoDropDownList").bind("change", refreshDashboard);
    $("#financialMonth").data("kendoDropDownList").bind("change", refreshDashboard);
    $("#selectionType").data("kendoDropDownList").bind("change", refreshDashboard);


    // CHART SETTINGS

    // Show or hide chart settings
    $(document).on("click", ".chart-settings", function () {

        var panel = $(this).siblings(".chart-settings-panel");

        $(".chart-settings-panel").not(panel).hide(); //close the other chart setting panels
        $(".grid-settings-panel").hide(); //close the grid settings panel

        panel.toggle();

    });


    // Apply chart settings
    $(document).on("change", ".chart-settings-panel input", function () {

        var toolbar = $(this).closest(".chart-toolbar");
        var chartId = toolbar.data("chart");
        var chart = $("#" + chartId).data("kendoChart");

        if (!chart) {
            return;
        }

        //checks the status of each checkbox
        var showLegend = toolbar.find(".show-legend").is(":checked");
        var showLabels = toolbar.find(".show-labels").is(":checked");
        var showGridlines = toolbar.find(".show-gridlines").is(":checked");


        // Get existing series configuration
        var updatedSeries = (chart.options.series || []).map(function (series) {

            return $.extend(true, {}, series, {
                labels: $.extend(
                    {},
                    series.labels || {},
                    {
                        visible: showLabels
                    }
                )
            });

        });

        // Update chart settings without changing the original chart type
        chart.setOptions({

            series: updatedSeries,

            seriesDefaults: {
                labels: {
                    visible: showLabels
                }
            },

            legend: {
                visible: showLegend
            },

            categoryAxis: {
                majorGridLines: {
                    visible: showGridlines
                }
            },

            valueAxis: {
                majorGridLines: {
                    visible: showGridlines
                }
            }

        });

    });


    // GRID SETTINGS
    // Show or hide grid settings
    $(document).on("click", ".grid-settings", function () {

        var panel = $(this).siblings(".grid-settings-panel");

        $(".grid-settings-panel").not(panel).hide();
        $(".chart-settings-panel").hide();

        panel.toggle();

    });

    // Show or hide grid columns
    $(document).on("change", ".grid-settings-panel input", function () {

        var grid = $("#topTenCustomersGrid").data("kendoGrid");

        if (!grid) {
            return;
        }

        var field = "";

        if ($(this).hasClass("grid-show-sales")) {
            field = "Sales";
        }
        else if ($(this).hasClass("grid-show-profit")) {
            field = "GrossProfit";
        }
        else if ($(this).hasClass("grid-show-percentage")) {
            field = "GrossProfitPercentage";
        }

        if (!field) {
            return;
        }

        if (this.checked) {
            grid.showColumn(field);
        }
        else {
            grid.hideColumn(field);
        }

    });

    // Export selected chart as PDF
    $(document).on("click", ".chart-print", function () {

        var toolbar = $(this).closest(".chart-toolbar");
        var chartId = toolbar.data("chart");

        var chartElement = $("#" + chartId);
        var chart = chartElement.data("kendoChart");

        if (!chart) {
            return;
        }

        // Keep the original chart dimensions
        var originalStyle = chartElement.attr("style");

        // Make the first chart smaller for PDF export
        if (chartId === "customerSalesChart") {

            chartElement.css({
                width: "650px",
                height: "380px"
            });

            chart.resize();
        }

        // Export the chart
        var pdfPromise = chart.saveAsPDF();

        // Restore the original dimensions after exporting
        if (chartId === "customerSalesChart") {

            pdfPromise.then(
                function () {
                    restoreChartSize();
                }
            );

            function restoreChartSize() {

                if (originalStyle) {
                    chartElement.attr("style", originalStyle);
                } else {
                    chartElement.removeAttr("style");
                }

                chart.resize();
            }
        }

    });


    // Export Top Ten Customers Grid as PDF
    $(document).on("click", ".grid-print", function () {

        var grid = $("#topTenCustomersGrid").data("kendoGrid");

        if (!grid) {
            console.error("Top Ten Customers grid not found.");
            return;
        }

        grid.saveAsPDF().then(
            function () {
                console.log("Grid PDF export completed.");
            },
            function (error) {
                console.error("Grid PDF export failed:", error);
            }
        );

    });


    // Close settings panels when clicking outside
    $(document).on("click", function (e) { //clicks on anywhere on the document

        if (!$(e.target).closest(
            ".chart-toolbar, .grid-toolbar"
        ).length) {

            $(".chart-settings-panel, .grid-settings-panel").hide();

        }

    });

});

// FILTER FUNCTIONS
// ==========================================
// Get current filter values
function getDashboardFilters() {

    return {
        financialYear: $("#financialYear").data("kendoDropDownList").value(),
        financialMonth: $("#financialMonth").data("kendoDropDownList").value(),
        selectionType: $("#selectionType").data("kendoDropDownList").value()
    };

}


// Refresh all dashboard sections
function refreshDashboard() {

    // Refresh Customer Sales & Gross Profit
    var customerSalesChart = $("#customerSalesChart").data("kendoChart");

    if (customerSalesChart) {

        customerSalesChart.dataSource.read(); //reloads the data from its API

        customerSalesChart.setOptions({
            title: {
                text: "Customer Sales & Gross Profit - " + getSelectedMonthYear(),
                align: "center"
            }
        });

    }

    // Refresh Sales by Sales Person
    var salesPersonChart = $("#salesPersonChart").data("kendoChart");

    if (salesPersonChart) {

        salesPersonChart.dataSource.read();

        salesPersonChart.setOptions({
            title: {
                text: "Sales by Sales Person - " + getSelectedMonthYear(),
                align: "center"
            }
        });

    }

    // Refresh Three Year Sales by Sales Person
    loadThreeYearSalesChart();

    // Refresh Top Ten Customers
    var topTenGrid = $("#topTenCustomersGrid").data("kendoGrid");

    if (topTenGrid) {

        topTenGrid.dataSource.read();

        $("#topTenCustomersGrid")
            .find(".dashboard-grid-title")
            .text("Top Ten Customers - " + getSelectedMonthYear());
    }

    // Resize charts
    resizeDashboardCharts();

}

// Get selected calendar month, year and selection type for title
function getSelectedMonthYear() {

    var filters = getDashboardFilters();

    var months = [
        "July", "August", "September", "October",
        "November", "December", "January", "February",
        "March", "April", "May", "June"
    ];

    var monthName = months[filters.financialMonth - 1]; //july = 1

    var calendarYear = filters.financialMonth <= 6
        ? filters.financialYear - 1
        : filters.financialYear;

    return monthName + ", " + calendarYear + " (" + filters.selectionType + ")";
}

// CUSTOMER SALES & GROSS PROFIT CHART
// ==========================================
function loadCustomerSalesChart() {

    $("#customerSalesChart").kendoChart({

        dataSource: {
            transport: {
                read: {
                    url: "/api/CustomerSalesGrossProfit",
                    dataType: "json",
                    data: getDashboardFilters // parameters
                }
            }
        },

        title: {
            text: "Customer Sales & Gross Profit - " + getSelectedMonthYear(),
            align: "center"
        },

        legend: {
            position: "bottom"
        },

        seriesDefaults: {
            type: "column" //chart type
        },

        series: [
            {
                field: "Sales",
                name: "Sales",
                color: "#e53935"
            },
            {
                field: "GrossProfit",
                name: "Gross Profit",
                color: "#2e9d50"
            }
        ],

        pdf: {
            fileName: "CustomerSalesGrossProfit.pdf",
            paperSize: "A4",
            landscape: true,
            margin: "10mm",
            autoPrint: true
        },

        // Horizontal axis
        categoryAxis: {
            field: "SalesPerson",
            labels: {
                rotation: -45
            },
            majorGridLines: {
                visible: false
            }
        },

        // Vertical axis
        valueAxis: {
            labels: {
                format: "N0" //numeric values without decimal places and with thousand separators
            },
            title: {
                text: "$"
            }
        },

        tooltip: {
            visible: true,
            format: "{0:N2}" //formats the value with two decimal places
        },

        height: 400

    });

    resizeDashboardCharts();

}

// SALES BY SALES PERSON - PIE CHART
// ==========================================
function loadSalesPersonChart() {

    $("#salesPersonChart").kendoChart({
        dataSource: {
            transport: {
                read: {
                    url: "/api/SalesBySalesPerson",
                    dataType: "json",
                    headers: {
                        "Accept": "application/json"
                    },
                    data: getDashboardFilters
                }
            }
        },

        title: {
            text: "Sales by Sales Person - " + getSelectedMonthYear(),
            align: "center"
        },

        legend: {
            position: "bottom",
            visible: true,
            labels: {
                template: "#= text # - #= dataItem.SalesPercentage.toFixed(2) #%" //salesperson's sales percentage
            }
        },

        seriesDefaults: {
            type: "pie",
            labels: {
                visible: false
            }
        },

        series: [{
            field: "Sales",
            categoryField: "SalesPerson",
            name: "Sales"
        }],

        tooltip: {
            visible: true,
            template: "#= category #<br/>Sales: $#: kendo.toString(value, 'n2') #<br/>Percentage: #: dataItem.SalesPercentage.toFixed(2) #%"
        },

        pdf: {
            fileName: "SalesBySalesPerson.pdf",
            paperSize: "A4",
            landscape: true,
            margin: "10mm",
            autoPrint: true
        }

    });

    resizeDashboardCharts();

}

// THREE YEAR SALES BY SALES PERSON
// ==========================================

function loadThreeYearSalesChart() {

    var filters = getDashboardFilters();

    $.ajax({
        url: "/api/ThreeYearSalesBySalesPerson",
        type: "GET",
        data: filters,
        dataType: "json",

        headers: {
            "Accept": "application/json"
        },

        success: function (data) {

            var years = [
                filters.financialYear - 2,
                filters.financialYear - 1,
                filters.financialYear
            ];


            // Create one series for each salesperson
            var chartSeries = data.map(function (person) {

                return {
                    name: person.SalesPerson || "Unassigned",
                    data: [
                        person.SalesYear1,
                        person.SalesYear2,
                        person.SalesYear3
                    ]
                };

            });

            var chartOptions = {

                title: {
                    text: "3 Yr Sales by Sales Person - " + getSelectedMonthYear(),
                    align: "center"
                },

                legend: {
                    visible: true,
                    position: "bottom"
                },

                seriesDefaults: {
                    type: "column"
                },

                series: chartSeries,

                pdf: {
                    fileName: "ThreeYearSalesBySalesPerson.pdf",
                    paperSize: "A4",
                    landscape: true,
                    margin: "10mm",
                    autoPrint: true
                },

                categoryAxis: {
                    categories: years.map(function (year) {
                        return "FY " + year;
                    })
                },

                valueAxis: {
                    labels: {
                        format: "{0:n0}"
                    },
                    title: {
                        text: "$"
                    },
                    line: {
                        visible: false
                    }
                },

                tooltip: {
                    visible: true,
                    template: "#= series.name # - #= category #: $#: kendo.toString(value, 'n2') #"
                }

            };

            // Initialize or update chart
            var chart = $("#threeYearSalesChart").data("kendoChart");

            if (chart) {
                chart.setOptions(chartOptions); //Updates the existing chart using the new configuration
            }
            else {
                $("#threeYearSalesChart").kendoChart(chartOptions); //Creates a new Kendo Chart
            }


            // Resize after chart initialization/update
            resizeDashboardCharts();

        },

        error: function (xhr, status, error) {

            console.error("Error loading three-year sales chart:", error);
            console.log(xhr.responseText);

        }

    });

}

// TOP TEN CUSTOMERS - DATA BAR GRID
// ==========================================

function loadTopTenCustomersGrid() {

    $("#topTenCustomersGrid").kendoGrid({

        dataSource: {

            transport: {
                read: {
                    url: "/api/TopTenCustomers",
                    dataType: "json",
                    data: getDashboardFilters
                }
            },

            schema: {
                parse: function (response) {

                    var maxSales = 0;
                    var maxGrossProfit = 0;


                    // Find maximum values
                    for (var i = 0; i < response.length; i++) {

                        maxSales = Math.max(maxSales, response[i].Sales);
                        maxGrossProfit = Math.max(maxGrossProfit, response[i].GrossProfit);
                    }

                    // Calculate data bar widths
                    for (var j = 0; j < response.length; j++) {

                        //Calculate sales data bar widths
                        response[j].SalesBarWidth =
                            maxSales > 0
                                ? (response[j].Sales / maxSales) * 100
                                : 0;

                        //Calculate gross profit data bar widths
                        response[j].GrossProfitBarWidth =
                            maxGrossProfit > 0
                                ? (response[j].GrossProfit / maxGrossProfit) * 100
                                : 0;

                        //Calculate gross profit percentage bar widths
                        response[j].GrossProfitPercentageBarWidth =
                            Math.max(0, Math.min(100, response[j].GrossProfitPercentage));

                    }

                    return response;

                }

            }

        },


        // Grid title
        toolbar: [
            {
                template:
                    "<div class='dashboard-grid-title'>" +
                    "Top Ten Customers - " + getSelectedMonthYear() +
                    "</div>"
            }
        ],

        pdf: {
            fileName: "TopTenCustomers.pdf",
            paperSize: "A4",
            landscape: true,
            margin: {
                top: "25mm",
                right: "5mm",
                bottom: "5mm",
                left: "5mm"
            },
            allPages: true,
            autoPrint: true,

            template:
                "<div style='position:absolute; width:100%; height:100%; top:0; left:0;'>" +

                "<div style='" +
                "position:absolute;" +
                "top:10px;" +
                "left:0;" +
                "right:0;" +
                "text-align:center;" +
                "font-family:Arial;" +
                "font-size:18px;" +
                "font-weight:600;" +
                "'>" +

                "Top Ten Customers - " + getSelectedMonthYear() +

                "</div>" +

                "</div>"
        },

        sortable: false,
        scrollable: false,
        pageable: false,

        columns: [

            {
                field: "CustomerName",
                title: " ",
                width: 220,
                template: "#: CustomerName #",
                headerAttributes: {
                    style: "visibility: hidden;"
                }
            },

            {
                field: "Sales",
                title: "Sales ($)",
                width: 200,
                template:
                    "<div class='bar-cell'>" +
                    "<div class='bar-track'>" +
                    "<div class='dashboard-data-bar sales-bar' style='width:#= SalesBarWidth #%;'></div>" +
                    "</div>" +
                    "<span class='bar-value'>#= kendo.toString(Sales, 'n0') #</span>" +
                    "</div>"
            },

            {
                field: "GrossProfit",
                title: "Gross Profit ($)",
                width: 200,
                template:
                    "<div class='bar-cell'>" +
                    "<div class='bar-track'>" +
                    "<div class='dashboard-data-bar profit-bar' style='width:#= GrossProfitBarWidth #%;'></div>" +
                    "</div>" +
                    "<span class='bar-value'>#= kendo.toString(GrossProfit, 'n0') #</span>" +
                    "</div>"
            },

            {
                field: "GrossProfitPercentage",
                title: "Gross Profit (%)",
                width: 200,
                template:
                    "<div class='bar-cell'>" +
                    "<div class='bar-track'>" +
                    "<div class='dashboard-data-bar percentage-bar' style='width:#= GrossProfitPercentageBarWidth #%;'></div>" +
                    "</div>" +
                    "<span class='bar-value'>#= kendo.toString(GrossProfitPercentage, 'n2') #%</span>" +
                    "</div>"
            }

        ],

        noRecords: {
            template: "No customer records available."
        }

    });

}
