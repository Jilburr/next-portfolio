type Props = {
  items: string[];
};

/**
 * Full-bleed black band with text scrolling endlessly. The track holds two
 * copies of the items, so the -50% keyframe loops seamlessly. Pauses on hover.
 */
export function Marquee({ items }: Props) {
  const row = (ariaHidden: boolean) => (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="flex items-center whitespace-nowrap px-6 text-lg font-bold uppercase tracking-widest text-background"
        >
          {item}
          <span className="ml-12 inline-block h-2 w-2 rounded-full bg-background" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-foreground py-4">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
