"use client";

import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import { HeroField } from "./hero-field";

type Props = {
  /** Phrases to type. The first is also rendered (invisibly) as a spacer to reserve height. */
  strings: string[];
};

const HERO_CLASSES =
  "text-[3rem] font-bold leading-[0.95] tracking-tight md:text-[5.5rem] lg:text-[6.5rem]";

export function Hero({ strings }: Props) {
  const el = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!el.current) return;
    const typed = new Typed(el.current, {
      strings,
      typeSpeed: 26,
      backSpeed: 14,
      backDelay: 2400,
      startDelay: 250,
      loop: strings.length > 1,
      showCursor: true,
      cursorChar: "|",
    });
    return () => typed.destroy();
  }, [strings]);

  // Reserve height for the longest line so the layout never jumps mid-loop.
  const spacer = strings.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <section
      className={`reveal relative mb-10 flex min-h-[72svh] flex-col justify-center transition-opacity duration-700 ease-out md:mb-14 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Interactive dot field behind everything */}
      <HeroField />

      {/* Availability badge */}
      <p className="relative z-10 mb-8 flex items-center gap-3 text-sm font-bold uppercase tracking-widest">
        <span className="relative inline-block h-2.5 w-2.5">
          <span className="ping-dot absolute inset-0 rounded-full" />
          <span className="absolute inset-0 rounded-full bg-foreground" />
        </span>
        Currently building at BridgeFund, Amsterdam
      </p>

      <div className="relative z-10">
        {/* Typed text, absolutely positioned over the spacer */}
        <h2 className={`absolute inset-0 ${HERO_CLASSES}`}>
          <span ref={el} aria-live="polite" />
        </h2>
        {/*
          Spacer reserves the final height so nothing jumps while typing.
          It's invisible when JS runs (the typed text shows instead); the
          <noscript> rule in the layout flips it visible as the fallback.
        */}
        <h2 className={`hero-spacer invisible ${HERO_CLASSES}`} aria-hidden="true">
          {spacer}
        </h2>
      </div>

      {/* Scroll hint */}
      <a
        href="#journey"
        aria-label="Scroll to the journey section"
        className="float-y relative z-10 mt-14 inline-flex w-fit items-center gap-2 text-sm font-bold uppercase tracking-widest"
      >
        Scroll
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
        </svg>
      </a>
    </section>
  );
}
