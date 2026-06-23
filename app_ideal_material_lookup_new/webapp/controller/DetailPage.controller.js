sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter"
], (Controller, formatter) => {
    "use strict";
    return Controller.extend("com.ibs.ideal.appidealmateriallookup.controller.DetailPage", {
        formatter: formatter,
        onInit: function () {
            this.getOwnerComponent()
                .getRouter()
                .getRoute("DetailPage")
                .attachPatternMatched(this._onRouteMatched, this);
        },
        _onRouteMatched: function (oEvent) {
            var sPath = decodeURIComponent(
                oEvent.getParameter("arguments").path
            );
            this.getView().bindElement({
                path: sPath
            });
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
            history.go(-1);
        }
    });
});

