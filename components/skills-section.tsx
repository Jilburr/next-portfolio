import type { SkillGroup } from "@/lib/content";
import { SkillBar } from "./skill-bar";
import { Reveal } from "./reveal";

export function SkillsSection({ group }: { group: SkillGroup }) {
  return (
    <section className="mb-12 md:mb-16">
      <Reveal>
        <h4 className="mb-6 text-[2rem] font-bold leading-[1.1] lg:text-[3rem]">
          {group.title}
        </h4>
      </Reveal>
      {/* Single column: each skill row spans the full width. */}
      <div className="grid grid-cols-1 gap-y-4">
        {group.items.map((skill, i) => (
          <Reveal key={skill.name} delay={i * 60}>
            <SkillBar skill={skill} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
