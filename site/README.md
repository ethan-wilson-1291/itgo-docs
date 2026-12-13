# Samita docs clone

A clone of [docs.samita.io](https://docs.samita.io), built with the workspace
`@astrojs/starlight` package.

## Scope

- English homepage and the Bulk Price Editor landing page (`/bulk-price-editor-sami/`). No
  translations (the live site's language selector is intentionally omitted).
- Markup, custom CSS, Inter font files, app icons, and agent avatars mirror the live pages.
- Pagefind search, light/system/dark theme switch, the chat greeting, the app directory, support
  section, and site footer are functional.
- The Bulk Price Editor page includes the live page's app switcher, full section sidebar, page
  actions (“Copy page”, “Open in Claude”, “Open in ChatGPT”), table of contents, and page feedback.
  Its dashboard screenshot is omitted.
- The live site's Crisp support chat is not loaded. “Chat with support”, “Report an issue”, and
  feedback actions open `mailto:support@samita.io` instead.
- Links to documentation pages that are not part of this clone point at the original doc paths
  (e.g. `/bulk-price-editor-sami/getting-started`), so they 404 locally.

## Commands

```sh
pnpm dev      # localhost:4321
pnpm build    # static build (includes the Pagefind index)
pnpm preview  # preview the build
```
