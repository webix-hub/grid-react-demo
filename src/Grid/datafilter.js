export default function defineFilters() {
  webix.ui.datafilter.systemStatus = {
    startTime: Date.now(),
    node: null,
    render() {
      return "<div class='system-status-footer'></div>";
    },
    refresh(master, node) {
      this.node = node;
      this.update(master);
    },
    update() {
      if (!this.node) return;
      const sec = Math.floor((Date.now() - this.startTime) / 1000);
      const h = String(Math.floor(sec / 3600)).padStart(2, "0");
      const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      this.node.innerHTML = `
                      System running: ${h}:${m}:${s}, 
                      <span style='color:#4ade80;'>0 issues detected</span>
                  `;
    },
  };

  webix.ui.datafilter.countRows = webix.extend(
    {
      refresh: function (master, node) {
        node.innerHTML = "Total rooms: " + master.count();
      },
    },
    webix.ui.datafilter.summColumn,
  );
}
