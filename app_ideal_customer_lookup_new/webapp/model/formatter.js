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

            if (sDesc === undefined || sDesc === "" || sDesc === null || sCode === undefined || sCode === "" || sCode === null) {
                return "N/A";
            }
            return sCode + " - " + sDesc;
        },
        formatCodeDesc: function (sDesc, sCode) {

            if (!sDesc && !sCode) {
                return "NA";
            }

            if (sDesc && sCode) {
                return sDesc + " (" + sCode + ")";
            }

            return sDesc || sCode;
        }



    };
});
