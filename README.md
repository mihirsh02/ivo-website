# Ivo Website

Static website for **Ivo**, the AI desk for Windows: marketing, docs, changelog and download pages, hosted on GitHub Pages.

## Stack

Astro (static output), React islands with Motion for the few interactive parts, Tailwind CSS 4, MDX content collections, Pagefind search, Playwright and axe-core tests, GitHub Actions to GitHub Pages.

## Where things live

- `src/data/product.ts`: every product fact (version, requirements, features, shortcuts, links). Edit here, not in components.
- `src/styles/global.css`: design tokens (Ivo's violet and cyan), buttons, keycaps, the window frame, the diagonal-stripe motif.
- `src/pages/index.astro`: the home page, one section per block.
- `src/content/docs` and `src/content/changelog`: MDX pages.
- `src/components/demos/`: the small animated product demos (hero, quick add, routing, agent, Blub, Portal, privacy, MCP and webhooks). Each is a React component driven by one clock from `src/lib/demo.ts`, runs only while on screen, and shows a finished frame under reduced motion.

## Develop

```powershell
pnpm install
pnpm dev
```

## Check, build, test

```powershell
pnpm check
pnpm build
pnpm test:e2e
```
