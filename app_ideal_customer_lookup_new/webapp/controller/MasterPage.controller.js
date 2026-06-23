// sap.ui.define([
//     "sap/ui/core/mvc/Controller"
// ], (Controller) => {
//     "use strict";

//     return Controller.extend("com.ibs.ideal.appidealcustomerlookupnew.controller.MasterPage", {
//         onInit() {
//         }
//     });
// });

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/core/BusyIndicator",
    "../model/formatter",
    "sap/ui/core/UIComponent",
], (Controller, JSONModel, MessageBox, MessageToast, Filter, FilterOperator, BusyIndicator, formatter, UIComponent) => {
    "use strict";

    var appModulePath;
    var that;

    return Controller.extend("com.ibs.ideal.appidealcustomerlookupnew.controller.MasterPage", {
        formatter: formatter,
        onInit() {
            that = this;
            this._getUserAttributes();
        },

        /* ================= USER ATTRIBUTES ================= */
        _getUserAttributes: function () {

            var appId = this.getOwnerComponent().getManifestEntry("/sap.app/id");
            var appPath = appId.replaceAll(".", "/");
            appModulePath = jQuery.sap.getModulePath(appPath);

            var attr = appModulePath + "/user-api/attributes";

            $.ajax({
                url: attr,
                type: "GET",
                contentType: "application/json",

                success: function (data) {
                    that._sUserName = data.firstname + " " + data.lastname;
                    that._sUserID = data.email.toLowerCase().trim();
                    that.readCustomerDataFull();
                },

                // error: function () {
                //     MessageBox.error("Error while reading User Attribute");

                //     that._sUserName = "Darshan Lad";
                //     that._sUserID = "darshan.l@intellectbizware.com";
                //     that.readCustomerDataFull();
                // }
                error: function (error) {
                    that.getRouter().initialize();

                    var oXMLMsg, oXML;
                    if (that.isValidJsonString(error.responseText)) {
                        oXML = JSON.parse(error.responseText);
                        oXMLMsg = oXML.error["message"];
                    } else {
                        oXMLMsg = error.responseText;
                    }

                    MessageBox.error(oXMLMsg);
                }
            });
        },
        // onTableUpdateFinished: function (oEvent) {
        //     var oTable = oEvent.getSource();

        //     console.log("Visible Rows:", oTable.getItems().length);

        //     var oBinding = oTable.getBinding("items");

        //     if (oBinding) {
        //         console.log("Total Count:", oBinding.getLength());
        //     }
        // },
        getRouter: function () {
            return UIComponent.getRouterFor(this);
        },

        isValidJsonString: function (sDataString) {
            var value = null;
            var oArrObj = null;
            var sErrorMessage = "";
            try {
                if (sDataString === null || sDataString === "" || sDataString === undefined) {
                    throw "No data found.";
                }

                value = JSON.parse(sDataString);
                if (toString.call(value) === '[object Object]' && Object.keys(value).length > 0) {
                    return true;
                } else {
                    throw "Error";
                }
            } catch (errorMsg) {
                if (errorMsg === "No data found.") {
                    sErrorMessage = errorMsg;
                } else {
                    sErrorMessage = "Invalid JSON data."
                }
                return false;
            }
            return true;
        },

        onAISearch: function () {
            sap.m.MessageToast.show("AI Search clicked");
        },
        onAfterRendering: function () {
            var oSFB = this.byId("userSmartFilterBar");
            console.log("SmartFilterBar", oSFB);
            console.log("_oToolbar", oSFB._oToolbar);
            console.log("_oBasicSearchField", oSFB._oBasicSearchField);
            if (!this._bAIBtnAdded) {

                var oButton = new sap.m.Button({
                    id: this.createId("idAIBtn"),
                    icon: "sap-icon://ai",
                    text: "AI Search",
                    type: "Emphasized",
                    press: this.onAISearch.bind(this)
                });

                //oSFB.addToolbarContent(oButton);

                this._bAIBtnAdded = true;
            }
            // var aIds = ["idCustomerGrpCombo", "idPriceGroupComboBoxLookUp", "idCountryCombo"];
            var aIds = ["idCustomerGrpCombo"];

            aIds.forEach(function (sId) {
                var oCombo = this.byId(sId);
                if (oCombo) {
                    oCombo.addEventDelegate({
                        onAfterRendering: function () {
                            var $input = oCombo.$().find("input");
                            $input.on("keydown", function (e) {
                                if (e.keyCode !== 9 && e.keyCode !== 27) {
                                    e.preventDefault();
                                }
                            });
                            $input.on("click", function () {
                                if (!oCombo.isOpen()) {
                                    oCombo.open();
                                }
                            });
                            $input.css("cursor", "pointer");
                        }
                    }, this);
                }
            }.bind(this));
        },

        readCustomerDataFull: function () {
            that = this;
            var appId = this.getOwnerComponent().getManifestEntry("/sap.app/id");
            var appPath = appId.replaceAll(".", "/");
            var appModulePath = jQuery.sap.getModulePath(appPath);

            $.ajax({
                url: appModulePath + "/odata/v2/ideal-customer-lookup-srv/Customers?$expand=TO_EMAILS,TO_SALES_ORG,TO_COUNTRY,TO_REGION,TO_SALES_ORG_DESC,TO_COMPANY_CODE,TO_DISTRIBUTION_CHANNEL,TO_DIVISION,TO_TERRITORIES,TO_SALES_OFFICE",
                method: "GET",
                success: function (data) {
                    var aResults = data.d.results;

                    // var aCountries = [];
                    // var oCountryMap = {};

                    // aResults.forEach(function (oCustomer) {

                    //     if (oCustomer.TO_COUNTRY) {

                    //         var sKey = oCustomer.TO_COUNTRY.LAND1;

                    //         if (!oCountryMap[sKey]) {

                    //             oCountryMap[sKey] = true;

                    //             aCountries.push({
                    //                 LAND1: oCustomer.TO_COUNTRY.LAND1,
                    //                 LANDX: oCustomer.TO_COUNTRY.LANDX
                    //             });
                    //         }
                    //     }
                    // });

                    // var oCountryModel = new JSONModel({
                    //     Countries: aCountries
                    // });

                    // this.getView().setModel(oCountryModel, "CountryModel");

                    var aFields = ["CUSTOMER_GRP", "CUSTOMER_DESC"];
                    var oUniqueData = {};

                    aFields.forEach(function (sField) {
                        // reduce duplicate values and show only unique values
                        var oCounts = aResults.reduce((acc, item) => {
                            var val = item[sField];
                            if (val) {
                                acc[val] = (acc[val] || 0) + 1;
                            }
                            return acc;
                        }, {});

                        //  values appear alphabetically in the UI
                        oUniqueData[sField] = Object.keys(oCounts).sort().map(key => ({
                            key: key,
                            value: key
                        }));
                    });

                    // store unique values in JSONModel
                    var oUniqueModel = new JSONModel(oUniqueData);
                    oUniqueModel.setSizeLimit(1000);
                    this.getView().setModel(oUniqueModel, "UniqueModel");
                }.bind(this),

                error: function (oError) {
                    MessageBox.error(
                        JSON.parse(oError.responseText).error.message.value
                    );
                }
            });
        },

        _getCodeFromDisplayText: function (sValue) {

            if (!sValue) {
                return sValue;
            }

            var aMatch = sValue.match(/\((.*?)\)$/);

            return aMatch ? aMatch[1] : sValue;
        },

        /* ================= SMART TABLE REBIND ================= */

        // onBeforeRebindTable: function (oEvent) {

        //     var oBindingParams = oEvent.getParameter("bindingParams");
        //     oBindingParams.parameters = oBindingParams.parameters || {};

        //     oBindingParams.parameters.expand =
        //         "TO_COUNTRY," +
        //         "TO_REGION," +
        //         "TO_SALES_ORG_DESC," +
        //         "TO_COMPANY_CODE," +
        //         "TO_DISTRIBUTION_CHANNEL," +
        //         "TO_DIVISION," +
        //         "TO_TERRITORIES," +
        //         "TO_SALES_OFFICE";

        //     // Existing sorter
        //     // oBindingParams.sorter.push(
        //     //     new sap.ui.model.Sorter("CUSTOMER_NO", true)
        //     // );

        //     var aFilters = oBindingParams.filters;

        //     // Customer No
        //     var sCustomerNo = this.byId("idCustomerNoSmartField")
        //         .getInnerControls()[0]
        //         .getValue();

        //     if (sCustomerNo) {
        //         aFilters.push(
        //             new sap.ui.model.Filter(
        //                 "CUSTOMER_NO",
        //                 sap.ui.model.FilterOperator.Contains,
        //                 sCustomerNo
        //             )
        //         );
        //     }

        //     // Postal Code
        //     var sPostalCode = this.byId("idPostalSmartField")
        //         .getInnerControls()[0]
        //         .getValue();

        //     if (sPostalCode) {
        //         aFilters.push(
        //             new sap.ui.model.Filter(
        //                 "POSTAL_CODE",
        //                 sap.ui.model.FilterOperator.EQ,
        //                 sPostalCode
        //             )
        //         );
        //     }

        //     // Sales Organization
        //     var sSalesOrg = this.byId("idSalesOrgSmartField")
        //         .getInnerControls()[0]
        //         .getValue();

        //     if (sSalesOrg) {
        //         aFilters.push(
        //             new sap.ui.model.Filter(
        //                 "SALES_ORG",
        //                 sap.ui.model.FilterOperator.Contains,
        //                 sSalesOrg
        //             )
        //         );
        //     }

        //     // Customer Group
        //     var aCustomerGrpKeys = this.byId("idCustomerGrpCombo").getSelectedKeys();

        //     if (aCustomerGrpKeys.length > 0) {

        //         var aCustomerGrpFilters = aCustomerGrpKeys.map(function (sKey) {
        //             return new sap.ui.model.Filter(
        //                 "CUSTOMER_GRP",
        //                 sap.ui.model.FilterOperator.EQ,
        //                 sKey
        //             );
        //         });

        //         aFilters.push(
        //             new sap.ui.model.Filter({
        //                 filters: aCustomerGrpFilters,
        //                 and: false // OR condition
        //             })
        //         );
        //     }

        //     // Customer Price Group
        //     var aCustomerPriceGrpKeys = this.byId("idPriceGroupComboBoxLookUp").getSelectedKeys();

        //     if (aCustomerPriceGrpKeys.length > 0) {

        //         var aCustomerPriceGrpFilters = aCustomerPriceGrpKeys.map(function (sKey) {
        //             return new sap.ui.model.Filter(
        //                 "KDGRP_DESC",
        //                 sap.ui.model.FilterOperator.EQ,
        //                 sKey
        //             );
        //         });

        //         aFilters.push(
        //             new sap.ui.model.Filter({
        //                 filters: aCustomerPriceGrpFilters,
        //                 and: false // OR condition
        //             })
        //         );
        //     }

        //     // Country
        //     var aCountryKeys = this.byId("idCountryCombo").getSelectedKeys();

        //     if (aCountryKeys.length > 0) {

        //         var aCountryFilters = aCountryKeys.map(function (sKey) {
        //             return new sap.ui.model.Filter(
        //                 "LAND1",
        //                 sap.ui.model.FilterOperator.EQ,
        //                 sKey
        //             );
        //         });

        //         aFilters.push(
        //             new sap.ui.model.Filter({
        //                 filters: aCountryFilters,
        //                 and: false // OR condition
        //             })
        //         );
        //     }

        // },

        //<-------- For Basic Search----->
        // var oSmartFilterBar = this.byId("userSmartFilterBar");
        // var sBasicSearch = oSmartFilterBar.getBasicSearchValue();

        // if (sBasicSearch && sBasicSearch.trim() !== "") {

        //     var sSearch = sBasicSearch.trim();

        //     var oBasicSearchFilter = new Filter({
        //         filters: [
        //             new Filter("CUSTOMER_NO", FilterOperator.Contains, sSearch),
        //             new Filter("CUSTOMER_DESC", FilterOperator.Contains, sSearch),
        //             new Filter("SALES_ORG", FilterOperator.Contains, sSearch),
        //             new Filter("POSTAL_CODE", FilterOperator.Contains, sSearch),
        //             new Filter("CUSTOMER_GRP", FilterOperator.Contains, sSearch),
        //             new Filter("KDGRP_DESC", FilterOperator.Contains, sSearch),
        //             new Filter("STATE", FilterOperator.Contains, sSearch),
        //             new Filter("LAND1", FilterOperator.Contains, sSearch),
        //             new Filter("ENTITY_CODE", FilterOperator.Contains, sSearch),
        //             new Filter("TERRITORY", FilterOperator.Contains, sSearch)
        //         ],
        //         and: false
        //     });

        //     aFilters.push(oBasicSearchFilter);
        // }

        onBeforeRebindTable: function (oEvent) {

            var oBindingParams = oEvent.getParameter("bindingParams");

            // if (oBindingParams.parameters && oBindingParams.parameters.custom) {
            //     delete oBindingParams.parameters.custom;
            // }

            oBindingParams.parameters = oBindingParams.parameters || {};
            oBindingParams.parameters.countMode = "Inline";

            oBindingParams.parameters.expand =
                "TO_COUNTRY,TO_REGION,TO_SALES_ORG_DESC,TO_COMPANY_CODE,TO_DISTRIBUTION_CHANNEL,TO_DIVISION,TO_TERRITORIES,TO_SALES_OFFICE";

            var aFilters = oBindingParams.filters;

            // var oSmartFilterBar = this.byId("userSmartFilterBar");
            // var sBasicSearch = oSmartFilterBar.getBasicSearchValue();

            // if (sBasicSearch && sBasicSearch.trim() !== "") {

            //     var sSearch = this._getCodeFromDisplayText(sBasicSearch.trim());

            //     var oBasicSearchFilter = new Filter({
            //         filters: [
            //             new Filter("CUSTOMER_NO", FilterOperator.Contains, sSearch),
            //             new Filter("CUSTOMER_DESC", FilterOperator.Contains, sSearch),
            //             new Filter("SALES_ORG", FilterOperator.Contains, sSearch),
            //             new Filter("POSTAL_CODE", FilterOperator.Contains, sSearch),
            //             new Filter("CUSTOMER_GRP", FilterOperator.Contains, sSearch),
            //             new Filter("KDGRP_DESC", FilterOperator.Contains, sSearch),
            //             new Filter("STATE", FilterOperator.Contains, sSearch),
            //             new Filter("LAND1", FilterOperator.Contains, sSearch),
            //             new Filter("ENTITY_CODE", FilterOperator.Contains, sSearch),
            //             new Filter("TERRITORY", FilterOperator.Contains, sSearch),
            //             new Filter("TO_REGION/BEZEI", FilterOperator.Contains, sSearch),
            //             new Filter("TO_COUNTRY/LANDX", FilterOperator.Contains, sSearch),
            //             new Filter("TO_SALES_ORG_DESC/SALES_ORG_DESC", FilterOperator.Contains, sSearch),
            //             new Filter("TO_TERRITORIES/TERRITORIES_DESC", FilterOperator.Contains, sSearch),
            //             new Filter("TO_COMPANY_CODE/ENTITY_DESC", FilterOperator.Contains, sSearch)
            //         ],
            //         and: false
            //     });

            //     if (!oBindingParams.filters) {
            //         oBindingParams.filters = [];
            //     }

            //     oBindingParams.filters.push(oBasicSearchFilter);
            // }

            /* Customer No */
            var sCustomerNo = this.byId("idCustomerNoSmartField")
                .getInnerControls()[0]
                .getValue();

            if (sCustomerNo) {

                // Extract code from "Description (Code)"
                var aMatch = sCustomerNo.match(/\((.*?)\)$/);

                if (aMatch) {
                    sCustomerNo = aMatch[1];
                }

                aFilters.push(
                    new Filter(
                        "CUSTOMER_NO",
                        FilterOperator.EQ,
                        sCustomerNo
                    )
                );
            }

            /* Postal Code */
            var sPostalCode = this.byId("idPostalSmartField")
                .getInnerControls()[0]
                .getValue();

            if (sPostalCode) {
                aFilters.push(
                    new Filter(
                        "POSTAL_CODE",
                        FilterOperator.EQ,
                        sPostalCode
                    )
                );
            }

            /* Sales Org */
            var sSalesOrg = this.byId("idSalesOrgSmartField")
                .getInnerControls()[0]
                .getValue();

            if (sSalesOrg) {

                var aSalesMatch = sSalesOrg.match(/\((.*?)\)$/);

                if (aSalesMatch) {
                    sSalesOrg = aSalesMatch[1];
                }

                aFilters.push(
                    new Filter(
                        "SALES_ORG",
                        FilterOperator.EQ,
                        sSalesOrg
                    )
                );
            }

            /* Customer Group */
            var aCustomerGrpKeys =
                this.byId("idCustomerGrpCombo").getSelectedKeys();

            if (aCustomerGrpKeys.length > 0) {

                aFilters.push(
                    new Filter({
                        filters: aCustomerGrpKeys.map(function (sKey) {
                            return new Filter(
                                "CUSTOMER_GRP",
                                FilterOperator.EQ,
                                sKey
                            );
                        }),
                        and: false
                    })
                );
            }

            /* Price Group */
            // var aPriceKeys =
            //     this.byId("idPriceGroupComboBoxLookUp").getSelectedKeys();

            // if (aPriceKeys.length > 0) {

            //     aFilters.push(
            //         new Filter({
            //             filters: aPriceKeys.map(function (sKey) {
            //                 return new Filter(
            //                     "KDGRP_DESC",
            //                     FilterOperator.EQ,
            //                     sKey
            //                 );
            //             }),
            //             and: false
            //         })
            //     );
            // }

            /* Country */
            var aCountryKeys =
                this.byId("idCountrySmartField").getInnerControls()[0].getValue();
            if (aCountryKeys) {

                // Extract code from "Description (Code)"
                var aMatch = aCountryKeys.match(/\((.*?)\)$/);

                if (aMatch) {
                    aCountryKeys = aMatch[1];
                }

                aFilters.push(
                    new Filter(
                        "LAND1",
                        FilterOperator.EQ,
                        aCountryKeys
                    )
                );
            }
            // if (aCountryKeys.length > 0) {

            //     aFilters.push(
            //         new Filter({
            //             filters: aCountryKeys.map(function (sKey) {
            //                 return new Filter(
            //                     "LAND1",
            //                     FilterOperator.EQ,
            //                     sKey
            //                 );
            //             }),
            //             and: false
            //         })
            //     );
            // }

            oBindingParams.filters = aFilters;

            console.log("Filters:", aFilters);
        },
        onSearch: function () {

            this.byId("idSmartTableCustomerlookup").rebindTable();

        },

        onClear: function () {

            // Customer No
            this.byId("idCustomerNoSmartField")
                .getInnerControls()[0]
                .setValue("");

            // Postal Code
            this.byId("idPostalSmartField")
                .getInnerControls()[0]
                .setValue("");

            // Sales Organization
            this.byId("idSalesOrgSmartField")
                .getInnerControls()[0]
                .setValue("");

            // Customer Group
            this.byId("idCustomerGrpCombo")
                .setSelectedKeys([]);

            // Customer Price Group
            // this.byId("idPriceGroupComboBoxLookUp")
            //     .setSelectedKeys([]);

            // Country
            this.byId("idCountrySmartField")
                .getInnerControls()[0]
                .setValue("");

            // Rebind SmartTable
            this.byId("idSmartTableCustomerlookup").rebindTable();
        },

        // onBeforeRebindTable: function (oEvent) {

        //     var oBindingParams = oEvent.getParameter("bindingParams");

        //     oBindingParams.parameters = oBindingParams.parameters || {};

        //     console.log("SmartTable binding triggered");


        // },

        // /* ================= CLEAR FILTERS ================= */
        //  onClear: function () {

        //     var oSmartTable = this.byId("idSmartTableCustomerlookup");

        //     if (oSmartTable) {
        //         oSmartTable.rebindTable(true);
        //     }

        //     MessageToast.show("Filters cleared");
        // },

        // /* ================= SEARCH (OPTIONAL) ================= */
        // onSearch: function (oEvent) {
        //     var sQuery = oEvent.getParameter("query");

        //     if (!sQuery) return;

        //     var oSmartTable = this.byId("idSmartTableCustomerlookup");

        //     if (oSmartTable) {
        //         oSmartTable.rebindTable();
        //     }
        // },

        onValueListChanged: function (oEvent) {

            var oSmartField = oEvent.getSource();

            var sDescription = oEvent.getParameter("changes").undefined;
            var sCode = oSmartField.getValue();

            if (sDescription && sCode) {
                oSmartField.getInnerControls()[0].setValue(sDescription + " (" + sCode + ")");
            }
        },
        onitempress: function (oEvent) {

            var oContext = oEvent.getSource()?.getBindingContext()
                || oEvent.getSource().getSelectedItem().getBindingContext();

            var sPath = oContext.getPath();

            // var oFCLModel = this.getView().getModel("appView");
            // oFCLModel.setProperty("/layout", "TwoColumnsMidExpanded");

            BusyIndicator.show(0);

            this.getOwnerComponent().getRouter().navTo("DetailPage", {
                path: encodeURIComponent(sPath)
            });

            // Safety timeout
            // setTimeout(function () {
            //     BusyIndicator.hide();
            // }, 5000);
        },
        // onTableUpdateFinished: function (oEvent) {
        //     var oTable = oEvent.getSource();
        //     var oBinding = oTable.getBinding("items");

        //     console.log("Rendered:", oTable.getItems().length);

        //     if (oBinding) {
        //         console.log("Length:", oBinding.getLength());
        //         console.log("Contexts:", oBinding.getCurrentContexts().length);
        //         console.log("Binding:", oBinding);
        //     }
        // }

    });
});