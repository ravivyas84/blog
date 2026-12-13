# Conventions & Patterns

> **Auto-maintained**: Update this file when conventions change. See the "Keeping Context Files Updated" section below.

## Front Matter Schema

Markdown in `posts/` and `pages/` is loaded by Astro content collections. Front matter must start at the first line of the file and be delimited by exact `---` lines.

```yaml
---
title: "Post Title"
date: "YYYY-MM-DD"
slug: "url-slug-without-date"
tags:
  - Tag1
  - Tag2
description: "Meta description for SEO and Open Graph"
author: "Author Name"
---
```

| Field | Posts | Pages | Notes |
|---|---|---|---|
| `title` | Required | Required | Displayed as H1 and used in `<title>` / OG tags |
| `date` | Required | Optional | Format: `YYYY-MM-DD`; required for posts, optional for pages |
| `slug` | Required | Optional | Posts use it in dated permalinks; pages may omit it only for `pages/index.md` |
| `tags` | Optional | Optional | Arrays of strings; posts drive tag pages |
| `description` | Optional | Optional | Used in meta description and OG description |
| `author` | Optional | Optional | Defaults to "Ravi Vyas" if empty |
| `relatedPosts` | Optional | N/A | Ordered array of post ids/slugs for the post-page sidebar related-posts card |
| `layout` | Optional legacy | Optional legacy | Accepted for backward compatibility but ignored by Astro routing |

Legacy fields such as `discuss`, `hnlink`, and `twitter` may exist in older posts. They are tolerated but not used by the current site.

## URL Structure

- Blog posts: `https://ravivyas.com/YYYY/MM/DD/slug-name`
- Static pages: `https://ravivyas.com/page-slug/`
- Posts listing: `https://ravivyas.com/posts/`
- Tags listing: `https://ravivyas.com/tag/`
- Tag detail pages: `https://ravivyas.com/tag/tag-name/`
- RSS: `https://ravivyas.com/feed.xml`
- Sitemap: `https://ravivyas.com/sitemap.xml`

## Adding a New Blog Post

1. Create a new `.md` file in `posts/`
2. Add YAML front matter with at least `title`, `date`, and `slug`
3. Write content in Markdown below the front matter
4. Use H2 (`##`) headings — H2 and H3 appear in the floating section navigator
5. Images: place in `public/assets/` and reference as `/assets/filename.ext`
6. Run the build: `npm run build`
7. **Update `.llm/content.md`** with the new post entry

## Adding a New Static Page

1. Create a new `.md` file in `pages/`
2. Add YAML front matter (same schema, `slug` determines URL path)
3. Raw HTML is allowed in pages
4. If it should appear in nav, update `src/lib/site-profile.ts`
5. **Update `.llm/content.md`** with the new page entry

### Work-in-progress product pages

Unreleased products (`folio-explorer.md`, `disk-library.md`, `inbox-atlas.md`) follow one raw-HTML pattern so they look alike:

- A `.wip-callout` box at the top saying the product isn't available yet, linking to `#stay-updated`
- A `.product-subscribe` section with `id="stay-updated"` at the bottom: a Substack email form (`https://ravivyas.substack.com/subscribe`) tagged `data-umami-event-placement="product-{slug}"`
- A floating `.dn-cta-bar` whose button jumps to `#stay-updated`
- A matching entry in `featuredProjectItems` (`src/lib/site-profile.ts`) with `status: 'wip'`, which `StatusPill` shows as "WIP" with an amber dot (`--status-wip`)

When a product ships, change its status to `active`, remove the WIP callout and form, and point the CTA bar at the download or app link.

## Hardcoded Configuration

These values are hardcoded in Astro config, helper modules, and layout/components:

| Value | Location | Current |
|---|---|---|
| Site URL | `astro.config.mjs`, `src/lib/site.ts` | `https://ravivyas.com` |
| Default author | `src/lib/site.ts` | `Ravi Vyas` |
| Favicon path | `src/lib/site.ts` | `/favicon.ico` |
| Umami script | `src/lib/site.ts` | `https://umami.ravivyas.com/script.js` |
| Umami website ID | `src/lib/site.ts` | `50b4b12b-136c-43fd-9ce3-f363e870995b` |
| Umami events | `src/ui/PostSubscribeCard.tsx`, WIP product pages in `pages/` | `Newsletter subscribe` on the Subscribe button via `data-umami-event`, with `placement` = `sidebar`, `mobile-sheet`, or `product-{slug}` |
| Canonical URL base | `astro.config.mjs`, `src/layouts/BaseLayout.astro` | `https://ravivyas.com/` |
| Blog title | `src/lib/site.ts`, `src/ui/SiteHeader.tsx` | `Ravi Vyas` |
| Blog tagline | `src/lib/site.ts`, `src/ui/SiteHeader.tsx` | `Musings of a Learner` |
| Homepage latest count | `src/lib/site.ts` | 10 posts |
| Homepage/profile/footer/topic/project/quote data | `src/lib/site-profile.ts` | hardcoded structured site data for the concept homepage, projects/tools page, and favorite quotes |
| Primary header nav | `src/lib/content.ts`, `src/layouts/BaseLayout.astro` | derived from selected static pages plus special `Writing`, `Projects and Tools`, and dedicated `/about/` entries |
| Theme toggle script | `public/scripts/theme-toggle.js` | explicit light/dark toggle |
| Post chrome script | `public/scripts/site-chrome.js` | copy-link interactions + mobile header drawer |
| TOC script | `public/scripts/toc.js` | Post section grouping, inline "In this post" contents list (posts with 4+ H2s; shows 3, "+N more" opens the section navigator), and duplicate-hero suppression |

