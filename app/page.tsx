import {
  getIntro,
  getExperience,
  getProjects,
  getSkills,
} from "@/lib/content";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Projects } from "@/components/projects";
import { SkillsSection } from "@/components/skills-section";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  const intro = getIntro();
  const experience = getExperience();
  const projects = getProjects();
  const skills = getSkills();

  return (
    <div className="mx-auto max-w-[1256px] px-5 py-3 md:px-8 md:py-6">
      <SiteHeader name={intro.shortName} />

      {/* Offset content column, mirroring the site's Bootstrap grid */}
      <main className="lg:ml-[16.6667%] lg:w-[66.6667%] lg:pl-10 lg:pr-7">
        <Hero strings={intro.heroStrings} />
        <ExperienceTimeline items={experience} />
        <Projects projects={projects} />
        {skills.map((group) => (
          <SkillsSection key={group.title} group={group} />
        ))}
      </main>

      <div className="lg:ml-[16.6667%] lg:w-[66.6667%] lg:pl-10 lg:pr-7">
        <SiteFooter linkedin={intro.linkedin} />
      </div>
    </div>
  );
}
