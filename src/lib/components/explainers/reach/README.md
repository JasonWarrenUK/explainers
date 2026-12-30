# Reach

Ported from [JasonWarrenUK/reach](https://github.com/JasonWarrenUK/reach) at
`df1acdf` (2026-09-18): that repo's `src/lib/` and `src/routes/+page.svelte`
(now `Reach.svelte`), with its tests and `tests/fixtures/routing.ts` (now
`fixtures/`). Its ADRs, spikes and PHASE_1 roadmap stayed behind.

Comments citing line numbers in `reach-of-surrentum.jsx` refer to the
original single-file artefact, which lives at the root of that repo at the
same commit.

Changes made on porting, all to let Reach share a page with the explainers:

- `styles/reach.css`: every selector scoped with `:where(.reach)`, the
  keyframes renamed `reach-pulse`, and the `--reach-livery-*` bridge added
  for the explainers' nav.
- `styles/tokens.css`: every selector scoped with `:has(.reach)`.
- Reach's own theme toggle is gone: it follows the light/dark switch in the
  bar at the top of the site, or the system where there is no bar (see
  `routes/explainer/[id]/+layout.svelte`).
- `components/Modal.svelte`: the scroll lock only fires for Reach's dialogs.
- `Reach.svelte`: loads its fonts and stylesheets itself.
