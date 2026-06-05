import type { Project } from "@/lib/content";
import { ArrowUpRight } from "./icons/arrow-up-right";

export function ProjectItem({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <div className="mb-[50px]">
      <div className="grid grid-cols-[2rem_1fr] items-baseline gap-4 sm:grid-cols-[4rem_1fr]">
        <span className="text-2xl font-light tabular-nums sm:text-3xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-fit items-center gap-3 transition-transform duration-300 ease-out hover:translate-x-2"
        >
          <h3 className="hover-underline text-[3rem] font-bold leading-[1.1] lg:text-[5rem]">
            {project.name}
          </h3>
          <ArrowUpRight
            size={32}
            className="shrink-0 translate-y-1 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
          />
        </a>
      </div>
    </div>
  );
}
