import type { SkillGroup } from "@/lib/content";
import { Reveal } from "./reveal";
import { SkillDots } from "./skill-dots";
import { TiltCard } from "./tilt-card";

/**
 * All skill groups as tilting cards: the two short "life" groups side by
 * side, the developer group full-width with its items in two columns.
 */
export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  const [adult, social, developer] = groups;

  const card = (group: SkillGroup, delay: number, twoCols = false) => (
    <Reveal delay={delay} className="h-full">
      <TiltCard className="h-full">
        <h3 className="mb-5 text-2xl font-bold tracking-tight md:text-3xl">
          {group.title}
        </h3>
        <div className={twoCols ? "gap-x-10 md:columns-2" : ""}>
          {group.items.map((skill) => (
            <div key={skill.name} className="break-inside-avoid">
              <SkillDots skill={skill} />
            </div>
          ))}
        </div>
      </TiltCard>
    </Reveal>
  );

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {card(adult, 0)}
      {card(social, 120)}
      <div className="md:col-span-2">{card(developer, 200, true)}</div>
    </div>
  );
}
