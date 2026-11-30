$(document).ready(function() {

    $.ajax({
        url: "/api/outstandinginvoices",
        type: "GET",
        dataType: "json",
        headers: {
            "Accept": "application/json"
        },
        success: function(data) {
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
                height: 500,
                scrollable: true,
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

                columns: [
                    { selectable: true, width: "50px"},
                    { field: "SalesPerson", title: "Sales Person", width: "150px" },
                    { field: "ClientCode", title: "Client Code", width: "130px" },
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
                        field: "InvoiceNumber", title: "Inv. No", width: "110px",
                        template: function (dataItem) {
                            return '<span style="color: #4caf75; margin-right: 6px;">' +
                                '<svg width="14" height="14" viewBox="0 0 24 24" ' +
                                'fill="none" stroke="currentColor" stroke-width="2">' +
                                '<circle cx="12" cy="12" r="9"></circle>' +
                                '<path d="M12 7v5l3 2"></path>' +
                                '</svg></span>' +
                                kendo.htmlEncode(dataItem.InvoiceNumber);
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