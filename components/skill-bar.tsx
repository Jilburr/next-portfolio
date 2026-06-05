import type { Skill } from "@/lib/content";

export function SkillBar({ skill }: { skill: Skill }) {
  return (
    <div className="grid grid-cols-1 items-center gap-x-6 gap-y-1 md:grid-cols-[7fr_5fr]">
      <span className="text-lg font-light">{skill.name}</span>
      <div className="flex items-center">
        <div className="h-[15px] w-full rounded-[10px] border border-foreground bg-background">
          <div
            className="h-full rounded-[inherit] bg-foreground"
            style={{ width: `${skill.level}%` }}
            role="progressbar"
            aria-valuenow={skill.level}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={skill.name}
          />
        </div>
      </div>
    </div>
  );
}
