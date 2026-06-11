"use client";

import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/lib/content";

const DOTS = 5;

/**
 * A skill rendered as a 5-dot rating (level 0–100 → 0–5 dots) that cascades
 * filled-in once it scrolls into view. Starts filled for no-JS / SSR.
 */
export function SkillDots({ skill }: { skill: Skill }) {
  const filled = Math.max(0, Math.min(DOTS, Math.round(skill.level / (100 / DOTS))));
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") return;
    setActive(false);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="skill-row flex items-center justify-between gap-4 py-1.5"
      role="meter"
      aria-valuenow={skill.level}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={skill.name}
    >
      <span className="text-base font-light leading-snug md:text-lg">
        {skill.name}
      </span>
      <span aria-hidden="true" className="flex shrink-0 gap-1.5">
        {Array.from({ length: DOTS }, (_, i) => (
          <span
            key={i}
            style={{ transitionDelay: `${i * 80}ms`, animationDelay: `${i * 60}ms` }}
            className={`skill-dot h-2.5 w-2.5 rounded-full border border-foreground transition-all duration-300 ease-out ${
              active && i < filled
                ? "scale-100 bg-foreground"
                : active
                  ? "scale-100 bg-transparent"
                  : "scale-50 bg-transparent"
            }`}
          />
        ))}
      </span>
    </div>
  );
}
