# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

Starlight, a documentation theme/framework built as an Astro integration. It is a pnpm monorepo containing:

- `packages/starlight/` — the core `@astrojs/starlight` integration, components, routes, and schemas.
- `packages/tailwind/`, `packages/markdoc/`, `packages/docsearch/` — optional Starlight plugins.
- `docs/` — the Starlight documentation site, built with Starlight itself (dogfooding the workspace package).
- `examples/` — small Astro sites (`@example/*`) used for manual testing, the size budget, and the `build:examples` job.
- `packages/file-icons-generator/` — private generator for `packages/starlight/src/user-components/file-tree-icons.ts`, run weekly by CI. Don't edit the generated file by hand.

`README.md` at the root is a symlink to `packages/starlight/README.md`. Most contributor detail lives in `CONTRIBUTING.md`.

## Commands

Setup requires pnpm (the repo pins pnpm and Node in the root `package.json` `devEngines`; CI uses Node 22):

```sh
pnpm i
pnpm -F ./docs astro sync   # generate Astro types; required before pnpm typecheck
```

Root scripts:

```sh
pnpm build            # build @astrojs/* packages with tsdown
pnpm build:examples   # build all example sites serially (needed before pnpm size)
pnpm typecheck        # astro check across the repo
pnpm lint             # eslint, zero warnings allowed
pnpm format           # prettier write (tabs, single quotes)
pnpm size             # size-limit against examples/basics/dist budgets in package.json
```

Docs site (`docs/` is a full Astro project):

```sh
cd docs
pnpm dev              # localhost:4321
pnpm build            # astro build
pnpm build:dist       # packs the built Starlight tarball, installs it, builds docs against it, restores package.json
pnpm linkcheck        # CHECK_LINKS=true pnpm build; fails on broken internal links
pnpm test:ci          # Playwright accessibility audit in docs/__a11y__ (builds + previews automatically)
```

Package tests (Vitest projects are defined per directory in `packages/starlight/__tests__/*/vitest.config.ts`):

```sh
cd packages/starlight
pnpm test                          # watch mode
pnpm test -- --run __tests__/basics  # run one project/file once
pnpm test:coverage                 # enforces coverage thresholds; HTML report in __coverage__/
pnpm test:dist                     # build, then run the same tests against dist output (STARLIGHT_TEST_DIST)
pnpm test:e2e                      # Playwright E2E in __e2e__/ (fixtures per test)
pnpm bench                         # CodSpeed functional + E2E benchmarks
```

Other packages: `pnpm -F @astrojs/starlight-tailwind test` runs the Tailwind plugin tests. `packages/markdoc/__tests__` and `packages/docsearch/__tests__` contain only type tests (`*.test-d.ts`); there are no runtime test scripts for those packages.

Changesets are required for user-facing `packages/*` changes, not for `docs/` or `examples/`:

```sh
pnpm exec changeset
pnpm version   # changeset version + lockfile refresh (maintainers)
```

CI (`.github/workflows/ci.yml`) runs, in order, `pnpm build` → `pnpm -r test:coverage` → `pnpm -r test:dist:ci`, plus typecheck, lint, E2E on Ubuntu/Windows, docs build on Windows, `pnpm linkcheck`, and a Playwright a11y audit. PRs with the `pr-preview` label get preview releases via `pkg-pr-new`.

## Architecture

### Integration entry point and request flow

`packages/starlight/src/index.ts` is the Astro integration. On `astro:config:setup` it:

1. Runs the plugin system (`src/utils/plugins.ts`) and validates the user config with Zod (`src/utils/user-config.ts`).
2. Injects the `[...slug]` catch-all route and the `404` route, choosing `src/routes/static/*` or `src/routes/ssr/*` based on `prerender`.
3. Adds `astro-expressive-code`, `@astrojs/sitemap`, and `@astrojs/mdx` if the user/plugin config did not already include them.
4. Registers the `@astrojs/starlight/locals` middleware and Vite plugins for virtual modules, CSS layer order, and lazy barrel optimization.

Page rendering goes through a single route: `src/routes/common.astro` calls `render(route.entry)`, then `attachRouteDataAndRunMiddleware()`, and renders `<Page>`. `src/utils/routing/data.ts` builds the `StarlightRouteData` consumed by `Astro.locals.starlightRoute` (sidebar, pagination, ToC, last-updated date, edit URL, head tags), using config exposed through `virtual:starlight/*` modules and helpers in `src/utils/` (`navigation.ts`, `generateToC.ts`, `head.ts`, `routing/`).

