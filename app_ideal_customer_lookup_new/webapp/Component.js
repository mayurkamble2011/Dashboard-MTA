// sap.ui.define([
//     "sap/ui/core/UIComponent",
//     "com/ibs/ideal/appidealcustomerlookupnew/model/models"
// ], (UIComponent, models) => {
//     "use strict";

//     return UIComponent.extend("com.ibs.ideal.appidealcustomerlookupnew.Component", {
//         metadata: {
//             manifest: "json",
//             interfaces: [
//                 "sap.ui.core.IAsyncContentCreation"
//             ]
//         },

//         init() {
//             // call the base component's init function
//             UIComponent.prototype.init.apply(this, arguments);

//             // set the device model
//             this.setModel(models.createDeviceModel(), "device");

//             // enable routing
//             this.getRouter().initialize();
//         }
//     });
// });

sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/ibs/ideal/appidealcustomerlookupnew/model/models",
    "sap/f/library",
    "sap/f/FlexibleColumnLayoutSemanticHelper",
    "sap/m/MessageBox",
    "sap/ui/core/routing/HashChanger"
], (UIComponent, models, library, FlexibleColumnLayoutSemanticHelper, MessageBox, HashChanger) => {
    "use strict";
    var LayoutType = library.LayoutType, context;

    return UIComponent.extend("com.ibs.ideal.appidealcustomerlookupnew.Component", {
        metadata: {
            manifest: "json",
            config: {
                fullWidth: true
            },
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            HashChanger.getInstance().replaceHash("");
            context = this;
            // UIComponent.prototype.init.apply(context, arguments);
            // context.setModel(models.createDeviceModel(), "device");
            // // context.setModel(models.createPropertyModel(), "PropertyModel");
            // context.i18n = context.getModel("i18n");
            // const host = window.location.hostname;
            // const isBASPreview =
            //     host.includes("applicationstudio.cloud.sap") &&
            //     host.includes("workspaces") &&
            //     host.includes("port");

            // if (isBASPreview) {
            //     context.getRouter().initialize();
            // } else {
            //     context._checkMaintenanceAlert();
            // }

            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        },

        _getRuntimeBaseURL() {
            var appId = context.getManifestEntry("/sap.app/id");
            var appPath = appId.replace(/\./g, "/");
            var appModulePath = sap.ui.require.toUrl(appPath);
            return appModulePath;
        },

        // _showMaintenanceAlert: function (oData, context) {

        //     var sShortMsg =
        //         context.i18n.getProperty("maintenanceShortMsg") + "\n\n" +
        //         context.i18n.getProperty("maintenanceWindow") + "\n\n" +
        //         context.i18n.getProperty("maintenanceFrom") + ": " + context.formatTimestampLocal(oData.START_DATE) + "\n" +
        //         context.i18n.getProperty("maintenanceTo") + ": " + context.formatTimestampLocal(oData.END_DATE);

        //     var sDetailMsg =
        //         context.i18n.getProperty("maintenanceDetailTitle") + "\n\n" +
        //         context.i18n.getProperty("maintenanceDetailDesc") + "\n\n";

        //     var aWindows = JSON.parse(oData.ITEMS);
        //     aWindows.forEach(function (oWin, i) {
        //         sDetailMsg += (i + 1) + ". " + oWin.DESCRIPTION + "\n\n";
        //         sDetailMsg += "   ● " + context.i18n.getProperty("maintenanceFrom") + ": " + context.formatTimestampLocal(oWin.START_DATE) + "\n";
        //         sDetailMsg += "   ● " + context.i18n.getProperty("maintenanceTo") + ": " + context.formatTimestampLocal(oWin.END_DATE) + "\n\n";
        //     });

        //     var remainingMsg =
        //         context.i18n.getProperty("maintenanceImpact") + "\n\n" +
        //         context.i18n.getProperty("maintenanceImpactLine1") + "\n" +
        //         context.i18n.getProperty("maintenanceImpactLine2") + "\n\n" +
        //         context.i18n.getProperty("maintenanceAction") + "\n\n" +
        //         context.i18n.getProperty("maintenanceActionLine1") + "\n" +
        //         context.i18n.getProperty("maintenanceActionLine2") + "\n\n" +
        //         context.i18n.getProperty("maintenanceSupport");

        //     var finalMsg = sDetailMsg += remainingMsg;

        //     MessageBox.warning(sShortMsg, {
        //         title: context.i18n.getProperty("maintenanceTitle"),
        //         actions: [
        //             context.i18n.getProperty("maintenanceReadMore"),
        //             MessageBox.Action.CLOSE
        //         ],
        //         emphasizedAction: context.i18n.getProperty("maintenanceReadMore"),

        //         onClose: function (sAction) {
        //             if (sAction === context.i18n.getProperty("maintenanceReadMore")) {
        //                 MessageBox.show(finalMsg, {
        //                     icon: MessageBox.Icon.INFORMATION,
        //                     title: context.i18n.getProperty("maintenanceDetailsTitle"),
        //                     actions: [MessageBox.Action.CLOSE]
        //                 });
        //             }
        //         }
        //     });
        // },

        // _checkMaintenanceAlert() {

        //     $.ajax({
        //         url: context._getRuntimeBaseURL() + "/odata/v4/customer-master/CheckMaintenanceStatus",
        //         type: 'GET',
        //         contentType: 'application/json',

        //         success: function (oData) {
        //             if (oData.IS_ACTIVE === false) {
        //                 context.getRouter().initialize();
        //             } else {
        //                 context._showMaintenanceAlert(oData, context);
        //             }
        //         },

        //         error: function (error) {
        //             context.getRouter().initialize();

        //             var oXMLMsg, oXML;
        //             if (context.isValidJsonString(error.responseText)) {
        //                 oXML = JSON.parse(error.responseText);
        //                 oXMLMsg = oXML.error["message"];
        //             } else {
        //                 oXMLMsg = error.responseText;
        //             }

        //             MessageBox.error(oXMLMsg);
        //         }
        //     });
        // },

        // isValidJsonString: function (sDataString) {
		// 	var value = null;
		// 	var oArrObj = null;
		// 	var sErrorMessage = "";
		// 	try {
		// 		if (sDataString === null || sDataString === "" || sDataString === undefined) {
		// 			throw "No data found.";
		// 		}

		// 		value = JSON.parse(sDataString);
		// 		if (toString.call(value) === '[object Object]' && Object.keys(value).length > 0) {
		// 			return true;
		// 		} else {
		// 			throw "Error";
		// 		}
		// 	} catch (errorMsg) {
		// 		if (errorMsg === "No data found.") {
		// 			sErrorMessage = errorMsg;
		// 		} else {
		// 			sErrorMessage = "Invalid JSON data."
		// 		}
		// 		return false;
		// 	}
		// 	return true;
		// },

        // getHelper: function () {
        //     var oFCL = this.getRootControl().byId("layout"),
        //         oParams = new URLSearchParams(window.location.search),
        //         oSettings = {
        //             defaultTwoColumnLayoutType: LayoutType.TwoColumnsMidExpanded,
        //             defaultThreeColumnLayoutType: LayoutType.ThreeColumnsMidExpanded,
        //             initialColumnsCount: 2,
        //             maxColumnsCount: oParams.get("max")
        //         };

        //     return FlexibleColumnLayoutSemanticHelper.getInstanceFor(oFCL, oSettings);
        // },

        formatTimestampLocal: function (utcValue) {
            if (!utcValue) return "";

            const isoUtc = utcValue.replace(" ", "T").substring(0, 23) + "Z";
            const date = new Date(isoUtc);

            return date.toLocaleString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            });
        }

      
    });
});