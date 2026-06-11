import type { SkillGroup } from "@/lib/content";
import { Reveal } from "./reveal";
import { SkillDots } from "./skill-dots";
import { TiltCard } from "./tilt-card";

/**
 * All skill groups as tilting cards: the two short "life" groups side by
 * side, then the developer group full-width with its skills split into
 * named categories.
 */
export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  const [adult, social, developer] = groups;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <FlatCard group={adult} delay={0} />
      <FlatCard group={social} delay={120} />
      <div className="md:col-span-2">
        <CategoryCard group={developer} delay={200} />
      </div>
    </div>
  );
}

function CardShell({
  title,
  delay,
  children,
}: {
  title: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <TiltCard className="h-full">
        <h3 className="mb-5 text-2xl font-bold tracking-tight md:text-3xl">
          {title}
        </h3>
        {children}
      </TiltCard>
    </Reveal>
  );
}

/** A simple group: one stacked list of dot-rated skills. */
function FlatCard({ group, delay }: { group: SkillGroup; delay: number }) {
  return (
    <CardShell title={group.title} delay={delay}>
      <div>
        {(group.items ?? []).map((skill) => (
          <SkillDots key={skill.name} skill={skill} />
        ))}
      </div>
    </CardShell>
  );
}

/** The developer group: skills grouped under category sub-headings. */
function CategoryCard({ group, delay }: { group: SkillGroup; delay: number }) {
  const categories = group.categories ?? [];
  return (
    <CardShell title={group.title} delay={delay}>
      <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div key={category.name}>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest opacity-50">
              {category.name}
            </h4>
            <div>
              {category.items.map((skill) => (
                <SkillDots key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </CardShell>
  );
}
