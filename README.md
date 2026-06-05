# jilbert-portfolio

A personal portfolio site, a fresh recreation of [jilbert.nl](https://www.jilbert.nl) built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.

All page content lives in Markdown files under [`content/`](./content) — edit those to update the site, no code changes needed.

## Content

```
content/
├── intro.md                 # name, tagline, LinkedIn (frontmatter)
├── experience/              # the timeline entries (ATM, 08/21, 02/'17, 10/'12)
│   └── *.md                 # order, label, period, title, company
├── projects/                # selected work (numbered 01–08)
│   └── *.md                 # order, name, url
└── skills/                  # the three "Being a…" groups
    └── *.md                 # order, title, items[]
```

Each file uses YAML frontmatter parsed by [`gray-matter`](https://github.com/jonschlinkert/gray-matter) in [`lib/content.ts`](./lib/content.ts). Files are sorted by their `order` field, so to reorder items just change the numbers. To add a project, drop a new `.md` file into `content/projects/`.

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
