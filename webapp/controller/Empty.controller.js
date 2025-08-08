sap.ui.define(
    ["sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
    ], 
    function (Controller, MessageBox) {
        return Controller.extend("zmasterdetail.controller.Empty", {
            onInit() {
                debugger;
    
            },
            onpressButton : function(){
                var value = this.getView().byId("idInput01").getValue();
                MessageBox.success("Value :" + value)
            } 
            
        });
    }
);