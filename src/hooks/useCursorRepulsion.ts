"use client";

import { useEffect, useRef } from "react";

export interface SandboxPointerState {
  active: boolean;
  isTouch: boolean;
  x: number; // relative to sandbox left
  y: number; // relative to sandbox top
  vx: number;
  vy: number;
  sandboxWidth: number;
  sandboxHeight: number;
}

/**
 * Tracks cursor/touch position relative to the Tech Stack sandbox container.
 * Uses passive listeners and caches sandbox dimensions on resize/scroll to avoid per-frame reflows.
 */
export function useCursorRepulsion(
  sandboxRef: React.RefObject<HTMLDivElement | null>
) {
  const pointerRef = useRef<SandboxPointerState>({
    active: false,
    isTouch: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    sandboxWidth: 0,
    sandboxHeight: 0,
  });

  useEffect(() => {
    const sandboxEl = sandboxRef.current;
    if (!sandboxEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let cachedRect = sandboxEl.getBoundingClientRect();
    pointerRef.current.sandboxWidth = cachedRect.width;
    pointerRef.current.sandboxHeight = cachedRect.height;

    const updateRect = () => {
      cachedRect = sandboxEl.getBoundingClientRect();
      pointerRef.current.sandboxWidth = cachedRect.width;
      pointerRef.current.sandboxHeight = cachedRect.height;
    };

    const ro = new ResizeObserver(updateRect);
    ro.observe(sandboxEl);
    window.addEventListener("scroll", updateRect, { passive: true });

    let touchTimeout: ReturnType<typeof setTimeout> | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX - cachedRect.left;
      const ny = e.clientY - cachedRect.top;

      pointerRef.current.vx = nx - pointerRef.current.x;
      pointerRef.current.vy = ny - pointerRef.current.y;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      pointerRef.current.active = true;
      pointerRef.current.isTouch = false;
    };

    const handlePointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.active = false;
      pointerRef.current.vx = 0;
      pointerRef.current.vy = 0;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      updateRect();
      pointerRef.current.x = e.clientX - cachedRect.left;
      pointerRef.current.y = e.clientY - cachedRect.top;
      pointerRef.current.active = true;
      pointerRef.current.isTouch = true;

      if (touchTimeout) clearTimeout(touchTimeout);
      touchTimeout = setTimeout(() => {
        pointerRef.current.active = false;
      }, 650);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      if (touchTimeout) clearTimeout(touchTimeout);
      touchTimeout = setTimeout(() => {
        pointerRef.current.active = false;
      }, 300);
    };

    sandboxEl.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    sandboxEl.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    sandboxEl.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    sandboxEl.addEventListener("pointerup", handlePointerUp, {
      passive: true,
    });
    sandboxEl.addEventListener("pointercancel", handlePointerUp, {
      passive: true,
    });

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", updateRect);
      if (touchTimeout) clearTimeout(touchTimeout);
      sandboxEl.removeEventListener("pointermove", handlePointerMove);
      sandboxEl.removeEventListener("pointerleave", handlePointerLeave);
      sandboxEl.removeEventListener("pointerdown", handlePointerDown);
      sandboxEl.removeEventListener("pointerup", handlePointerUp);
      sandboxEl.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [sandboxRef]);

  return pointerRef;
}
