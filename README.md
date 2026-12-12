# Explainers

Interactive explainers by Jason Warren: a SvelteKit site of standalone, illustrated pieces, grouped by tag and collection. It is served at [jason-warren.vercel.app/gallery/explainers](https://jason-warren.vercel.app/gallery/explainers/), proxied through the core site.

## What's here

- `src/lib/components/explainers/`: one component (or folder) per explainer, registered in `registry.ts`
- `src/lib/data/`: explainer metadata (`explainers.ts`), collections and tag filtering
- `src/routes/`: the gallery index, `explainer/[id]`, `tag/[slug]`, `collection/[id]` and `count.json` (the explainer count shown on the core site's Gallery card)
- `scripts/explain`: a `gum`-driven CLI for browsing and maintaining explainers; see [`scripts/README.md`](./scripts/README.md)

## Running it

Uses [Bun](https://bun.sh).

```sh
bun install
bun run dev        # development server
bun run build      # production build (adapter-vercel)
bun run preview    # preview the build
bun run test       # Vitest
bun run check      # svelte-check
```

The app's base path is `/gallery/explainers` (set in `svelte.config.js`), so the dev server serves pages under that prefix.

## The `explain` CLI

```sh
./scripts/explain            # menu
./scripts/explain --help     # list commands
./scripts/explain list       # e.g. list, show, open, new, doctor, roadmap
```

Requires `zsh`, `bun` and [`gum`](https://github.com/charmbracelet/gum).
