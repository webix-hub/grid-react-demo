import { useEffect, useRef } from "react";

export function useWebixGrid(containerRef, config) {
  const gridRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    gridRef.current = webix.grid({ ...config, container });

    return () => {
      gridRef.current?.destructor();
      gridRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initialize Grid once on mount only
  }, []);

  return gridRef;
}
