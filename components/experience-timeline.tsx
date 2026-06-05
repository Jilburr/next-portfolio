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
            <span className="block text-sm font-bold uppercase tracking-widest">
              {item.label}
            </span>
            {item.company ? (
              <h3 className="mt-1 text-2xl font-bold leading-tight tracking-tight">
                {item.company}
              </h3>
            ) : null}
            {item.body
              ? item.body.split(/\n{2,}/).map((paragraph, p) => (
                  <p
                    key={p}
                    className="mt-3 max-w-2xl text-lg font-light leading-relaxed first:mt-2"
                  >
                    {paragraph}
                  </p>
                ))
              : null}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
