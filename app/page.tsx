import {
  getIntro,
  getExperience,
  getProjects,
  getSkills,
} from "@/lib/content";

export default function Home() {
  const intro = getIntro();
  const experience = getExperience();
  const projects = getProjects();
  const skills = getSkills();

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-20 sm:px-8 sm:py-28">
      {/* Header / Intro */}
      <header id="intro" className="mb-24">
        <a
          href="/"
          className="text-sm font-medium uppercase tracking-widest text-muted transition-colors hover:text-foreground"
        >
          {intro.shortName}
        </a>
        <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {intro.tagline}
        </h1>
      </header>

      {/* Experience timeline */}
      <section className="mb-24">
        <ol className="space-y-px border-l border-white/10">
          {experience.map((job) => (
            <li
              key={job.label}
              className="group relative grid gap-1 py-6 pl-8 sm:grid-cols-[8rem_1fr] sm:gap-6"
            >
              <span className="absolute -left-px top-7 h-2 w-2 -translate-x-1/2 rounded-full bg-muted group-first:bg-foreground" />
              <span className="text-sm font-medium uppercase tracking-widest text-muted">
                {job.label}
              </span>
              <div>
                <h2 className="text-lg font-medium">
                  {job.title}
                  {job.company ? (
                    <span className="text-muted"> · {job.company}</span>
                  ) : null}
                </h2>
                {job.body ? (
                  <p className="mt-1 text-muted">{job.body}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Projects */}
      <section id="work" className="mb-24">
        <h2 className="mb-8 text-sm font-medium uppercase tracking-widest text-muted">
          Selected work
        </h2>
        <ul className="divide-y divide-white/10">
          {projects.map((project, i) => (
            <li key={project.name}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline gap-4 py-4 transition-colors hover:text-muted"
              >
                <span className="text-sm tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-2xl font-medium tracking-tight sm:text-3xl">
                  {project.name}
                </span>
                <span className="ml-auto self-center text-muted transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section id="skills" className="mb-24 grid gap-10 sm:grid-cols-3">
        {skills.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-muted">
              {group.title}
            </h3>
            <ul className="space-y-1.5">
              {group.items.map((item) => (
                <li key={item} className="text-foreground/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 pt-8">
        <a
          href={intro.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium uppercase tracking-widest text-muted transition-colors hover:text-foreground"
        >
          LinkedIn ↗
        </a>
      </footer>
    </main>
  );
}
