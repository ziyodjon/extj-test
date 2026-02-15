Ext.define("MyApp.store.Users", {
  extend: "Ext.data.Store",
  alias: "store.users",

  model: "MyApp.model.User",

  pageSize: 30,
  autoLoad: true,
  remoteSort: true,

  proxy: {
    type: "ajax",
    url: "https://dummyjson.com/users",

    pageParam: undefined,
    startParam: "skip",
    limitParam: "limit",

    simpleSortMode: true,

    reader: {
      type: "json",
      rootProperty: "users",
      totalProperty: "total",
    },
  },
});
