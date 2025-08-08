sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/Device",
	"zmasterdetail/util/formatter"
], (Controller, Device, Formatter) => {
    "use strict";

    return Controller.extend("zmasterdetail.controller.MasterView", {
		formatter: Formatter,
        onInit() {

			this.oRouter = this.getOwnerComponent().getRouter();

          //  this.getOwnerComponent().getRouter()
           // .getRoute("RouteMasterView").attachPatternMatched(this._onRouteMatched, this);

        },

        _onRouteMatched: function(oEvent) {
			/*
			* Navigate to the first item by default only on desktop and tablet (but not phone).
			* Note that item selection is not handled as it is
			* out of scope of this sample
			*/
			if (!Device.system.phone) {
				this.getOwnerComponent().getRouter()
					.navTo("orderDetails", {orderId: 0}, true);
			}
		},
        onSelectionChange: function(oEvent) {
            debugger;
			var sOrderId = oEvent.getSource().getSelectedItem().getBindingContext().getProperty("orderId");
			this.getOwnerComponent().getRouter()
				.navTo("orderDetails",
					{orderId:sOrderId},
					!Device.system.phone);
		},

		onNext: function (sIndex){
			//TODO: Implement navigation to View2 
			//calling mother -- split app view1 ==> masterSection ==> splitApp
			//var oAppCon = this.getView().getParent().getParent();
			//navigate to view2
			//oAppCon.toDetail("idView2");
			this.oRouter.navTo("fruitDetails",{ fruitId: sIndex });
		},

		onItemPress: function(oEvent){
			//Step 1: get the object of the listItem on which user clicked
			var oListItem = oEvent.getParameter("listItem");
			//Extra: get the data of selected itema and print
			var sText = oListItem.getTitle();
			console.log(sText);
			//Step 2: Get the path of the element
			var sPath = oListItem.getBindingContextPath();
			console.log("sPath : "  + sPath);
			//extract the index from path e.g. inp = /fruits/3 => ["fruits","3"] ==> 3
			var sIndex = sPath.split("/")[sPath.split("/").length - 1];
			//Step 3: get the object of V2
			//var oView2 = this.getView().getParent().getPage("idView2");
			//We are using Split App container control View1==>MasterSection==>SplitApp==>DetailSection==>View2
			//var oView2 = this.getView().getParent().getParent().getDetailPage("idView2");
			//Step 4: Element binding - compare with simpleForm receiving Element path from table row Select
			//oView2.bindElement(sPath)
			//Navigate to View2

			console.log("sIndex : " + sIndex   );
			this.onNext(sIndex);
		}


    });
});