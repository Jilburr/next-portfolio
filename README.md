# jilbert-portfolio

A personal portfolio site, a fresh recreation of [jilbert.nl](https://www.jilbert.nl) built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.

It mirrors the original's and used Claude as well to refactor the old website into a plain, CMS free, next website.

All page content lives in Markdown files under [`content/`](./content) — edit those to update the site, no code changes needed.

## Content

```
content/
├── intro.md                 # name, tagline, heroStrings[], LinkedIn (frontmatter)
├── experience/              # the timeline entries (Intro, ATM, 08/21, 02/'17, 10/'12)
│   └── *.md                 # order, label  (+ optional markdown body)
├── projects/                # selected work (numbered 01–08)
│   └── *.md                 # order, name, url
└── skills/                  # the three "Being a…" groups
    └── *.md                 # order, title, and either items[] of { name, level }
                             #   or categories[] of { name, items[] } (developer group)
```

Each file uses YAML frontmatter parsed by [`gray-matter`](https://github.com/jonschlinkert/gray-matter) in [`lib/content.ts`](./lib/content.ts). Files are sorted by their `order` field, so to reorder items just change the numbers. To add a project, drop a new `.md` file into `content/projects/`. Skill ratings are driven by `level` (0–100 → 0–5 dots).

## Components

The page is composed from small, focused components in [`components/`](./components):

| Component | Responsibility |
|---|---|
| `site-header` | The "Jilbert" logo / home link |
| `cursor` | **Client** — custom dot + lagging ring cursor, inverts over dark sections |
| `scroll-progress` | **Client** — thin progress bar along the top of the viewport |
| `hero` | **Client** — typed.js typewriter, availability badge, scroll hint |
| `marquee` | Full-bleed black band with endlessly scrolling keywords |
| `section-heading` | Numbered editorial heading ("01 / The journey") |
| `experience-timeline` | **Client** — timeline whose spine draws itself as you scroll |
| `projects` → `project-item` | Inverted black section; ghost index numbers, underline-wipe + arrow |
| `skills-section` | Pill cloud for dev skills (fill = proficiency) + report card with letter grades for the life skills |
| `site-footer` | Giant "Let's connect" call-to-action + meta line |
| `reveal` | **Client** — fade/slide children in when they enter the viewport |
| `icons/arrow-up-right` | The Phosphor arrow icon used on links |

`app/page.tsx` is a server component: it loads the markdown at build time and composes these. Only the interactive pieces are client components; everything else stays static.

## Motion & accessibility

- Custom cursor (fine pointers only) that grows over links and inverts on black.
- Scroll progress bar, marquee band (pauses on hover), floating scroll hint,
  pulsing "currently at" dot.
- The timeline spine draws itself as you scroll; sections fade/slide in.
- Dev skill pills lift and invert on hover; report-card grades sit at a
  stamped tilt and pop when you hover their row.
- All of it respects `prefers-reduced-motion` (loops and animations are
  skipped) and degrades gracefully without JavaScript via a `<noscript>`
  fallback in the layout, so content is never hidden.

## Easter eggs 🥚

A few are hidden around the site — spoilers ahead:

- **Konami code** (↑↑↓↓←→←→BA) → party mode: emoji rain + a hue wobble
- **Click the logo** repeatedly → it spins, and keeps count
- **The coffee line** in the footer is clickable — keep pouring
- **Open the console** → a note for fellow devs
- **Switch tabs** → the tab title misses you
- Every click leaves a small ripple; the hero types more than one truth

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```
