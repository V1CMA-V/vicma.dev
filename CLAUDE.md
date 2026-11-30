# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site (vicma.dev) built with Astro 7 + Tailwind CSS 4, statically generated. See also `AGENTS.md`.

## Commands

Package manager is **pnpm** (`pnpm-lock.yaml`). Node >= 22.23.4.

- `pnpm astro dev --background` — start dev server in background (per AGENTS.md); manage with `pnpm astro dev stop | status | logs`
- `pnpm build` — production build to `dist/`
- `pnpm check` — `astro check` (TypeScript + .astro type checking; strict tsconfig). Run after code changes.
- `pnpm preview` — serve the built site

There is no linter or test suite.

## Architecture

### i18n
- Configured in `astro.config.mjs`: locales `es` (default, served at `/`, no prefix) and `en` (served at `/en/`).
- Each page exists twice: `src/pages/<page>.astro` (es) and `src/pages/en/<page>.astro` (en). Pages are thin wrappers; shared UI lives in components.
- Components get the language from the URL via `getLang(Astro)` and pick copy inline with `translator`:
  ```astro
  const t = translator(getLang(Astro));
  t({ es: 'Portafolio', en: 'Portfolio' })
  ```
  There are no translation dictionaries — keep copy co-located in the component this way. Helpers are in `src/i18n.ts`.
- `Layout.astro` takes an `alternates` prop (`{ es, en }` paths of the same page); it drives the `hreflang` links and the header ES/EN switch. Defaults to `/` and `/en/`, so pass it from any new page. Sitemap i18n mapping (`es-MX`, `en-US`) is in the sitemap integration config.

### Design system / styling
- `src/styles/global.css` is the single source of design tokens (mirroring the vicma design system `tokens.json`). Use the semantic Tailwind utilities it defines — `bg-surface`, `text-ink`, `text-ink-muted`, `border-line`, `bg-amber`, `text-amber-text`, `text-on-graphite`, etc.; type scale `text-display`/`text-h1`…`text-label`; radii `rounded-sm|md|lg`; `spacing-section`. Avoid raw hex colors or Tailwind's default palette.
- Light is the primary theme. Dark mode overrides the same CSS variables under `[data-theme='dark']`; the Tailwind `dark:` variant is remapped to that attribute (not `prefers-color-scheme`). An inline script in `Layout.astro` sets `data-theme` before first paint from `localStorage.theme` or the system preference.
- Fonts (IBM Plex Sans / IBM Plex Mono) load via the Astro Fonts API (`fonts` in `astro.config.mjs`, `<Font>` in Layout) and are exposed as `font-sans` / `font-mono`.
- Brand: `Logo.astro` (wordmark "vicma" + amber cursor, `blink` respects `prefers-reduced-motion`) and `LogoMark.astro` (square "v_" tile). Animations must respect reduced motion.

### Misc
- `site` is `https://vicma.dev` (used for canonical/OG URLs and sitemap).
- Content collection `projects` (`src/content.config.ts`): case studies as MDX in `src/content/projects/{es,en}/<slug>.mdx`, translations linked by the `key` field. The landing section `Projects.astro` keeps its own inline data (not the collection); the MDX is the case page (`ProjectCase.astro`, routes `/proyectos/[slug]` and `/en/projects/[slug]`). Helpers in `src/projects.ts`.
- Shared personal/contact data and nav items live in `src/site.ts`.
