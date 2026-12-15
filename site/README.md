# Samita docs clone

A clone of [docs.samita.io](https://docs.samita.io), built with the workspace
`@astrojs/starlight` package.

## Scope

- English homepage, the Bulk Price Editor landing page (`/bulk-price-editor-sami/`), its Getting
  started (`/bulk-price-editor-sami/getting-started/`), What's New
  (`/bulk-price-editor-sami/whats-new/`), Create a task
  (`/bulk-price-editor-sami/create-a-task/overview/`), Field guides
  (`/bulk-price-editor-sami/field-guides/price-and-compare-at-price/`), Manage tasks
  (`/bulk-price-editor-sami/manage-tasks/tasks-list-and-statuses/`), and FAQs
  (`/bulk-price-editor-sami/faqs/task-completed-but-no-changes/`) sections, and the Privacy
  Policy page (`/privacy-policy/`). No translations (the live site's language selector is
  intentionally omitted).
- Markup, custom CSS, Inter font files, app icons, and agent avatars mirror the live pages.
- Pagefind search, light/system/dark theme switch, the chat greeting, the app directory, support
  section, and site footer are functional.
- Bulk Price Editor pages include the live page's app switcher, full section sidebar, page actions
  (“Copy page”, “Open in Claude”, “Open in ChatGPT”), table of contents, and page feedback. The
  landing page's dashboard screenshot is omitted; the Getting started, What's New, Create a task,
  Field guides, and Manage tasks pages' screenshots are included.
- Crisp support chat is loaded globally with the `site: "Document page"` session property.
  “Chat with support” buttons and the chat greeting open Crisp; “Report an issue” and feedback
  actions open Crisp with a prefilled message, falling back to `mailto:support@samita.io`.
- Links to documentation pages that are not part of this clone point at the original doc paths
  (e.g. `/bulk-price-editor-sami/edit-with-a-spreadsheet/overview`), so they 404 locally.

## Commands

```sh
pnpm dev      # localhost:4321
pnpm build    # static build (includes the Pagefind index)
pnpm preview  # preview the build
```
