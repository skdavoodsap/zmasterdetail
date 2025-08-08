    // myapp/model/formatter.js
    sap.ui.define([
        "sap/ui/core/format/DateFormat"


    ], function(DateFormat) {
        "use strict";
        return {
            formatDate: function(vDate) {
                if (vDate) {
                    debugger;
                    var oDateFormat = DateFormat.getDateInstance();
                    return oDateFormat.format(new Date(vDate));
                }
                return "";
            },
            formatStatus: function(sStatus) {
                switch (sStatus) {
                    case "A":
                        return "Active";
                    case "I":
                        return "Inactive";
                    default:
                        return "Unknown";
                }
            }
        };
    });