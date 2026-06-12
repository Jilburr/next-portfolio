"use client";

import { useRef } from "react";
import { ArrowUpRight } from "./icons/arrow-up-right";
import { Magnetic } from "./magnetic";
import { Reveal } from "./reveal";
import { toast } from "./easter-eggs";

/** Big closing call-to-action plus a slim meta line (with a coffee egg). */
export function SiteFooter({
  linkedin,
  name,
}: Readonly<{
  linkedin: string;
  name: string;
}>) {
  const coffees = useRef(0);

  const brew = () => {
    coffees.current += 1;
    toast(
      coffees.current < 3
        ? `☕ Coffee #${coffees.current} poured`
        : `☕ ${coffees.current} coffees?! That explains the site.`,
    );
  };

  return (
    <footer className="pb-10 pt-20 md:pt-28">
      <Reveal>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          <span className="block text-sm font-bold uppercase tracking-widest opacity-70">
            Got an idea, a question or want to deposit some unused tokens?
          </span>
          <span className="mt-3 flex flex-wrap items-center gap-3 md:gap-5">
            <span className="hover-underline text-[3rem] font-bold leading-[0.95] tracking-tight md:text-[5.5rem]">
              Let&rsquo;s connect
            </span>
            <Magnetic strength={0.35}>
              <ArrowUpRight
                size={44}
                className="transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:translate-x-2"
              />
            </Magnetic>
          </span>
        </a>
      </Reveal>

      <div className="mt-16 flex flex-col gap-2 border-t border-foreground/20 pt-6 text-sm font-light md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} {name}, Amsterdam
        </span>
        <button
          type="button"
          onClick={brew}
          className="text-left font-bold uppercase tracking-widest md:text-right"
        >
          Made with Next.js &amp; too much coffee
        </button>
      </div>
    </footer>
  );
}
