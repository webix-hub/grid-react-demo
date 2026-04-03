import { useRef } from "react";
// init, resize, update timer
import { useWebixGrid } from "./hooks/useWebixGrid.js";
import { useResizeObserver } from "./hooks/useResizeObserver.js";
import { useSystemTick } from "./hooks/useSystemTick.js";
// Grid columns and data
import { getConfig } from "./config.js";
import { data } from "./data.js";
// custom footer content for Grid
import defineFilters from "./datafilter.js";
// Webix Grid
import * as webix from "webix-grid-gpl";
// Styles
import "/node_modules/webix-grid-gpl/skins/willow.css";
import "./styles.css";

window.webix = webix;
defineFilters();

function GridView() {
  const containerRef = useRef(null);
  const gridRef = useWebixGrid(containerRef, { ...getConfig(), data });

  useResizeObserver(containerRef, () => gridRef.current?.adjust());
  useSystemTick(gridRef);

  return <div ref={containerRef} style={{ height: "100vh" }} />;
}

export default GridView;
