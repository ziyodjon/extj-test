Ext.define("MyApp.view.user.AddUser", {
  extend: "Ext.window.Window",
  xtype: "adduserwindow",

  title: "Add User",
  modal: true,
  width: 400,
  layout: "fit",

  requires: ["MyApp.view.user.AddUserController"],

  controller: "adduser",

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
          name: "firstName",
          fieldLabel: "First Name",
        },
        {
          xtype: "textfield",
          name: "lastName",
          fieldLabel: "Last Name",
        },
        {
          xtype: "textfield",
          name: "email",
          fieldLabel: "Email",
          vtype: "email",
          allowBlank: false,
        },
      ],

      buttons: [
        {
          text: "Save",
          formBind: true,
          handler: "onSaveClick",
        },
        {
          text: "Cancel",
          handler: function (btn) {
            btn.up("window").close();
          },
        },
      ],
    },
  ],
});
