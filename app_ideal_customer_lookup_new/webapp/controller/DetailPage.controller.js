sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter",
    "sap/ui/core/BusyIndicator"
], (Controller, formatter, BusyIndicator) => {
    "use strict";
    return Controller.extend("com.ibs.ideal.appidealcustomerlookupnew.controller.DetailPage", {
        formatter: formatter,
        onInit: function () {
            this.getOwnerComponent().getRouter().getRoute("DetailPage")
                .attachPatternMatched(this._onRouteMatched, this);
        },
        _onRouteMatched: function (oEvent) {

            var sPath = decodeURIComponent(
                oEvent.getParameter("arguments").path
            );

            var oBinding = this.getView().getElementBinding();

            // Same customer selected again
            if (oBinding && oBinding.getPath() === sPath) {
                BusyIndicator.hide();
                return;
            }

            // BusyIndicator.show(0);

            // this.getView().bindElement({
            //     path: sPath,
            //     events: {
            //         dataReceived: function () {
            //             BusyIndicator.hide();
            //         }
            //     }
            // });

            this.getView().bindElement({
                path: sPath,
                parameters: {
                    expand: "TO_COUNTRY,TO_REGION,TO_SALES_ORG_DESC,TO_COMPANY_CODE,TO_TERRITORIES"
                },
                events: {
                    dataReceived: function () {
                        BusyIndicator.hide();
                    }
                }
            });

            var oFCLModel = this.getView().getModel("appView");
            oFCLModel.setProperty("/layout", "TwoColumnsMidExpanded");
        },
        _setLayout: function (sLayout) {
            var oFCLModel = this.getView().getModel("appView");
            oFCLModel.setProperty("/layout", sLayout);
        },
        _onFullScreenPress: function () {
            this._setLayout("MidColumnFullScreen");
        },
        _onExitFullScreenPress: function () {
            this._setLayout("TwoColumnsBeginExpanded");
        },
        _onNavBack: function () {
            this._setLayout("OneColumn");
            this.getOwnerComponent().getRouter().navTo("RouteMasterPage")
        }
    });
});