## Astro Conventions

- Shared document chrome lives in `src/layouts/BaseLayout.astro`
- Astro-only fragments live in `src/components/`
- Shared design-system components live in `src/ui/`
- Route files in `src/pages/` are static at build time; dynamic routes use `getStaticPaths()`
- Content queries and sorting should live in `src/lib/content.ts`
- Site-wide constants should live in `src/lib/site.ts`
- Site/profile/homepage data should live in `src/lib/site-profile.ts`
- The shared header nav is assembled from the `pages/` collection in `src/lib/content.ts` and passed into `SiteHeader` from `BaseLayout.astro`
- Shared UI intended for Storybook should be written as React components in `src/ui/`, then imported into Astro pages/layouts

- Use `SectionNavigator.astro` for the desktop section rail; its hover outline numbers H2s, indents H3s, wraps titles to two lines and dims sections already passed. A faint `NN/NN` counter sits above the ticks; the outline peeks open once per session after the reader passes `startAfter`. With `mobile`, small screens get a bottom bar (current section) that opens the outline as a sheet with a Hide button; optional `share` and `subscribe` slots add icon buttons that open their own panels (each with Close). Slot copies of `PostShareCard`/`PostSubscribeCard` take `idSuffix` to keep ids unique. Other UI can open it by dispatching a cancelable `section-navigator:open` event. Pass a heading selector and dispatch `page-sections-changed` after filtering its targets.

## Storybook Conventions

- Storybook config lives in `.storybook/`
- Stories should live next to or near the components they document using `*.stories.tsx`
- Storybook only loads stories from `src/ui/**/*.stories.tsx`
- Storybook uses the same global stylesheet from `public/styles/globals.css`
- Prefer stories for shared primitives, shell components, content cards, homepage sections, and the full homepage composition rather than one-off route files

## Homepage UI Conventions

- Shared styles use monochrome light and dark theme tokens in `public/styles/globals.css`, hairline borders, flat surfaces, and monospace dates. Active projects use a muted green status dot; WIP projects use an amber dot (`--status-wip`).
- The homepage is assembled from reusable React components in `src/ui/` and composed in `src/ui/home/HomePage.tsx`
- `BrandMark` is the composed wordmark lockup in the current theme’s primary text color
- The shared search field submits to `/search/?q=...`; `src/pages/search.json.ts` generates the full-text index and `src/ui/SearchResults.tsx` filters posts/pages client-side
- Fonts: use `var(--font-body)`, `var(--font-display)` or `var(--font-handwritten)`; do not add Google Fonts or other third-party font requests. A new weight or family means adding a self-hosted woff2 in `public/fonts/` with an `@font-face` at the top of `globals.css`
- The theme toggle remains functional and is wired by `public/scripts/theme-toggle.js`
- `src/layouts/BaseLayout.astro` inlines a small theme bootstrap script in `<head>` (via `set:html`, since `is:inline` scripts do not interpolate `{...}`) so a saved `site-theme` preference applies before first paint
- Favorite quotes are stored in `src/lib/site-profile.ts`; `FavoriteQuoteSection` randomly displays one quote on load and links to `/quotes/`

## Post Page Conventions

- Individual posts at `src/pages/[year]/[month]/[day]/[slug]/index.astro` use a dedicated two-column layout with a floating heading navigator in the gutter immediately left of the desktop sidebar, share card, related-posts card, subscribe card, handwritten note card, and previous/next navigation
- Post metadata such as word count and estimated reading time is derived in `src/lib/content.ts`
- Post hero images are inferred from the first suitable markdown image using helpers in `src/lib/post-meta.ts`; no placeholder hero is rendered when a post has no image
- Related posts are hand-curated using the optional `relatedPosts` front matter field; no automatic similarity logic is used
- Post-page interactivity is handled by `public/scripts/toc.js` and `public/scripts/site-chrome.js`

## Code Style

- Use standard Astro and TypeScript formatting
- Keep route files thin; prefer helpers in `src/lib/`
- No automated tests currently in the project

## Keeping Context Files Updated

**These `.llm/` context files must be kept in sync with the project.**

### When to Update

| Change | Files to Update |
|---|---|
| Add/remove/rename a blog post | `content.md` |
| Add/remove/rename a static page | `content.md`, `structure.md` |
| Change directory structure | `structure.md` |
| Add/change app dependencies or runtime/tooling | `tech-stack.md` |
| Change build steps or CI/CD | `build-and-deploy.md` |
| Change front matter schema or routing conventions | `conventions.md` |
| Change shared layouts/components or hardcoded config | `conventions.md`, `structure.md` |
| Add new `.llm/` context files | All files' cross-references |

### Build-Time Reminder

When running the build, verify that `.llm/` files are up to date. The recommended workflow:

1. Make your content or code changes
2. Run the build: `npm run build`
3. Review if any `.llm/` files need updating based on the table above
4. Commit the `.llm/` updates alongside your changes

### Automated Validation (Recommended Future Enhancement)

Consider adding a build step or pre-commit hook that:
- Counts `.md` files in `posts/` and compares to entries in `.llm/content.md`
- Warns if counts don't match
- This can be a simple Node.js script or npm script
