sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Filter",
    "sap/ui/core/date/UI5Date",
    "sap/ui/model/json/JSONModel",
    "zmasterdetail/util/testformatter" 

], (Controller, MessageBox, MessageToast, Fragment, 
        FilterOperator, Filter, UI5Date, 
        JSONModel, testformatter) => {
    "use strict";

    return Controller.extend("zmasterdetail.controller.Detail01", {

        oField: null,
        oSupplierPopup: null,
        oCityPopup: null,

        _data : {
			// current date in "yyyy-MM-dd" format
			date: UI5Date.getInstance().toISOString().slice(0, 10)
		},
        onInit() {
           
            this.getOwnerComponent().getRouter()
            .getRoute("fruitDetails").attachPatternMatched(this._onRouteMatched, this);

            var oModel = new JSONModel(this._data);
            this.getView().setModel(oModel,"dateModel");

            // You can now access formatter methods here
            var formattedDate = testformatter.formatDate(new Date());
            console.log("formattedDate :  " + formattedDate);

            var status = "A";
            var formattedStatus = testformatter.formatStatus(status);
            console.log("Status:  " + formattedStatus);


        },

        _onRouteMatched: function(oEvent) {
			debugger;
            var sIndex = oEvent.getParameter("arguments").fruitId;
			this.getView().bindElement("/fruits/" + sIndex);

            var testModel = this.getView().getModel("dateModel");
            console.log("Model : " + JSON.stringify(testModel));
		},

        


        onSelectionChange: function(oEvent) {
			var sProductId = oEvent.getSource().getBindingContext().getProperty("productId");
			this.getOwnerComponent().getRouter()
				.navTo("productDetails",
					{orderId:this._orderId, productId: sProductId});
		},

        onF4Help: function(oEvent){
           
            this.oField = oEvent.getSource();
          
            if(!this.oCityPopup){
                //load - is a promise
                //Option 2: Create a local variable where you hold the controller object
                var that = this;
                Fragment.load({
                    id: 'cities',
                    name: 'zmasterdetail.fragments.popup',
                    type: 'XML',
                    controller: this
                })
                //handle once the promise is fulfilled
                .then(
                    //promise function
                    function(oFragment){
                        debugger;
                        //here we will not have access to controller object via this
                        //so to get the this variable as our controller object, we have to pass it
                        //We can access any local variable inside the event handler
                        that.oCityPopup = oFragment;
                        //Change the title
                        that.oCityPopup.setTitle("Choose City");
                        //Now we bind the items aggregation of our popup
                        that.oCityPopup.bindAggregation("items",{
                            path: '/cities',
                            template: new sap.m.StandardListItem({
                                description: '{famousFor}',
                                title: '{name}',
                                icon: 'sap-icon://home'
                            })
                        });
                        //Allow the access of model (liver, heart) to fragment(parasite) through view (immune system)
                        that.getView().addDependent(that.oCityPopup);
                        that.oCityPopup.open();
                    }
                    //Option 1: .bind(this)
                    //in bind(this) we are explicitly passing the controller object to the promise function
                    //so inside the promise function 'this' pointer can access our controller object
                );
                
            }else{
                 this.oCityPopup.open();
            }
            //MessageBox.confirm("This functionality is under construction 👍");
            
        },



        onPopupSelect: function(oEvent){
            //get the id of the object
            var sId = oEvent.getSource().getId();
            console.log("sID ## : " +  sId);
            if (sId.indexOf("cities") != -1){
                //Step 1: get the selected item
                var oSelectedItem = oEvent.getParameter("selectedItem");
                //Step 2 : get the title value from standard list item
                var sTitle = oSelectedItem.getTitle();
                //Step 2: Set the value to the field inside the table
                this.oField.setValue(sTitle);
            }else{
                //Step 1: get all the selected supplier objects
                var aSuppliers = oEvent.getParameter("selectedItems");
                var aFilters = [];
                //Step 2: loop over each and create a filter
                aSuppliers.forEach(function(item){
                    var sTitle = item.getTitle();
                    var oFilter = new Filter("name", FilterOperator.EQ, sTitle);
                    aFilters.push(oFilter);
                });
                //Step 3: Make the filter as OR filter
                var oMainFilter = new Filter({
                    filters: aFilters,
                    and: false
                });
                //Get the supplier table object
                var oTable = this.getView().byId("idSupplierTab");
                //Inject the filter to table ites
                oTable.getBinding("items").filter(oMainFilter);
            }
            
        },


        onFilter: function(){
           
            if(!this.oSupplierPopup){              
                var that = this;
                Fragment.load({
                    id: 'supplier',
                    name: 'zmasterdetail.fragments.popup',
                    type: 'XML',
                    controller: this
                })
                //handle once the promise is fulfilled
                .then(
                    //promise function
                    function(oFragment){
                        debugger;
                        //here we will not have access to controller object via this
                        //so to get the this variable as our controller object, we have to pass it
                        //We can access any local variable inside the event handler
                        that.oSupplierPopup = oFragment;
                        //Set multi select only for supplier
                        that.oSupplierPopup.setMultiSelect(true);
                        //Change the title
                        that.oSupplierPopup.setTitle("Choose Supplier(s)");
                        //Now we bind the items aggregation of our popup
                        that.oSupplierPopup.bindAggregation("items",{
                            path: '/supplier',
                            template: new sap.m.StandardListItem({
                                description: '{city}',
                                title: '{name}',
                                icon: 'sap-icon://supplier'
                            })
                        });
                        //Allow the access of model (liver, heart) to fragment(parasite) through view (immune system)
                        that.getView().addDependent(that.oSupplierPopup);
                        that.oSupplierPopup.open();
                    }
                    //Option 1: .bind(this)
                    //in bind(this) we are explicitly passing the controller object to the promise function
                    //so inside the promise function 'this' pointer can access our controller object
                );
                
            }else{
                 this.oSupplierPopup.open();
            }
            //MessageBox.confirm("This functionality is under construction 👍");
            
        },




    });
});