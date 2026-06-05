export function SiteHeader({ name }: { name: string }) {
  return (
    <header className="mb-10 md:mb-14">
      <h1 className="text-[1.875rem] font-bold leading-none md:text-[2rem]">
        <a href="/" aria-current="page">
          {name}
        </a>
      </h1>
    </header>
  );
}
