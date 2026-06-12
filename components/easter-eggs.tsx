"use client";

import { useEffect, useState } from "react";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const PARTY_EMOJIS = ["🐱", "⚡", "💛", "☕", "🚀"];

/** Show a toast from anywhere: globalThis.dispatchEvent(new CustomEvent("egg-toast", { detail: "..." })) */
export function toast(message: string) {
  globalThis.dispatchEvent(new CustomEvent("egg-toast", { detail: message }));
}

/**
 * Invisible component that wires up the site's easter eggs:
 * - styled console message for fellow devs
 * - tab title wink when you switch away
 * - click ripples (fine pointers, motion allowed)
 * - Konami code → party mode (emoji rain + hue wobble)
 * - a shared toast for egg discoveries
 */
export function EasterEggs() {
  const [message, setMessage] = useState<string | null>(null);

  // Toast plumbing
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 3200);
    };
    globalThis.addEventListener("egg-toast", onToast);
    return () => {
      globalThis.removeEventListener("egg-toast", onToast);
      clearTimeout(timer);
    };
  }, []);

  // Console note for the curious
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log(
      "%c JILBERT.NL %c\n\nPeeking under the hood? I like you already.\nThis site is Next.js + Tailwind, content in markdown, zero CMS.\nTry the Konami code (↑↑↓↓←→←→BA) for a good time.\n\n→ https://www.linkedin.com/in/jilbert/",
      "background:#fefc52;color:#000;font-weight:bold;font-size:16px;padding:4px 8px;border-radius:4px",
      "color:inherit",
    );
  }, []);

  // Tab title wink
  useEffect(() => {
    const original = document.title;
    const onVisibility = () => {
      document.title = document.hidden ? "👀 Psst… come back" : original;
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.title = original;
    };
  }, []);

  // Click ripples
  useEffect(() => {
    const fine = globalThis.matchMedia("(pointer: fine)").matches;
    const reduce = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    };
    globalThis.addEventListener("click", onClick);
    return () => globalThis.removeEventListener("click", onClick);
  }, []);

  // Konami code → party mode
  useEffect(() => {
    let progress = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const nextProgress = key === KONAMI[progress] ? progress + 1 : 0;
      progress = nextProgress === 0 && key === KONAMI[0] ? 1 : nextProgress;
      if (progress === KONAMI.length) {
        progress = 0;
        throwParty();
      }
    };
    globalThis.addEventListener("keydown", onKey);
    return () => globalThis.removeEventListener("keydown", onKey);
  }, []);

  return message ? (
    <output
      className="egg-toast fixed bottom-6 left-1/2 z-110 -translate-x-1/2 rounded-full bg-foreground px-6 py-3 text-sm font-bold uppercase tracking-widest text-background shadow-[4px_4px_0_0_rgba(0,0,0,0.25)]"
    >
      {message}
    </output>
  ) : null;
}

function throwParty() {
  const reduce = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
  toast("🎉 Konami unlocked. Party mode!");
  if (reduce) return;

  document.body.classList.add("party-mode");
  setTimeout(() => document.body.classList.remove("party-mode"), 3400);

  for (let i = 0; i < 36; i++) {
    const emoji = document.createElement("span");
    emoji.className = "party-emoji";
    emoji.textContent = PARTY_EMOJIS[i % PARTY_EMOJIS.length];
    emoji.style.left = `${Math.random() * 100}vw`;
    emoji.style.fontSize = `${18 + Math.random() * 26}px`;
    emoji.style.animationDuration = `${2.2 + Math.random() * 2.6}s`;
    emoji.style.animationDelay = `${Math.random() * 1.2}s`;
    emoji.setAttribute("aria-hidden", "true");
    document.body.appendChild(emoji);
    emoji.addEventListener("animationend", () => emoji.remove());
  }
}
