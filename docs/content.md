# Writing content

Every project and thesis is one Markdown file:

- projects: `content/projects/<slug>.md`
- theses and papers: `content/research/<slug>.md`

The file name becomes the window's anchor (`/projects/#<slug>`).

```markdown
---
title: my-project
summary: One or two sentences, shown on the card and at the top of the window.
icon: ph:rocket-launch          # any Iconify name
role: Author
year: 2026 – now                # "now" counts as the build year in the year filter
category: library               # library | app | research | coursework | learning, or a list: [app, coursework]
status: active                  # active | maintained | finished | archived | wip | learning
license: MIT
tags: [Python, asyncio]         # filter buttons on /projects/; tags used by 2+ projects show first
links:
  repo: https://github.com/…    # → Source
  dist: https://pypi.org/…      # → PyPI / npm / Releases / Download (picked from the URL), can be a list
  showcase: https://…           # → Showcase (live demo, video, …)
  docs: https://…
  pdf: /papers/thesis.pdf       # → PDF button + inline viewer
updated: 2026-12-05             # optional: overrides the last-updated date taken from the diary
order: 3                        # position when sorted by "Featured" (lower comes first)
hot: 1                          # also show it in the landing page's Hotlist, in this order
spotlight: true                 # star on the card
draft: true                     # only visible in `pnpm dev`, left out of the build
---

What the project is, in a few paragraphs.

![Alt text](/assets/images/projects/my-project/screenshot.webp "Optional caption")

## 2026-11-28 · A diary entry

Each `##` heading becomes a dated log entry. Add new ones at the bottom.
The newest date here is the project's "last updated" date: /projects/ sorts by it, and the card shows it.
```

Research entries can also use:

- `card_title`: a short name for the card and the window's title bar
- `kind`, `venue`, `grade`, `language`
- `authors`: mark yourself with `me: true`
- `abstract`
- `bibtex`: adds a Copy BibTeX button

Files:

- **Images** go in `public/assets/images/…`. Put two images in the same paragraph to show them side by side.
- **PDFs** go in `public/papers/`. Link them with `links.pdf`.

## Everything else

| What | Where |
|---|---|
| Navigation | `app.config.ts` |
| About page: how I work, experience, education, skills, contact | `conf/about.js` |
| Upstream open-source contributions | `conf/contributions.js` |
| Socials (landing page) | `conf/links.js` |
| GitHub numbers (landing page) | fetched by `server/api/github.json.get.ts` (at build time, then at most hourly by the server) |
| Names and pronouns | `conf/pronouns.js` |
