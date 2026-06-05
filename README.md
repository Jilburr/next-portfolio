# jilbert-portfolio

A personal portfolio site, a fresh recreation of [jilbert.nl](https://www.jilbert.nl) built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.

It mirrors the original's look and feel: yellow `#fefc52` canvas, black bold type, a **typed.js** typewriter hero, a period timeline, big numbered project links with a hover underline-wipe, and skill **progress bars**.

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
    └── *.md                 # order, title, items[] of { name, level }
```

Each file uses YAML frontmatter parsed by [`gray-matter`](https://github.com/jonschlinkert/gray-matter) in [`lib/content.ts`](./lib/content.ts). Files are sorted by their `order` field, so to reorder items just change the numbers. To add a project, drop a new `.md` file into `content/projects/`. Skill bars are driven by `level` (0–100).

## Components

The page is composed from small, focused components in [`components/`](./components):

| Component | Responsibility |
|---|---|
| `site-header` | The "Jilbert" logo / home link |
| `hero` | **Client** — drives the typed.js typewriter + entrance fade |
| `experience-timeline` | Vertical connecting line, dots, period labels + descriptions |
| `projects` → `project-item` | Numbered project links (hover underline-wipe + arrow + slide) |
| `skills-section` → `skill-bar` | **Client** — single-column progress bars that fill on scroll-in |
| `site-footer` | LinkedIn link |
| `reveal` | **Client** — fade/slide children in when they enter the viewport |
| `icons/arrow-up-right` | The Phosphor arrow icon used on project links |

`app/page.tsx` is a server component: it loads the markdown at build time and composes these. Only the interactive pieces (`hero`, `skill-bar`, `reveal`) are client components; everything else stays static.

## Motion & accessibility

- Sections and list items fade/slide in as they scroll into view (`reveal`).
- Skill bars animate from 0 to their `level` the first time they're visible.
- All of it respects `prefers-reduced-motion` (animations are skipped) and
  degrades gracefully without JavaScript via a `<noscript>` fallback in the
  layout, so content is never hidden.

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

## Deploy to Vercel

This is a standard Next.js app and needs no special configuration.

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — accept the defaults and deploy.

Or from the CLI:

```bash
npm i -g vercel
vercel
```
