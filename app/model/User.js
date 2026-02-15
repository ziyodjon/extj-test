Ext.define("MyApp.model.User", {
  extend: "Ext.data.Model",

  fields: [
    { name: "firstName", type: "string" },
    { name: "lastName", type: "string" },
    { name: "email", type: "string" },
  ],
});
