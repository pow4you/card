// Open-source contributions to other people's projects, shown on /projects/#Contributions.
// Merged PRs, maintained packages, reported-and-fixed issues, translations, docs…
//
// Fields (only "project" and "title" are required):
//   project      Upstream project name, e.g. "qiskit/qiskit"
//   repo         Link to the upstream repository
//   title        What you contributed (PR title, or a short summary)
//   link         Link to the PR / issue / commit
//   kind         "pr" | "issue" | "maintainer" | "docs" | "review"
//   status       "merged" | "open" | "closed"
//   year         "2025"
//   description  Optional: one or two sentences of context
//   draft        true → only rendered in `pnpm dev`, hidden on the built site
//                (the text still ends up in the JS bundle, so don't put anything secret in a draft)
//
// List newest first.

export default
  [
    {
      "project": "ivanpuhachov/line-drawing-vectorization-polyvector-flow",
      "repo": "https://github.com/ivanpuhachov/line-drawing-vectorization-polyvector-flow",
      "title": "Fix use of erased set iterator in filterActivePtsByDistance",
      "link": "https://github.com/ivanpuhachov/line-drawing-vectorization-polyvector-flow/pull/11",
      "kind": "pr",
      "status": "open",
      "year": "2026",
      "description": "Found while wrapping PolyVector Flow for polyvec: curve selection depended on heap layout because an iterator was used after its element had been erased. Fixed upstream instead of only patching my copy.",
    },
  ]
;
