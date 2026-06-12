type Props = { size?: number; className?: string };

/** Phosphor "moon" — used for the dark-mode indicator in the theme toggle. */
export function MoonIcon({ size = 20, className }: Readonly<Props>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,9.31,10.64,88.07,88.07,0,0,0,101.84,119,8,8,0,0,1,10.64,9.31Z" />
    </svg>
  );
}
