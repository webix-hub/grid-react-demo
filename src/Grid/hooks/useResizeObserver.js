import { useEffect, useRef } from "react";

export function useResizeObserver(containerRef, callback, debounceMs = 50) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let timeout;
    const observer = new ResizeObserver(() => {
      clearTimeout(timeout);
      timeout = setTimeout(() => callbackRef.current(), debounceMs);
    });
    observer.observe(container);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- containerRef is stable, callback stored in ref
  }, [debounceMs]);
}
