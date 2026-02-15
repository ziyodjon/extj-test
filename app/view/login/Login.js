Ext.define("MyApp.view.login.Login", {
  extend: "Ext.window.Window",
  xtype: "loginwindow",

  requires: ["MyApp.view.login.LoginController"],

  controller: "login",

  title: "Login",
  modal: true,
  closable: false,
  autoShow: true,
  width: 350,

  items: [
    {
      xtype: "form",
      bodyPadding: 15,
      defaults: {
        anchor: "100%",
        allowBlank: false,
      },

      items: [
        {
          xtype: "textfield",
          name: "username",
          fieldLabel: "Username",
          listeners: {
            specialkey: "onEnterPress",
          },
        },
        {
          xtype: "textfield",
          inputType: "password",
          name: "password",
          fieldLabel: "Password",
          listeners: {
            specialkey: "onEnterPress",
          },
        },
      ],

      buttons: [
        {
          text: "Login",
          handler: "onLoginClick",
        },
      ],
    },
  ],
});
