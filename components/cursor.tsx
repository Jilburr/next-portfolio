"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: a solid dot that tracks the pointer and a lagging ring that
 * eases after it. Both invert over dark sections via mix-blend-difference and
 * scale up over interactive elements. Only activates for fine pointers, and
 * never when the user prefers reduced motion.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = globalThis.matchMedia("(pointer: fine)").matches;
    const reduce = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add("has-custom-cursor");
    dot.style.opacity = "0";
    ring.style.opacity = "0";

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      hovering =
        e.target instanceof Element &&
        !!e.target.closest("a, button, [data-cursor-grow]");
    };

    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${hovering ? 0.5 : 1})`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${hovering ? 2.2 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    globalThis.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      globalThis.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  const base =
    "pointer-events-none fixed left-0 top-0 z-[100] rounded-full opacity-0 mix-blend-difference";

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`${base} h-2.5 w-2.5 bg-white`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`${base} h-9 w-9 border border-white transition-[height,width] duration-200`}
      />
    </>
  );
}
