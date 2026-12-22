"use client";

import { useCallback, useEffect, useRef } from "react";

/** Stops the page behind an open dialog from scrolling, without a jump when the scrollbar goes. */
export function useScrollLock() {
  const locked = useRef(false);
  const lock = useCallback((on: boolean) => {
    if (on === locked.current) return;
    locked.current = on;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = on ? "hidden" : "";
    root.style.paddingRight = on && gap > 0 ? `${gap}px` : "";
  }, []);
  useEffect(() => () => lock(false), [lock]);
  return lock;
}
