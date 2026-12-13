# Samita docs homepage clone

A single-page clone of [docs.samita.io](https://docs.samita.io), built with the workspace
`@astrojs/starlight` package.

## Scope

- English homepage only. No inner documentation pages and no translations (the live site's language
  selector is intentionally omitted).
- Markup, custom CSS, Inter font files, app icons, and agent avatars mirror the live homepage.
- Pagefind search, light/system/dark theme switch, the chat greeting, the app directory, support
  section, and site footer are functional.
- The live site's Crisp support chat is not loaded. “Chat with support” actions open
  `mailto:support@samita.io` instead.
- App card links point at the original doc paths (e.g. `/samita-countdown-timer-bar`), which are not
  part of this homepage-only clone.

## Commands

```sh
pnpm dev      # localhost:4321
pnpm build    # static build (includes the Pagefind index)
pnpm preview  # preview the build
```
