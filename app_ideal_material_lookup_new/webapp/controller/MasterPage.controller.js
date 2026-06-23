sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/core/BusyIndicator",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "com/ibs/ideal/appidealmateriallookupnew/model/formatter"

], (Controller, Filter, FilterOperator, BusyIndicator, JSONModel, MessageBox, MessageToast, formatter) => {
    "use strict";

    return Controller.extend("com.ibs.ideal.appidealmateriallookupnew.controller.MasterPage", {
        formatter: formatter,
        onInit() {

          
        },

        onitempress: function (oEvent) {
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext();
            var sPath = oContext.getPath();
            var oFCLModel = this.getView().getModel("appView");
            oFCLModel.setProperty("/layout", "TwoColumnsMidExpanded");
            this.getOwnerComponent().getRouter().navTo("DetailPage", {
                path: encodeURIComponent(sPath)
            });
        },

        onBeforeRebindTable: function (oEvent) {

            // debugger
            var oBindingParams = oEvent.getParameter("bindingParams");
            // Expand navigation properties
            oBindingParams.parameters = oBindingParams.parameters || {};
            oBindingParams.parameters.expand =
                "TO_SALESORG,TO_MAT_STATUS,TO_SALES_ORG_DESC,TO_COMPANY_CODE,TO_DISTRIBUTION_CHANNEL,TO_DIVISION"

            var aFilters = oBindingParams.filters;

            var SALES_ORG = this.byId("idCustomerNoSmartField").getInnerControls()[0].getValue();

            if (SALES_ORG) {
                aFilters.push(new sap.ui.model.Filter("SALES_ORG", sap.ui.model.FilterOperator.EQ, SALES_ORG));
            }

            var MATERIAL_NO = this.byId("idMaterialNoSmartField").getInnerControls()[0].getValue();

            if (MATERIAL_NO) {
                aFilters.push(new sap.ui.model.Filter("MATERIAL_NO", sap.ui.model.FilterOperator.EQ, MATERIAL_NO));
            }

            // DATE FILTER LOGIC
            // var oDynamicDate = this.byId("idCreationOnDate").getValue();

            var oCreatedOnDate = this.byId("idCreationOnDate").getValue();

            if (oCreatedOnDate && oCreatedOnDate.operator) {

                var sOperator = oCreatedOnDate.operator;
                var aValues = oCreatedOnDate.values || [];

                // DATE
                if (sOperator === "DATE" && aValues[0]) {

                    var oDate = new Date(aValues[0]);
                    oDate.setHours(oDate.getHours() + 6);

                    aFilters.push(
                        new sap.ui.model.Filter(
                            "CREATION_DATE",
                            sap.ui.model.FilterOperator.EQ,
                            oDate
                        )
                    );
                }

                // FROM
                else if (sOperator === "FROM" && aValues[0]) {

                    var oFromDate = new Date(aValues[0]);
                    oFromDate.setHours(oFromDate.getHours() + 6);

                    aFilters.push(
                        new sap.ui.model.Filter(
                            "CREATION_DATE",
                            sap.ui.model.FilterOperator.GE,
                            oFromDate
                        )
                    );
                }

                // TO
                else if (sOperator === "TO" && aValues[0]) {

                    var oToDate = new Date(aValues[0]);
                    oToDate.setHours(oToDate.getHours() + 6);

                    aFilters.push(
                        new sap.ui.model.Filter(
                            "CREATION_DATE",
                            sap.ui.model.FilterOperator.LE,
                            oToDate
                        )
                    );
                }

                // DATE RANGE
                else if (sOperator === "DATERANGE" && aValues[0] && aValues[1]) {

                    var oFrom = new Date(aValues[0]);
                    oFrom.setHours(oFrom.getHours() + 6);

                    var oTo = new Date(aValues[1]);
                    oTo.setHours(oTo.getHours() + 6);

                    aFilters.push(
                        new sap.ui.model.Filter(
                            "CREATION_DATE",
                            sap.ui.model.FilterOperator.BT,
                            oFrom,
                            oTo
                        )
                    );
                }
            }

            oBindingParams.filters = aFilters;

        },


        onClearFilters: function () {

            // Customer No
            this.byId("idCustomerNoSmartField")
                .getInnerControls()[0]
                .setValue("");
            this.byId("idMaterialNoSmartField")
                .getInnerControls()[0]
                .setValue("");
            this.byId("idCreationOnDate").setValue(null);



        },

        onSearch: function () {

            this.byId("idSmartTableMateriallookup").rebindTable();

        }




        //  onBeforeRebindTable: function (oEvent) {
        //     var oBindingParams = oEvent.getParameter("bindingParams");
        //     var sMaterialCode = this.byId("idMaterialCode").getSelectedKey();
        //     var sMaterialDesc = this.byId("idMaterialDesc").getSelectedKey();
        //     var oFilter = new Filter({
        //         filters: [
        //             new Filter("MATERIAL_NO", FilterOperator.EQ, sMaterialCode),
        //             new Filter("MATERIAL_DESC", FilterOperator.EQ, sMaterialDesc)
        //         ]
        //     });
        //     oBindingParams.filters.push(oFilter);
        // },


        // onSearch: function (oEvent) {
        //     debugger
        //     var oBinding;
        //     var sQuery = oEvent.getParameter("query");

        //     // var sQuery = this.byId("searchField").getValue();
        //     // var oSmartTable = this.byId("smartTable");
        //     // // get inner table binding
        //     // var oTable = oSmartTable.getTable();
        //     // var oBinding =
        //     //     oTable.getBinding("items") ||   // ResponsiveTable
        //     //     oTable.getBinding("rows");      // GridTable fallback
        //     // if (!oBinding) {
        //     //     return;
        //     // }

        //     // oBinding.changeParameters({
        //     //     search: sQuery
        //     // });

        //     // oSmartTable.rebindTable();





        //     //  oBinding.changeParameters({
        //     //     search: sQuery
        //     // });

        // }
    });
});


// sap.ui.define([
//     "sap/ui/core/mvc/Controller"
// ], (Controller) => {
//     "use strict";

//     return Controller.extend("com.ibs.ideal.appidealmateriallookupnew.controller.MasterPage", {
//         onInit() {
//         }
//     });
// });