//dynamic height calculation 
function calculateGridHeight() {
    var windowHeight = $(window).height();
    var screenHeight = window.screen.height;

    var availableHeight = Math.min(windowHeight, screenHeight);

    //leave space for navigation, page heading and filters
    return Math.max(300, availableHeight - 300);
}

$(document).ready(function () {

    $.ajax({
        url: "/api/outstandinginvoices",
        type: "GET",
        dataType: "json",
        headers: {
            "Accept": "application/json"
        },
        success: function (data) {
            //resizing the browser
            $(window).on("resize", function () {
                var grid = $("#outstandingInvoicesGrid").data("kendoGrid");

                if (grid) {
                    grid.setOptions({
                        height: calculateGridHeight()
                    });
                }
            });

            var customerCodes = [...new Set(
                data.map(item => item.ClientCode).filter(code => code)
            )].sort();

            var invoiceNumbers = [...new Set(
                data.map(item => item.InvoiceNumber).filter(number => number)
            )].sort();

            $("#outstandingInvoicesGrid").kendoGrid({
                dataSource: {
                    data: data,
                    pageSize: 20,

                    schema: {
                        model: {
                            fields: {
                                InvoiceDate: { type: "date" },
                                DueDate: { type: "date" },
                                Owed: { type: "number" },
                                CurrentBalance: {type: "number"}
                            }
                        }
                    },

                    aggregate: [
                        {field: "Owed", aggregate: "sum"}
                    ]
                },
                pageable: true,
                sortable: true,
                filterable: {
                    mode: "menu"
                },
                groupable: true,
                resizable: true,
                selectable: {
                    mode: "multiple",
                    checkboxSelection: true
                },
                height: calculateGridHeight(),
                scrollable: {
                    virtual: false
                },

                columns: [
                    { selectable: true, width: "50px"},
                    { field: "SalesPerson", title: "Sales Person", width: "150px" },
                    {
                        field: "ClientCode",
                        title: "Client Code",
                        width: "130px",
                        filterable: {
                            ui: function (element) {
                                element.kendoComboBox({
                                    dataSource: customerCodes,
                                    filter: "contains",
                                    suggest: true,
                                    placeholder: "Search customer code..."
                                });
                            }
                        }
                    },
                    {
                        field: "Customer",
                        title: "Customer",
                        width: "200px",
                        template: function (dataItem) {
                            return '<span style="color: #4caf75; margin-right: 6px;">' +
                                '<svg width="14" height="14" viewBox="0 0 24 24" ' +
                                'fill="none" stroke="currentColor" stroke-width="2">' +
                                '<circle cx="12" cy="12" r="9"></circle>' +
                                '<path d="M12 7v5l3 2"></path>' +
                                '</svg></span>' +
                                kendo.htmlEncode(dataItem.Customer);
                        }
                    },
                    {
                        field: "InvoiceNumber",
                        title: "Inv. No",
                        width: "110px",
                        template: function (dataItem) {
                            return '<span style="color: #4caf75; margin-right: 6px;">' +
                                '<svg width="14" height="14" viewBox="0 0 24 24" ' +
                                'fill="none" stroke="currentColor" stroke-width="2">' +
                                '<circle cx="12" cy="12" r="9"></circle>' +
                                '<path d="M12 7v5l3 2"></path>' +
                                '</svg></span>' +
                                kendo.htmlEncode(dataItem.InvoiceNumber);
                        },
                        filterable: {
                            ui: function (element) {
                                element.kendoComboBox({
                                    dataSource: invoiceNumbers,
                                    filter: "contains",
                                    suggest: true,
                                    placeholder: "Search invoice number..."
                                });
                            }
                        }
                    },
                    {
                        field: "InvoiceDate", title: "Inv. Date", width: "120px",
                        format: "{0:dd/MM/yyyy}",
                        filterable: {
                            ui: "datetimepicker"
                        }
                    },
                    {
                        field: "DueDate", title: "Due Date", width: "120px",
                        format: "{0:dd/MM/yyyy}",
                        filterable: {
                            ui: "datetimepicker"
                        }
                    },
                    {
                        field: "Owed", title: "Owed ($)", format: "{0:n2}", width: "130px",
                        filterable: {
                            ui: "numerictextbox"
                        },
                        footerTemplate: "#= kendo.toString(sum, 'n2') #"
                    },
                    {
                        field: "CurrentBalance", title: "Current Balance ($)", width: "170px",
                        format: "{0:n2}",
                        filterable: {
                            ui: "numerictextbox"
                        },
                    }
                ]
            });
        },
        error: function(xhr, status, error) {
            console.error("Error retrieving invoices:", error);
            console.log(xhr.responseText);
        }
    });
});