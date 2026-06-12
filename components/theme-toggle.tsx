"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MoonIcon } from "./icons/moon";
import { SunIcon } from "./icons/sun";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
}

/** Sun / moon toggle that persists preference to localStorage. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = globalThis.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const isDark = stored === "dark" || (stored === null && prefersDark);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;

    // Pin the clip-path origin to the button centre before the transition starts.
    const btn = buttonRef.current;
    if (btn) {
      const { left, top, width, height } = btn.getBoundingClientRect();
      document.documentElement.style.setProperty("--vt-x", `${left + width / 2}px`);
      document.documentElement.style.setProperty("--vt-y", `${top + height / 2}px`);
    }

    const apply = () => {
      flushSync(() => setDark(next));
      applyTheme(next);
    };

    const prefersReduced = globalThis.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!prefersReduced && "startViewTransition" in document) {
      (document as Document & { startViewTransition: (cb: () => void) => void })
        .startViewTransition(apply);
    } else {
      apply();
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
    >
      {dark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
    </button>
  );
}
