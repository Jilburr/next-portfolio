"use client";

import { useEffect, useRef } from "react";
import type { Experience } from "@/lib/content";
import { Reveal } from "./reveal";

/**
 * Vertical timeline whose spine draws itself as you scroll through the
 * section. The current ("ATM") entry gets a pulsing dot.
 */
export function ExperienceTimeline({ items }: Readonly<{ items: Experience[] }>) {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line) return;

    if (globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.style.height = "100%";
      return;
    }

    let raf = 0;
    const update = () => {
      const rect = list.getBoundingClientRect();
      // Start drawing when the list top crosses 80% of the viewport,
      // finish when its bottom reaches the middle.
      const start = globalThis.innerHeight * 0.8;
      const end = globalThis.innerHeight * 0.5;
      const total = rect.height + (start - end);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
      line.style.height = `${progress * 100}%`;
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    globalThis.addEventListener("scroll", onScroll, { passive: true });
    globalThis.addEventListener("resize", onScroll);
    return () => {
      globalThis.removeEventListener("scroll", onScroll);
      globalThis.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol ref={listRef} className="relative ml-2">
      {/* Faint full track + the drawn spine on top */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-px bg-foreground/15"
      />
      <span
        ref={lineRef}
        aria-hidden="true"
        className="absolute left-0 top-0 w-px bg-foreground"
        style={{ height: 0 }}
      />
      {items.map((item, i) => {
        const current = item.label === "ATM";
        return (
          <Reveal
            as="li"
            key={item.label}
            delay={i * 90}
            className="group relative pb-14 pl-8 last:pb-0 sm:pl-12"
          >
            {/* Dot on the line */}
            <span
              aria-hidden="true"
              className="absolute left-[-7px] top-1 inline-block h-3.5 w-3.5"
            >
              {current ? <span className="ping-dot absolute inset-0 rounded-full" /> : null}
              <span className="absolute inset-0 rounded-full border-2 border-foreground bg-background transition-colors duration-300 group-hover:bg-foreground" />
            </span>
            <span className="block text-sm font-bold uppercase tracking-widest opacity-70">
              {item.label}
            </span>
            {item.company ? (
              <h3 className="mt-1 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                {item.company}
              </h3>
            ) : null}
            {item.body
              ? item.body.split(/\n{2,}/).map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 max-w-2xl text-lg font-light leading-relaxed first:mt-2"
                  >
                    {paragraph}
                  </p>
                ))
              : null}
          </Reveal>
        );
      })}
    </ol>
  );
}
