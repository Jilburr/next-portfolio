import { ArrowUpRight } from "./icons/arrow-up-right";
import { Reveal } from "./reveal";

/** Big closing call-to-action plus a slim meta line. */
export function SiteFooter({
  linkedin,
  name,
}: {
  linkedin: string;
  name: string;
}) {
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
            Got an idea, a question, or a job that fits?
          </span>
          <span className="mt-3 flex flex-wrap items-center gap-3 md:gap-5">
            <span className="hover-underline text-[3rem] font-bold leading-[0.95] tracking-tight md:text-[5.5rem]">
              Let&rsquo;s connect
            </span>
            <ArrowUpRight
              size={44}
              className="transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:translate-x-2"
            />
          </span>
        </a>
      </Reveal>

      <div className="mt-16 flex flex-col gap-2 border-t border-foreground/20 pt-6 text-sm font-light md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} {name} — Amsterdam
        </span>
        <span className="font-bold uppercase tracking-widest">
          Made with Next.js &amp; too much coffee
        </span>
      </div>
    </footer>
  );
}
