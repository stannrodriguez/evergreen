# stephanie's garden

A personal site built as an illustrated garden. The homepage is a fixed,
hand-drawn scene where each object opens a section; everything else is quiet,
static, file-based reading pages. Built with [Astro](https://astro.build) and
MDX content collections.

> The organizing idea: *a garden I'm responsible for — kept clean, planted for
> abundance, built to survive its seasons.*

**Why Astro:** it ships static HTML with zero client JS by default (the garden
scene is the only interactive island, and even it works without JS), which is
exactly the "quiet, near-zero-maintenance content site" this needs.

---

## Running it

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # static site → ./dist (deployable as-is)
npm run preview  # preview the production build
```

Deploys to **Vercel** or **Netlify** with no configuration — point either at the
repo; the build command is `npm run build` and the output directory is `dist`.

Before deploying, set the real domain in **`astro.config.mjs`** (`site:`). That
one value feeds canonical URLs, Open Graph tags, the sitemap, and the RSS feed.

---

## The one rule: fixed furniture

**The garden scene is append-only.** `src/components/GardenScene.astro` is drawn
once. You edit it *only to add a new object* when something big ships — never to
restyle, rearrange, or redraw what's already there. Adding content anywhere else
on the site must never require touching the scene or any visual file.

Everything below is "just add a file."

---

## Adding content

All content lives in `src/content/`. Frontmatter is type-checked (zod schemas in
`src/content.config.ts`) — if you get a field wrong, the build tells you.

### A new essay → `/writing`

Add one file: `src/content/writing/my-essay-slug.mdx`. That's the whole task —
it appears in the index and the RSS feed automatically.

```mdx
---
title: 'The title'
date: 2026-07-01
subtitle: 'one italic line under the title'
stage: seedling        # optional: seedling | budding | evergreen
related:               # optional: slugs of neighbouring pieces
  - 'another-essay-slug'
---

Your prose here. Markdown and MDX both work.
```

The **stage** dot marks how tended a piece is: `seedling` (faint), `budding`
(moss), `evergreen` (amber). Seedlings are allowed to be wrong. Omit `stage` for
no dot. Set `draft: true` to keep a piece out of the build.

### A new work post / case study → `/work`

Add `src/content/work/my-post.mdx`:

```mdx
---
title: 'What I shipped'
date: 2026-06-01
org: assembled          # amazon | notion | assembled | independent
summary: 'one-line summary shown in the index'
---
```

Posts are grouped by `org` on the index. To change the greenhouse framing or the
bio paragraph, edit **`src/content/pages/work-intro.mdx`** (prose only — no code).

### A new project → `/projects`

Add `src/content/projects/my-project.mdx`:

```mdx
---
title: 'Project name'
status: growing         # sprouting | growing | harvested | dormant
summary: 'one line'
date: 2026-05-01        # optional, used for ordering
link: https://…         # optional, external link
repo: https://…         # optional, source link
---
```

Status colors: `sprouting` faint · `growing` moss · `harvested` amber ·
`dormant` gray.

### A new book → `/books`

Append an entry to **`src/content/books/books.yaml`**:

```yaml
- id: unique-kebab-id
  title: Book Title
  author: Author Name
  shelf: kept close      # kept close | argued with | returning to
  note: One opinionated italic sentence — this is the soul of the page.
```

Books are grouped by `shelf`. The non-book **interests** ("Also growing here")
live in **`src/content/pages/interests.mdx`** — edit that one file.

---

## Updating the standing pages

- **`/about`** — `src/content/pages/about.mdx`. Structured around the three
  signpost distances (Manila / Los Angeles / home). Prose only.
- **`/now`** — `src/content/pages/now.mdx`. Update the four paragraphs and bump
  the `lastTended:` date in the frontmatter; it renders as
  "planted this season · rewritten YYYY-MM-DD".
- **`/colophon`** prose — `src/content/pages/colophon-prose.mdx`.

### The tending log (the site's changelog)

Append to **`src/content/tending/tending-log.yaml`** whenever something ships.
Use garden vocabulary — *tended, planted, harvested* — never "updated/published":

```yaml
- id: v1-1-0
  version: v1.1.0
  date: 2026-08-01
  note: planted the essays on interpretability; tidied the greenhouse.
```

---

## Project structure

```
src/
├── content.config.ts        # zod schemas for every collection
├── content/
│   ├── writing/*.mdx         # essays  → /writing  (+ RSS)
│   ├── work/*.mdx            # posts   → /work
│   ├── projects/*.mdx        # projects→ /projects
│   ├── books/books.yaml      # books   → /books
│   ├── tending/tending-log.yaml   # changelog → /colophon
│   └── pages/*.mdx           # singleton prose: about, now, interests, etc.
├── components/
│   ├── GardenScene.astro     # THE FIXED FURNITURE (append-only)
│   ├── BaseHead.astro        # SEO / OG / fonts
│   ├── Footer.astro          # text nav on every page
│   └── SectionHeader.astro   # shared back-link + h1 + subtitle
├── layouts/BaseLayout.astro
├── pages/                    # routes (mostly thin; content comes from src/content)
└── styles/global.css         # the whole "pale lichen" design system
```

## Design system

Palette **pale lichen**, three typefaces (Instrument Serif / Newsreader / IBM
Plex Mono), a single centered column, hairline borders, no shadows, no rounded
cards, no dark mode (the palette is the identity). It all lives in
`src/styles/global.css`. The full account is on the [`/colophon`](/colophon)
page.

## Accessibility & performance

- Every scene object is a real link: keyboard-focusable, 2px moss focus ring,
  proper `aria-label`, works with JavaScript disabled.
- Below ~640px (or with no JS) the scene scales down and a plain-text nav takes
  over; the same nav is in the footer of every page.
- `prefers-reduced-motion` disables all animation.
- Real text everywhere (SVG labels included); semantic HTML; RSS at `/rss.xml`.
