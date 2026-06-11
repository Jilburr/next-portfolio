"use client";

import { useRef, type ReactNode } from "react";

/**
 * Card that tilts in 3D toward the pointer and snaps back on leave.
 * Pure CSS transform driven by mousemove; inert on touch / reduced motion.
 */
export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${py * -5}deg) rotateY(${px * 5}deg) translateY(-2px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`rounded-2xl border-2 border-foreground bg-background p-6 shadow-[6px_6px_0_0_var(--foreground)] transition-transform duration-200 ease-out will-change-transform md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}
