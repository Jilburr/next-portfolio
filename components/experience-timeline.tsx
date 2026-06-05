import type { Experience } from "@/lib/content";

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <section className="mb-16 md:mb-24">
      {items.map((item) => (
        <article
          key={item.label}
          className="mb-12 grid grid-cols-1 items-baseline gap-x-6 gap-y-2 md:mb-20 md:grid-cols-[8rem_1fr]"
        >
          <span className="text-xl font-bold uppercase leading-[1.7]">
            {item.label}
          </span>
          <div className="flex items-baseline gap-6">
            <hr className="mt-3 hidden w-10 shrink-0 border-0 border-t border-foreground opacity-100 md:block" />
            {item.body ? (
              <p className="text-lg font-light">{item.body}</p>
            ) : null}
          </div>
        </article>
      ))}
    </section>
  );
}
