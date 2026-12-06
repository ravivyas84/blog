# Build & Deploy

> **Auto-maintained**: Update this file when build steps or CI/CD changes. See [conventions.md](conventions.md) for update instructions.

## Prerequisites

- Node.js 26.x installed
- npm available locally

## Local Build

```bash
# From the project root:

# 1. Install dependencies
npm ci

# 2. Build the static site into build/
npm run build

# Optional: build Storybook into storybook-static/
npm run build-storybook
```

The build will:
1. Sync Astro content collections from `posts/` and `pages/`
2. Validate front matter with the collection schemas
3. Render individual post pages → `build/YYYY/MM/DD/slug/index.html`
4. Render static pages from `pages/` → `build/{slug}/index.html` (or `build/index.html` for the homepage)
5. Render the all-posts listing → `build/posts/index.html`
6. Render the all-tags listing → `build/tag/index.html`
7. Render per-tag listing pages → `build/tag/{tag}/index.html`
8. Render dedicated app/static routes such as `/quotes/` and `/projects-and-tools/`
9. Render the search page → `build/search/index.html`
10. Generate the search index → `build/search.json`
11. Generate RSS feed → `build/feed.xml`
12. Generate sitemap → `build/sitemap.xml`
13. Copy `public/` into `build/`

## Storybook

```bash
# Run Storybook locally
npm run storybook

# Build the static Storybook site
npm run build-storybook
```

Storybook outputs to `storybook-static/` and documents the shared React UI components used by Astro pages.

## Output Structure

```
build/
├── index.html                        # Homepage
├── posts/index.html                  # All posts listing
├── quotes/index.html                 # Favorite quotes page
├── search/index.html                 # Client-side search page
├── search.json                       # Build-time full-text search index
├── tag/index.html                    # All tags listing
├── tag/{tag}/index.html              # Per-tag post listings
├── feed.xml                          # RSS feed
├── sitemap.xml                       # Sitemap
├── YYYY/MM/DD/slug/index.html        # Individual blog posts
├── videos/index.html                 # Static pages
├── dailynotes/index.html
├── capabilitymap/index.html
├── odiocast/index.html
├── puremetrics/index.html
├── styles/                           # Copied from public/
├── scripts/                          # Copied from public/
├── assets/                           # Copied from public/
└── favicon.ico                       # Copied from public/
```

## Vercel deployment

Vercel builds the site from the repository root. Use Node.js `26.x` in Project Settings → Build and Deployment to match `engines.node` in `package.json`. The build command is `npm run build` and the output directory is `build/`.

## Local Preview

After running `npm run build`, serve the `build/` directory with any static file server:

```bash
# Example using Python
python3 -m http.server -d build 8000
```

Then open `http://localhost:8000`.

## Artifacts (git-ignored)

- `build/` — generated output directory
- `node_modules/` — installed dependencies
- `.astro/` — Astro cache/output metadata
- `storybook-static/` — generated Storybook site
