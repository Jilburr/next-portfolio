"use client";

import { useRef, useState } from "react";
import { toast } from "./easter-eggs";
import { ThemeToggle } from "./theme-toggle";

/** Click-count milestones for the persistent. */
const MILESTONES: Record<number, string> = {
  3: "Easy on the logo, it's doing its best",
  6: "Six clicks. Impressive dedication.",
  10: "OK you win. You found the click egg 🏆",
};

export function SiteHeader({ name }: Readonly<{ name: string }>) {
  const [spinning, setSpinning] = useState(false);
  const clicks = useRef(0);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    globalThis.scrollTo({ top: 0, behavior: "smooth" });
    clicks.current += 1;
    setSpinning(true);
    const note = MILESTONES[clicks.current];
    if (note) toast(note);
    if (clicks.current > 10) clicks.current = 0;
  };

  return (
    <header className="mb-10 flex items-center justify-between md:mb-14">
      <h1 className="text-[1.875rem] font-bold leading-none md:text-[2rem]">
        <a
          href="/"
          aria-current="page"
          onClick={onClick}
          onAnimationEnd={() => setSpinning(false)}
          className={`inline-block ${spinning ? "logo-spin" : ""}`}
        >
          {name}
        </a>
      </h1>
      <ThemeToggle />
    </header>
  );
}
