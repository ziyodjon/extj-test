Ext.define("MyApp.view.login.LoginController", {
  extend: "Ext.app.ViewController",
  alias: "controller.login",

  onLoginClick: function (btn) {
    var form = btn.up("form");

    if (form.isValid()) {
      var values = form.getValues();

      if (values.username === "admin" && values.password === "123") {
        btn.up("window").close();

        Ext.create("MyApp.view.Main");
      } else {
        Ext.Msg.alert("Error", "Invalid credentials");
      }
    }
  },

  onEnterPress: function (field, e) {
    if (e.getKey() === e.ENTER) {
      this.doLogin();
    }
  },

  doLogin: function () {
    var view = this.getView();
    var form = view.down("form");

    if (!form.isValid()) {
      return;
    }

    var values = form.getValues();

    if (values.username === "admin" && values.password === "123") {
      localStorage.setItem("isLoggedIn", "true");

      view.close();
      Ext.create("MyApp.view.Main");

      Ext.defer(function () {
        localStorage.removeItem("isLoggedIn");

        if (main && !main.destroyed) {
          main.destroy();
        }

        Ext.create("MyApp.view.login.Login");

        Ext.Msg.alert("Session Expired", "You have been logged out.");
      }, 60000);
    }
  },
});
