---
title: TGM Intern Rebranding
card_title: Diploma thesis · Search for the TGM intranet
kind: Diploma thesis (Diplomarbeit)
summary: A team rebuild of the TGM school intranet on Ghost CMS, so students find information faster and teachers can publish more easily. My part was search.
icon: ph:magnifying-glass
authors:
  # TODO: add your teammates, e.g.  - name: "First Last"
  - name: Lea Zeilinger
    me: true
    role: Search
venue: TGM Wien · HTL Informationstechnologie
year: 2021
language: German
tags: [Node.js, Express, Ghost CMS, Fuse.js, DOMPurify, jQuery, Handlebars, YAML, Fuzzy search]
links:
  # pdf: /papers/diplomarbeit.pdf
order: 2
---

The TGM (Technologisches Gewerbemuseum, an HTL in Vienna's 20th district) had an intranet that was cluttered and hard to use. Our team set out to rebuild it with three goals: navigation as flat as possible, content management that teachers find easy, and a responsive site.

To see what works elsewhere, we surveyed students at other large Viennese schools (Spengergasse, HTL Wien West, HTL Mödling, Vienna Business School). We compared CMS frameworks, HumHub, SharePoint, WordPress, Ghost and a custom build, and decided on a CMS: Ghost.

### My part: search

A flat site lives or dies by its search. Students should land on the right article immediately, even with typos. I researched what makes search good (natural, lexical and fuzzy search), then built it twice.

**Attempt 1: my own fuzzy matcher.** It was based on the Ratcliff/Obershelp (*Gestalt*) algorithm, with the score normalised by the square root of the text length so long articles aren't penalised. It ranked well but was too slow. I benchmarked it against the roughly 300 ms that still feel instant:

| Query length | 1 | 3 | 7 | 14 | 21 | 32 |
|---|---|---|---|---|---|---|
| Time (ms) | 50 | 71 | 116 | 201 | 300 | 423 |

That's about 10 ms per character, and doubling the articles from 250 to 500 almost doubled the time. It wouldn't scale.

**Attempt 2: a "middleman" search service.** Searching in the browser would mean every visitor downloading the whole CMS. Ghost's own filters are fast but only match literally. So I put a small **Node.js/Express web service** between the two:

- it pulls all posts from the Ghost Content API on a schedule and strips the HTML with DOMPurify
- it searches with Fuse.js, with weighted fields (the title counts most)
- it returns only the top five hits, each with just a title, URL and date
- its settings live in a YAML file, so non-developers can configure it

On the site, a custom Ghost theme (a Handlebars partial in the navigation) adds a search bar. jQuery debounces the input and fetches results with Ajax.

## 2020-11-17 · Benchmarking my own algorithm

Ran the timing and scaling tests above. The numbers made the case for replacing the hand-written matcher with the middleman service.

## 2021-04 · Research write-up

Wrote up the study, the search concepts and the implementation.

## 2021 · Matura

Graduated from TGM (HTL Informationstechnologie, specialising in cybersecurity).
