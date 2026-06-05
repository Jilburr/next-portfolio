import type { Experience } from "@/lib/content";
import { Reveal } from "./reveal";

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <section className="mb-16 md:mb-24">
      <ol className="relative ml-2 border-l border-foreground/25">
        {items.map((item, i) => (
          <Reveal
            as="li"
            key={item.label}
            delay={i * 90}
            className="group relative pb-12 pl-8 last:pb-0 sm:pl-10"
          >
            {/* Dot on the line */}
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-foreground bg-background transition-colors duration-300 group-hover:bg-foreground"
            />
            <h3 className="text-xl font-bold uppercase leading-tight tracking-tight">
              {item.label}
            </h3>
            {item.body ? (
              <p className="mt-2 max-w-xl text-lg font-light leading-relaxed">
                {item.body}
              </p>
            ) : null}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
