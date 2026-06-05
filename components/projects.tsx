import type { Project } from "@/lib/content";
import { ProjectItem } from "./project-item";
import { Reveal } from "./reveal";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section className="mb-16 md:mb-24">
      {projects.map((project, i) => (
        <Reveal key={project.name} delay={(i % 4) * 80}>
          <ProjectItem project={project} index={i} />
        </Reveal>
      ))}
    </section>
  );
}
