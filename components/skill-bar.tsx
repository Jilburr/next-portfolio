"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Skill } from "@/lib/content";

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function SkillBar({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement>(null);
  // Start filled so no-JS / pre-hydration markup shows the real value.
  const [width, setWidth] = useState(skill.level);
  const [animate, setAnimate] = useState(false);

  // Before paint, collapse to 0 (only when we'll actually animate).
  useIsomorphicLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") return;
    setWidth(0);
    setAnimate(true);
  }, []);

  // Fill up when the bar scrolls into view.
  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setWidth(skill.level);
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animate, skill.level]);

  return (
    <div className="grid grid-cols-1 items-center gap-x-6 gap-y-1 sm:grid-cols-[7fr_5fr]">
      <span className="text-lg font-light">{skill.name}</span>
      <div ref={ref} className="flex items-center">
        <div className="h-[15px] w-full overflow-hidden rounded-[10px] border border-foreground bg-background">
          <div
            className="skill-fill h-full rounded-[inherit] bg-foreground transition-[width] duration-1000 ease-out"
            style={{ width: `${width}%` }}
            role="progressbar"
            aria-valuenow={skill.level}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={skill.name}
          />
        </div>
      </div>
    </div>
  );
}
