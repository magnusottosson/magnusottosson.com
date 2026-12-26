# magnusottosson.com

Magnus Ottosson's one-page portfolio: static HTML and CSS, rendered from React
at build time with Bun, with UI SDK for the tooltips and the map zoom.

```bash
bun install
```

```bash
bun run build
```

```bash
bun run preview
```

```bash
bun run verify
```

- `design-system/` is a copy of the design system's tokens and stylesheet. Change
  them in the design system, then copy them here.
- `src/islands.tsx` lists the only components that run in the browser. Their
  script loads on the first input, so the page itself ships no blocking script.
- Vercel builds and deploys every push. `main` is production.
- Commits follow Conventional Commits. release-please opens a release pull
  request on `main` that updates `CHANGELOG.md`.
