---
title: card
summary: This website. It started in 2023 as a social-media link card, and in 2026 it became a project and research showcase.
icon: ph:identification-card
role: Design & development
year: 2023 – now
category: app
status: active
tags: [Nuxt 3, Vue, Tailwind CSS, Nuxt Content, TypeScript]
links:
  repo: https://github.com/pow4you/card
order: 13
---

The design is my own: layered windows on a warm background under a frosted-glass navbar, each one collapsible like a little desktop app. All content lives in plain data and Markdown files. Every project and thesis on this site is one Markdown file in `content/`, so adding a diary entry means writing a few lines of text, not touching components.

## 2023-09-19 · First version

A Nuxt link card: socials, names and pronouns.

## 2024-03 · 2024 revision

New layout, mobile fixes, analytics, refreshed links.

## 2026-11-28 · Rebuilt as a showcase

Added the Projects and Research pages. Each entry gets an overview card that links straight to its source, distribution and showcase, plus its own window with notes and images. The landing page opens with a Hotlist of what I'm working on now, followed by a GitHub section with numbers pulled from the GitHub API at build time.

## 2026-11-29 · Fixes from a three-person test

Three people tested the site. This round fixes what came up:

- **Slow on weak devices.** Every window used blur and transparency. They're now flat colours, each pre-mixed to match the old look, and only the navbar keeps real glass.
- **Stuck hover on phones.** A tap counted as a hover and stayed highlighted. Hover effects now only apply with a mouse.
- **Section links.** Every page gets an "On this page" row in the navbar, read from its windows, with the current section underlined. It replaces the About page's floating link bar, which took three rows on a phone.
- **Smaller things.** The "go further" links match the navbar tabs, two older YouTube channels are back under Socials, Recently pushed shows full descriptions, and the GitHub numbers include my older account, Morplson.

## 2026-12-03 · Display fixes

- **GitHub numbers disappearing.** After leaving the home page and coming back, the GitHub section was gone. The numbers are saved as a file at build time, and without a file extension Vercel served it as `application/octet-stream`, which the page couldn't read. It's `/api/github.json` now.
- **Icon sizes.** The large icons in the project and social cards had shrunk to text size. They're full size again.
- **Title bar corners.** Window title bars stuck out past the rounded corners. Windows now clip their contents.

## 2026-12-05 · MakerWorld

Added my new MakerWorld account to Socials, for the 3D-printable models I design.
