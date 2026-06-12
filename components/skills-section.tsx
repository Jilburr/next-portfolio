import type { Skill, SkillGroup } from "@/lib/content";
import { Reveal } from "./reveal";

/**
 * Skills & confessions, in two acts:
 * - "Being a developer" is a pill cloud. Fill style encodes proficiency
 *   (solid = daily driver, outline = comfortable, dashed = tinkering).
 * - The two life groups form a school report card with stamped letter
 *   grades derived from their level.
 */
export function SkillsSection({ groups }: Readonly<{ groups: SkillGroup[] }>) {
  const [adult, social, developer] = groups;

  return (
    <div>
      <DeveloperCloud group={developer} />

      <div aria-hidden="true" className="my-14 h-px w-full bg-foreground/20" />

      <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
        <ReportCard group={adult} delay={0} />
        <ReportCard group={social} delay={120} />
      </div>
      <Reveal delay={200}>
        <p className="mt-8 text-sm font-light opacity-60">
          Self-graded. The cat was consulted.
        </p>
      </Reveal>
    </div>
  );
}

/* ---------------- Being a developer: pill cloud ---------------- */

const PILL_HOVER_TRANSFORMS = [
  "hover:-translate-y-1 hover:-rotate-2",
  "hover:-translate-y-1 hover:rotate-2",
  "hover:-translate-y-2 hover:-rotate-1",
  "hover:-translate-y-2 hover:rotate-3",
  "hover:-translate-y-1 hover:rotate-1",
  "hover:-translate-y-2 hover:-rotate-3",
] as const;

function pillHoverTransform(name: string): string {
  const hash = name.split("").reduce((acc, ch) => acc + (ch.codePointAt(0) ?? 0), 0);
  return PILL_HOVER_TRANSFORMS[hash % PILL_HOVER_TRANSFORMS.length];
}

function Pill({ skill }: Readonly<{ skill: Skill }>) {
  const solid = skill.level >= 85;
  const dashed = skill.level < 65;
  const borderStyle = dashed ? "border-dashed" : "";
  const variantClass = solid ? "bg-foreground text-background" : borderStyle;
  const hoverTransform = pillHoverTransform(skill.name);
  return (
    <span
      className={`inline-block rounded-full border-2 border-foreground px-4 py-1.5 text-base font-bold transition-all duration-200 md:text-lg ${hoverTransform} ${variantClass}`}
    >
      {skill.name}
    </span>
  );
}

function DeveloperCloud({ group }: Readonly<{ group: SkillGroup }>) {
  const categories = group.categories ?? [];
  return (
    <Reveal>
      <h3 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">
        {group.title}
      </h3>
      <div className="flex flex-col gap-7">
        {categories.map((category, c) => (
          <Reveal key={category.name} delay={c * 100}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="w-44 shrink-0 text-xs font-bold uppercase tracking-widest opacity-50">
                {category.name}
              </span>
              <span className="flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <Pill key={skill.name} skill={skill} />
                ))}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-7 text-sm font-light opacity-60">
        Solid: daily driver. Outline: comfortable. Dashed: happily tinkering.
      </p>
    </Reveal>
  );
}

/* ---------------- Life skills: the report card ---------------- */

function gradeFor(level: number): string {
  if (level >= 100) return "A+";
  if (level >= 93) return "A";
  if (level >= 88) return "A-";
  if (level >= 83) return "B+";
  if (level >= 78) return "B";
  if (level >= 73) return "B-";
  if (level >= 68) return "C+";
  if (level >= 60) return "C";
  if (level >= 50) return "C-";
  if (level >= 40) return "D";
  return "F";
}

const STAMP_TILTS = [-5, 4, -3, 6, -4, 3];

function ReportCard({ group, delay }: Readonly<{ group: SkillGroup; delay: number }>) {
  const items = group.items ?? [];
  return (
    <Reveal delay={delay}>
      <h3 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">
        {group.title}
      </h3>
      <ul>
        {items.map((skill, i) => (
          <li key={skill.name} className="group flex items-center gap-3 py-3">
            <span className="text-lg font-light leading-snug">
              {skill.name}
            </span>
            <span
              aria-hidden="true"
              className="mb-1 min-w-6 flex-1 self-end border-b-2 border-dotted border-foreground/30"
            />
            <span
              style={{ transform: `rotate(${STAMP_TILTS[i % STAMP_TILTS.length]}deg)` }}
              className="shrink-0"
            >
              <span
                aria-label={`Grade ${gradeFor(skill.level)}`}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground text-lg font-bold transition-transform duration-200 ease-out group-hover:scale-110 group-hover:rotate-6"
              >
                {gradeFor(skill.level)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
