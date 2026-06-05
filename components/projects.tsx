import type { Project } from "@/lib/content";
import { ProjectItem } from "./project-item";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section className="mb-16 md:mb-24">
      {projects.map((project, i) => (
        <ProjectItem key={project.name} project={project} index={i} />
      ))}
    </section>
  );
}
