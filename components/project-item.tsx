import type { Project } from "@/lib/content";
import { ArrowUpRight } from "./icons/arrow-up-right";

/**
 * One row in the (dark) projects list: a huge ghost index number behind the
 * name, an underline wipe + arrow on hover, and a slight slide of the row.
 */
export function ProjectItem({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block border-b border-background/15 py-7 transition-colors duration-300 last:border-b-0 md:py-9"
    >
      {/* Ghost index number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-0 select-none text-[5rem] font-bold leading-none text-background/0 transition-all duration-500 [-webkit-text-stroke:1px_rgba(254,252,82,0.25)] group-hover:-translate-y-1 group-hover:[-webkit-text-stroke:1px_rgba(254,252,82,0.7)] md:text-[8rem]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="relative flex items-center gap-4 transition-transform duration-300 ease-out group-hover:translate-x-3 md:gap-6">
        <span className="text-sm font-light tabular-nums text-background/60">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="hover-underline text-[2.25rem] font-bold leading-[1.05] text-background md:text-[3.5rem] lg:text-[4.5rem]">
          {project.name}
        </h3>
        <ArrowUpRight
          size={36}
          className="shrink-0 -translate-x-2 translate-y-2 text-background opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
        />
      </span>
    </a>
  );
}
