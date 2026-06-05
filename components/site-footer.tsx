export function SiteFooter({ linkedin }: { linkedin: string }) {
  return (
    <footer className="flex flex-col justify-start pt-8 md:flex-row md:justify-center">
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="text-lg font-light underline-offset-4 hover:underline"
      >
        LinkedIn
      </a>
    </footer>
  );
}
