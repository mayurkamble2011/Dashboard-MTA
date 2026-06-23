sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (BaseController, JSONModel) {
    "use strict";

    var appModulePath;

    return BaseController.extend(
        "com.ibs.ideal.appidealcustomerlookupnew.controller.App",
        {

            onInit: function () {

                var oModel = new JSONModel({
                    layout: "OneColumn"
                });

                this.getView().setModel(oModel, "appView");

                var appId = this.getOwnerComponent().getManifestEntry("/sap.app/id");
                var appPath = appId.replace(/\./g, "/");

                appModulePath = jQuery.sap.getModulePath(appPath);

                var oRoute = this.getOwnerComponent()
                    .getRouter()
                    .getRoute("RouteApp");

                oRoute.attachPatternMatched(this.handleRouteMatched, this);
            },

            getRouter: function () {
                return sap.ui.core.UIComponent.getRouterFor(this);
            },

            handleRouteMatched: function (oEvent) {
                var that = this;
                var oCloud = true;
                var oPremise = false;

                var url =
                    appModulePath +
                    "/odata/v4/ideal-customer-lookup-srv/checkServiceAvailability(cloudSrv=true,onPremiseSrv=true)";

                $.ajax({
                    url: url,
                    type: "GET",
                    contentType: "application/json",
                    success: function (data) {

                        if (
                            oCloud === true &&
                            oPremise === true &&
                            data.value[0].cloudSrv !== null &&
                            data.value[0].onPremiseSrv !== null
                        ) {
                            that.getRouter().navTo("RouteMasterPage");
                        } else if (
                            oCloud === true &&
                            oPremise === false &&
                            data.value[0].cloudSrv !== null
                        ) {
                            that.getRouter().navTo("RouteMasterPage");
                        } else if (
                            oCloud === false &&
                            oPremise === true &&
                            data.value[0].onPremiseSrv !== null
                        ) {
                            that.getRouter().navTo("RouteMasterPage");
                        } else {
                            that.getRouter().navTo("ServiceMsg");
                        }
                    },

                    error: function () {
                        that.getRouter().navTo("ServiceMsg");
                    }
                });
            }

        }
    );
});