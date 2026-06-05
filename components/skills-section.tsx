import type { SkillGroup } from "@/lib/content";
import { SkillBar } from "./skill-bar";

export function SkillsSection({ group }: { group: SkillGroup }) {
  return (
    <section className="mb-12 md:mb-16">
      <h4 className="mb-6 text-[2rem] font-bold leading-[1.1] lg:text-[3rem]">
        {group.title}
      </h4>
      <div className="grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2">
        {group.items.map((skill) => (
          <SkillBar key={skill.name} skill={skill} />
        ))}
      </div>
    </section>
  );
}
