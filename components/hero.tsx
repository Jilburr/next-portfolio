"use client";

import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";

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
      typeSpeed: 20,
      backSpeed: 10,
      backDelay: 1200,
      startDelay: 250,
      loop: strings.length > 1,
      showCursor: true,
      cursorChar: "|",
    });
    return () => typed.destroy();
  }, [strings]);

  return (
    <section
      className={`reveal relative mb-12 transition-opacity duration-700 ease-out md:mb-20 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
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
        {strings[0]}
      </h2>
    </section>
  );
}
