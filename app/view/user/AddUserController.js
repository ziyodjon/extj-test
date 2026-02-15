Ext.define("MyApp.view.user.AddUserController", {
  extend: "Ext.app.ViewController",
  alias: "controller.adduser",

  onSaveClick: function (btn) {
    var view = this.getView();
    var form = view.down("form");

    if (!form.isValid()) {
      return;
    }

    var values = form.getValues();

    console.log("Values", values);

    Ext.Ajax.request({
      url: "https://dummyjson.com/users/add",
      method: "POST",

      jsonData: values, // ← отправляем JSON

      success: function (response) {
        var data = Ext.decode(response.responseText);

        // получаем store из grid
        var grid = Ext.ComponentQuery.query("grid")[0];
        grid.getStore().add(data);

        Ext.toast({
          title: "Success",
          html: `User <b>${values.firstName} ${values.lastName}</b> added successfully`,
          align: "tr",
        });

        view.close();
      },

      failure: function () {
        Ext.Msg.alert("Error", "Failed to add user");
      },
    });
  },
});
