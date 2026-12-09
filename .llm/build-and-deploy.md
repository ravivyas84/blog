# Build & Deploy

> **Auto-maintained**: Update this file when build steps or CI/CD changes. See [conventions.md](conventions.md) for update instructions.

## Prerequisites

- Node.js 20+ installed
- npm available locally

## Local Build

```bash
# From the project root:

# 1. Install dependencies
npm install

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

## CI/CD Pipeline

**File**: `.github/workflows/go.yml`

**Triggers**:
- Push to `main` → production deployment
- Push to `preview` → preview deployment
- PR against `main` → build only (no deploy step runs)

**Steps**:
1. `actions/checkout@v4` — checkout code
2. `actions/setup-node@v4` — install Node 20 and enable npm cache
3. `npm ci` — install exact dependencies from `package-lock.json`
4. `npm run build` — generate static site with Astro
5. Deploy step (branch-conditional):
   - `main` branch: `cd build && npx vercel --prod --token $TOKEN` (production)
   - `preview` branch: `cd build && npx vercel --token $TOKEN` (Vercel preview environment)

**Secrets required**:
- `VERCEN_TOKEN` — Vercel deployment token (note: variable name has a typo, kept for compatibility)

## Local Preview

After running `npm run build`, serve the `build/` directory with any static file server:

```bash
# Example using Python
python3 -m http.server -d build 8000
```

Then open `http://localhost:8000`.

## Performance Checks

`scripts/lighthouse.mjs` runs mobile Lighthouse several times per URL and reports the median score, FCP, LCP, TBT, CLS, total bytes, font bytes and request count. Lighthouse is run through `npx` (pinned version in the script), so it is not a site dependency.

```bash
# Production (default base), 3 runs per URL, saved to perf/<label>.json
npm run perf -- --label baseline-production

# A Vercel preview or a local `npm run preview` server
npm run perf -- --base http://localhost:4321 --label my-change

# Specific paths, more runs
npm run perf -- --runs 5 / /posts/
```

Default URLs: the homepage, `/2026/02/22/something-big-is-happening-notes-from-my-world/` and the image-heavy `/2026/05/03/ide-as-thinking-harness/`. Results are committed in `perf/` so before/after numbers can be compared. Set `CHROME_PATH` to choose the Chrome binary.

## Artifacts (git-ignored)

- `build/` — generated output directory
- `node_modules/` — installed dependencies
- `.astro/` — Astro cache/output metadata
- `storybook-static/` — generated Storybook site
