sap.ui.define([
    "sap/ui/core/format/DateFormat",
], function (DateFormat) {
    "use strict";

    return {
        formatDate: function (sDate) {
            if (!sDate) {
                return "";
            }
            var oDateFormat = DateFormat.getDateInstance({
                // pattern: "MMM dd, yyyy HH:mm:ss"
                pattern: "MMM d, yyyy, HH:mm:ss a"
            });
            var oFormattedDate = oDateFormat.format(new Date(sDate));
            return oFormattedDate;
        },
        formatBlankToNA: function (sValue) {
            if (!sValue || sValue === "") {
                return "N/A";
            }
            return sValue;
        },
        formatcodedesc: function (sDesc, sCode) {


            // if (!sDesc || sDesc === "" ||!sDesc || sDesc === "" ) {
            //     return "N/A";
            // }
            // return sValue;

            if (sDesc === undefined || sDesc === "" || sDesc === null || sCode === undefined || sCode === "" || sCode === null) {
                return "N/A";
            }
            return sCode + "(" + sDesc +")";
            // return sCode + " - " + sDesc;
        },
        formatCheckbox: function (sValue) {
            return sValue === "X"; 
        },



        formatDateNew: function (sDate) {
            if (!sDate) {
                return "";
            }

            var oDate = new Date(sDate);

            return DateFormat.getDateInstance({
                pattern: "dd.MM.yyyy"
            }).format(oDate);
        },


         formatStatusType: function (sStatusCode) {
            switch (sStatusCode) {
                case "01":
                    return "Information";
                case "02":
                    return "Warning";
                case "03":
                    return "Error";
                case "04":
                    return "Success";
                default:
                    return "None";
            }
        }



    };
});
