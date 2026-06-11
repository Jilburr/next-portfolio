import { Reveal } from "./reveal";

type Props = {
  index: string;
  title: string;
  /** Set when the heading sits on a dark background. */
  inverted?: boolean;
};

/** Numbered editorial section heading, e.g. "01 / The journey". */
export function SectionHeading({ index, title, inverted = false }: Props) {
  return (
    <Reveal>
      <div
        className={`mb-10 flex items-baseline gap-4 md:mb-14 ${
          inverted ? "text-background" : "text-foreground"
        }`}
      >
        <span className="text-sm font-bold tabular-nums tracking-widest opacity-60">
          {index}
        </span>
        <h2 className="text-[2rem] font-bold leading-none tracking-tight md:text-[3rem]">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className={`hidden h-px grow self-center md:block ${
            inverted ? "bg-background/30" : "bg-foreground/30"
          }`}
        />
      </div>
    </Reveal>
  );
}
