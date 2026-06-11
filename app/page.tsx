import {
  getIntro,
  getExperience,
  getProjects,
  getSkills,
} from "@/lib/content";
import { Cursor } from "@/components/cursor";
import { EasterEggs } from "@/components/easter-eggs";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Projects } from "@/components/projects";
import { SkillsSection } from "@/components/skills-section";
import { SiteFooter } from "@/components/site-footer";

const MARQUEE_ITEMS = [
  "Frontend Engineer",
  "TypeScript",
  "React / Next.js",
  "Vue / Nuxt.js",
  "Design systems",
  "A/B testing",
  "AI-assisted dev",
  "Amsterdam",
];

/** Constrains children to the offset reading column (Bootstrap-grid homage). */
function Column({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:ml-[16.6667%] lg:w-[66.6667%] lg:pl-10 lg:pr-7">
      {children}
    </div>
  );
}

export default function Home() {
  const intro = getIntro();
  const experience = getExperience();
  const projects = getProjects();
  const skills = getSkills();

  return (
    <div className="mx-auto max-w-[1256px] px-5 py-3 md:px-8 md:py-6">
      <Cursor />
      <ScrollProgress />
      <EasterEggs />
      <SiteHeader name={intro.shortName} />

      <main>
        <Column>
          <Hero strings={intro.heroStrings} />
        </Column>

        <Marquee items={MARQUEE_ITEMS} />

        <Column>
          <section id="journey" className="pt-16 md:pt-24">
            <SectionHeading index="01" title="The journey" />
            <ExperienceTimeline items={experience} />
          </section>
        </Column>

        <div className="mt-16 md:mt-24">
          <Projects projects={projects} />
        </div>

        <Column>
          <section id="skills" className="pt-16 md:pt-24">
            <SectionHeading index="03" title="Skills & confessions" />
            <SkillsSection groups={skills} />
          </section>

          <SiteFooter linkedin={intro.linkedin} name={intro.name} />
        </Column>
      </main>
    </div>
  );
}