The call to `render()` in `common.astro` is intentionally kept there to work around an Astro dev-mode head propagation issue; don't move it without reading the linked comment.

### Content collections and virtual modules

Users declare two collections with Starlight's loaders/schemas (see `docs/src/content.config.ts`):

- `docs` via `docsLoader()` / `docsSchema()` — glob loader over `src/content/docs`, ignoring `_`-prefixed files, supporting Markdown/MDX (and `.mdoc` when Markdoc is installed).
- `i18n` via `i18nLoader()` / `i18nSchema()` — UI string overrides in `src/content/i18n`.

`src/schema.ts` and `src/schemas/*` define frontmatter validation. User config reaches runtime code through Vite virtual modules created by `src/integrations/vite-virtual-modules.ts` (`virtual:starlight/user-config`, `virtual:starlight/project-context`, `virtual:starlight/git-info`, etc.). Tests stub these via the per-directory `vitest.config.ts` and `test-config.ts` helper.

### Plugins

User-facing Starlight plugins are configured in the `plugins` array of the integration options. `runPlugins()` lets them mutate config, inject translations (`i18n:setup`), and add Astro integrations or route middleware (`config:setup` / deprecated `setup`). Internal plugin-like features (expressive-code, pagefind, sitemap, link validation) live in `src/integrations/`.

### Components and browser support

- Public components used in MDX (Aside, Badge, Card, CardGrid, FileTree, Icon, LinkButton, LinkCard, Steps, Tabs, TabItem, Code) live in `src/user-components/` and are exported through `src/components.ts`. That barrel is deliberately not transpiled by tsdown; Astro consumes it as-is.
- Internal page chrome lives in `src/components/` and `src/components-internals/`.
- Components that need client-side JS are built with web components/custom elements, not a UI framework. Keep to well-supported platform features (Starlight supports Chrome/Edge ≥116, Firefox ≥125, Safari/iOS ≥17; see the browserslist query in `CONTRIBUTING.md`). CSS is organized with cascade layers; `vite-layer-order.ts` maintains the order.

### i18n and translations

- Starlight's own UI strings: `packages/starlight/src/translations/*.json` (keys must match `en.json`).
- Docs translations: English lives at `docs/src/content/docs/*`; translations live in language subdirectories (`de/`, `ja/`, `fa/`, …). Add a language to both `docs/astro.config.mjs` (`locales`) and `docs/lunaria.config.ts`; Lunaria tracks translation freshness at https://i18n.starlight.astro.build.
- The docs site's `i18nSchema` extends the default schema in `docs/src/content.config.ts`.

### Build and publishing

Packages are built with `tsdown` (`packages/starlight/tsdown.config.ts`), unbundled, with declarations, and `.astro`/CSS files copied. `package.json` `exports` point at `src/` for workspace development, while `publishConfig.exports` points at `dist/` for published packages. `docs/build-dist.mjs` exercises the published shape by packing and reinstalling the tarball.

Size budgets in the root `package.json` `size-limit` field apply to `examples/basics/dist`; CSS/JS changes must stay within them.

### Testing patterns

- Unit tests: each `packages/starlight/__tests__/<scenario>/` directory has a `vitest.config.ts` using `defineVitestConfig({ ...starlightConfig })`, so the same code can be tested under different Starlight configs. Mock `astro:content` with `mockedAstroContent()`; use `createPluginTestOptions()` for plugin/markdown-pipeline tests.
- E2E tests: fixtures in `packages/starlight/__e2e__/fixtures/<name>/`; `testFactory('./fixtures/<name>/')` builds and serves the fixture.
- Docs a11y: `docs/__a11y__/docs.test.ts` crawls the built docs site with axe; the Playwright config builds and previews automatically.

## Conventions

- Formatting: Prettier with tabs, single quotes, print width 100 (80 for Markdown). ESLint uses type-aware TypeScript rules and fails on any warning; avoid `any` unless a rest parameter genuinely needs it.
- Changes to the Starlight integration require restarting the docs dev server; the dev server does not reload integration code.
- `pnpm-workspace.yaml` uses `preferWorkspacePackages` and a bash shell emulator, so `workspace:*` linking and shell syntax work consistently across platforms.
