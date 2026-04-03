const getColumns = () => [
  {
    id: "name",
    header: [
      { placeholder: "Room Name", content: "textFilter" },
    ],
    sort: "text",
    width: 150,
    footer: {
          content: "countRows",
        },
  },
  {
    id: "room_type",
    header: [{ placeholder: "Type", content: "selectFilter" }],
    sort: "text",
    footer: {
          content: "systemStatus",
          colspan: 3,
        },
  },
  {
    id: "current_temperature",
    css: "align-right",
    header: [
      {
        text: "Current Temp (°C)",
        placeholder: "Current Temp (°C)",
        content: "textFilter",
      },
    ],
    sort: "int",
    width: 150,
  },
  {
    id: "target_temperature",
    css: "align-right",
    header: "Target Temp (°C)",
    sort: "int",
    width: 160,
  },
  {
    id: "system_status",
    header: "Status",
    sort: "text",
    tooltip: "#system_status#",
    css: { "text-align": "center" },
    template: function (obj) {
      return `<div class="status-badge status-light-${obj.system_status}">
                  <span class="status-text">${obj.system_status}</span>
                </div>`;
    },
  },
  {
    id: "temperature_history",
    header: "Temp History",
    template: function () {
      let template = webix.Sparklines.getTemplate({
        type: "line",
        color: "#2563eb",
      });
      return template.apply(this, arguments);
    },
    tooltip: function (obj, common, value) {
      return value || "";
    },
    minWidth: 180,
    fillspace: true,
  },
  {
    id: "last_updated",
    format: webix.Date.dateToStr("%M %d, %Y %H:%i:%s"),
    header: "Last Updated",
    sort: "date",
    width: 160,
  },
  {
    id: "installed",
    format: webix.Date.dateToStr("%M %d, %Y"),
    header: [{ placeholder: "Installation date", content: "textFilter" }],
    sort: "date",
    width: 140,
  },
];

export const getConfig = () => ({
  leftSplit: webix.env.mobile ? 0 : 1,
  sort: "multi",
  select: "row",
  drag: "order",
  dragColumn: "order",
  tooltip: true,
  footer: true,
  css: "custom",
  resizeColumn: { icon: true },
  columns: getColumns(),
  scheme: {
    $init: function (obj) {
      obj.last_updated = new Date(obj.last_updated);
      obj.installed = new Date(obj.installed);
    },
  },
  ready: function () {
    this.sort([
      { by: "target_temperature", dir: "desc" },
      { by: "system_status", dir: "desc" }
    ]);
    this.markSorting("target_temperature", "desc");
    this.markSorting("system_status", "desc", true);
  },
});
