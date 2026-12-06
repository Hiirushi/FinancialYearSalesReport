$(document).ready(function () {

    $("#accountMappingTreeView").kendoTreeView({

        dataSource: {
            transport: {
                read: {
                    url: "/api/AccountMapping",
                    dataType: "json",
                    type: "GET"
                }
            },

            schema: {
                model: {
                    children: "Items"
                }
            }
        },

        dataTextField: "DisplayText",

        checkboxes: true,

        loadOnDemand: false

    });

});