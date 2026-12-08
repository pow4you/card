---
title: prideflag
summary: Pride flags as CSS gradients with vector shapes on top, for Vue, React, Preact, Solid, Svelte, Angular, plain HTML and CSS alone. It started as the flag component on this site.
icon: ph:flag
role: Author
year: 2023, 2026 – now
category: library
status: wip
tags: [TypeScript, Vue, React, Preact, Solid, Svelte, Angular, Web Components, CSS, SVG, Vitest, pnpm workspaces]
links:
  repo: https://github.com/pow4you/prideflag
order: 14
---

::prideflag-demo
::

Each flag is a single `<div>` with its stripes as a CSS `linear-gradient`, and triangles, chevrons and symbols drawn as SVG layers in the same background. There are no images, icon fonts or global class names, and the parent sets the size. The flags on this site's home page use it.

- **98 flags built in**, plus custom flags from a list of colours and your own shapes. The original twelve keep this site's colours; the others take their colours, stripe widths and shapes from the SVGs in the [LGBTQIA+ Wiki flag gallery](https://lgbtqia.fandom.com/wiki/Pride_flag_gallery).
- **Eight versions, one core.** Vue, React, Preact, Solid, Svelte, Angular, a `<pride-flag>` web component, and a CSS-only stylesheet. The same test spec runs against every version, 1631 tests in all.
- **Shapes that fit.** On a flag too narrow for them, triangles and chevrons keep their proportions and the chevron bands carry on along the hoist. Symbols in the middle shrink to fit.
- **Small.** The Vue package is 32 kB with the core and every flag bundled in (10.5 kB gzipped), and it renders on the server.

The packages aren't on npm yet. This window runs the Vue version: pick a flag, then click it to copy its code.



## 2023-09-26 · A flag component for this site

The pronouns section on the home page got a `Prideflag` component: twelve flags as CSS gradients, as a stripe or a flag.

## 2026-12-07 · Its own library

I moved the component into its own pnpm workspace, split into a framework-free core and one small wrapper per framework, with a demo page that shows every version side by side.

- **Flags.** From the original twelve to 98, read from the wiki's SVGs. Flags like Progress Pride, intersex, demisexual and MOGAI got their triangles, chevrons and rings as SVG layers.
- **Patterns.** Stripes can be mirrored, repeated, or turned into a pie around the centre.
- **Narrow flags.** As a thin bar, the Progress Pride chevron used to be squeezed flat. Shapes now keep their proportions by default, can be flipped to the other end, and chevrons are drawn as full triangles so their bands still reach the corners.

## 2026-12-07 · Back on this site

The home page now uses the Vue package instead of the old component, with the MOGAI flag added at its real 5:3 proportions. The built package is copied into the site's repository, so it builds on Vercel without the library next to it.
