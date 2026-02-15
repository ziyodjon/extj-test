Ext.define("MyApp.view.Main", {
  extend: "Ext.container.Viewport",

  requires: ["MyApp.store.Users", "MyApp.view.user.AddUser"],

  layout: "fit",

  items: [
    {
      xtype: "grid",
      title: "Users List",

      store: {
        type: "users",
      },

      columns: [
        {
          text: "FirstName",
          dataIndex: "firstName",
          flex: 1,
          sortable: true,
          editor: "textfield",
        },
        {
          text: "LastName",
          dataIndex: "lastName",
          flex: 1,
          sortable: true,
          editor: "textfield",
        },
        {
          text: "Email",
          dataIndex: "email",
          flex: 1,
          sortable: true,
          editor: "textfield",
        },
      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        listeners: {
          beforerender: function (toolbar) {
            var grid = toolbar.up("grid");
            toolbar.setStore(grid.getStore());
          },
        },
      },
      tbar: [
        {
          text: "Add User",
          //   iconCls: "x-fa fa-plus",
          //   icon: "resources/icons/add.png",
          handler: function () {
            Ext.create("MyApp.view.user.AddUser").show();
          },
        },
        {
          text: "Delete User",
          handler: function (btn) {
            var grid = btn.up("grid");
            var selection = grid.getSelection();

            if (!selection.length) {
              Ext.Msg.alert("Error", "Select a user first");
              return;
            }

            Ext.Msg.show({
              title: "Delete",
              message: "Delete selected user?",
              buttons: Ext.Msg.OKCANCEL,
              icon: Ext.Msg.WARNING,
              fn: function (button) {
                if (button === "ok") {
                  grid.getStore().remove(selection);
                }
              },
            });
          },
        },
      ],

      plugins: {
        ptype: "cellediting",
        clicksToEdit: 2,
      },
    },
  ],
});
