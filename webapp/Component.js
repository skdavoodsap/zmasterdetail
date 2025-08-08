sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",    
    "sap/ui/Device",
    "zmasterdetail/model/models"  


], (UIComponent, JSONModel, Device, models) => {
    "use strict";

    return UIComponent.extend("zmasterdetail.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {

            //var oModel = new JSONModel("/controller/data.json");
            var oModel = new JSONModel("/model/fruits.json");
			this.setModel(oModel);
			this.setModel(this.createDeviceModel(), "device");


            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        },

        createDeviceModel : function () {
			var oModel = new JSONModel(Device);
			oModel.setDefaultBindingMode("OneWay");
			return oModel;
		}


    });
});