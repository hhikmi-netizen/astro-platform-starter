# CLAUDE.md

## Project Overview

Astro Platform Starter — a demo application showcasing Netlify platform features (SSR, Edge Functions, Blob storage, Image CDN, cache revalidation) built with Astro 5, React 18, and Tailwind CSS v4.

Live demo: https://astro-platform-starter.netlify.app/

## Tech Stack

- **Framework**: Astro 5 (SSR mode via Netlify adapter)
- **UI Islands**: React 18 (`client:load` directive for interactive components)
- **Styling**: Tailwind CSS v4 (Vite plugin, `@theme`/`@layer` syntax)
- **Language**: TypeScript throughout (`.astro`, `.tsx`, `.ts`)
- **Deployment**: Netlify (adapter: `@astrojs/netlify`)
- **Netlify APIs**: `@netlify/blobs`, `@netlify/functions`, Edge Functions

## Commands

```bash
npm run dev         # Start dev server (localhost:4321)
npm run build       # Production build to ./dist/
npm run preview     # Preview production build
netlify dev         # Local dev with full Netlify platform features (blobs, edge functions)
```

Use `netlify dev` instead of `npm run dev` when working with Netlify-specific features (blobs, edge functions, image CDN).

## Project Structure

```
src/
├── assets/              # Static images
├── components/          # Shared Astro components (.astro)
├── layouts/             # Page layouts (Layout.astro)
├── pages/               # File-based routing
│   ├── api/             # API endpoints (.ts) — dynamic, prerender = false
│   ├── blobs/           # Blob store demo
│   │   └── _components/ # React island components (.tsx)
│   └── edge/            # Edge function demo pages
├── styles/globals.css   # Tailwind v4 config (@theme, @layer)
├── types.ts             # Shared TypeScript interfaces
└── utils.ts             # Utility functions (context detection, blob generation, cache headers)

netlify/
└── edge-functions/      # Netlify Edge Functions (Deno runtime)

public/                  # Static assets served as-is
```

## Key Conventions

### Component Patterns
- **Astro components** (`.astro`): Used for server-rendered UI with TypeScript frontmatter between `---` fences
- **React components** (`.tsx`): Used only for interactive islands; placed in `_components/` directories adjacent to their pages; activated with `client:load`
- Props are typed with TypeScript interfaces

### API Routes
- Export named HTTP methods (`GET`, `POST`) using Astro's `APIRoute` type
- Set `export const prerender = false` for dynamic endpoints
- Located in `src/pages/api/`

### Styling
- Tailwind CSS v4 with Vite plugin (configured in `astro.config.mjs`)
- Theme customization in `src/styles/globals.css` using `@theme` block
- Primary color: `--color-primary: #f67280`; complementary: `--color-complementary: #355c7d`
- Font: Inter Variable (`@fontsource-variable/inter`)
- Component classes (`.btn`, `.markdown`) defined in `@layer components`

### Code Formatting
- Prettier with: `printWidth: 160`, `singleQuote: true`, `tabWidth: 4` (2 for md/yaml)
- ESLint configured via VS Code settings

### Utilities (`src/utils.ts`)
- `getNetlifyContext()` — detects deployment context (dev/deploy-preview/production)
- `cacheHeaders(tags)` — generates Cache-Control + Cache-Tag headers for Netlify CDN
- `uploadDisabled` — checks `PUBLIC_DISABLE_UPLOADS` env var
- `generateBlob()` — creates random SVG blob shapes

## Netlify Platform Features Used

- **Blobs**: Key-value object store (`getStore`, `setJSON`, `list`) for persisting data
- **Edge Functions**: Deno-based functions in `netlify/edge-functions/` for geolocation rewrites
- **Image CDN**: `/.netlify/images?url=...&w=...` for on-the-fly image optimization
- **Cache Revalidation**: `purgeCache()` with cache tags for on-demand content invalidation

## Environment Variables

- `PUBLIC_DISABLE_UPLOADS` — set to disable blob uploads in the demo
- Netlify context variables are available automatically when deployed
