import { useEffect } from "react";

export function useSystemTick(gridRef, intervalMs = 1000) {
  useEffect(() => {
    const tickInterval = setInterval(() => {
      webix.callEvent("system:tick", []);
    }, intervalMs);

    // systemStatus.update surely can be called in tickInterval directly, it's just a showcase of API
    const tickHandler = webix.attachEvent("system:tick", () => {
      if (gridRef.current) webix.ui.datafilter.systemStatus.update(gridRef.current);
    });

    return () => {
      clearInterval(tickInterval);
      webix.detachEvent(tickHandler);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- gridRef is stable, intervalMs does not changes in this demo
  }, [intervalMs]);
}
