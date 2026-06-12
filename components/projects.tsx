import type { Project } from "@/lib/content";
import { ProjectItem } from "./project-item";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/** Full-bleed black section holding the project list. */
export function Projects({ projects }: Readonly<{ projects: Project[] }>) {
  return (
    <section
      id="work"
      className="relative left-1/2 w-screen -translate-x-1/2 bg-foreground"
      style={
        {
          "--foreground": "#000000",
          "--background": "#fefc52",
        } as React.CSSProperties
      }
    >
      <div className="mx-auto max-w-[1256px] px-5 py-16 md:px-8 md:py-24 lg:px-[20%]">
        <SectionHeading index="02" title="Selected work" inverted />
        <div>
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 4) * 70}>
              <ProjectItem project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
