# card

My personal site: projects, research, and how I work.
Built with [Nuxt 3](https://nuxt.com), [Tailwind CSS](https://tailwindcss.com) and [Nuxt Content](https://content.nuxt.com).

![Projects page: one card per project, linking to source, packages and demos](docs/screenshots/projects.webp)

<p align="center">
  <img src="docs/screenshots/diary.webp" width="49%" alt="A project window with dated diary entries">
  <img src="docs/screenshots/thesis.webp" width="49%" alt="The bachelor thesis window">
</p>
<p align="center">
  <img src="docs/screenshots/about.webp" width="72%" alt="About page">
  <img src="docs/screenshots/mobile.webp" width="25%" alt="Projects page on a phone">
</p>

## Design decisions

- **Windows, not pages.** Every section is a collapsible window with a title bar, like a small desktop app. Frosted glass on a warm background, periwinkle title bars, pink controls, Telex for text and Argon for code.
- **Content is data.** Components contain no copy. Navigation lives in `app.config.ts`, lists in `conf/*.js`, and projects and theses in Markdown under `content/`. Updating the site means editing text files.
- **Proof first.** Every project card links straight to its source, package and demo, so each claim is one click away from the code.
- **Diaries over blurbs.** Each `##` heading in an entry is a dated log entry, so a project shows how it was built, not just how it ended up.
- **Static.** `nuxt generate` outputs plain HTML, with no server and no database. Entries marked `draft: true` never reach the build.
- **Reuse before adding.** The About page shows skills with the pronoun list blocks and contact details with the social cards. New components exist only where nothing fit.
- **Same site on phones.** Layouts stack instead of hiding content. Inactive nav tabs shrink to icons, so every tab fits in one row.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm generate   # static site in .output/public
```

Adding a project, thesis, image or PDF is explained in [docs/content.md](docs/content.md).

> `unstorage@1.10.1` is pinned on purpose. Nuxt Content pulls in a newer version, and with that version Nuxt 3.10 fails to prerender the home page. Remove the pin only after upgrading Nuxt.
