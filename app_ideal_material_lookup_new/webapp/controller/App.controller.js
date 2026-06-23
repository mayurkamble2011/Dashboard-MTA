sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], (BaseController, JSONModel) => {
  "use strict";

  return BaseController.extend("com.ibs.ideal.appidealmateriallookupnew.controller.App", {
     onInit() {
        var oModel = new JSONModel({
        layout: "OneColumn"
      });
      this.getView().setModel(oModel, "appView")
      }
  });
});