import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

// ─────────────────────────────────────────────────────────────────────────────
// Content model. Everything the site displays is a file in src/content/.
// Adding a new entry never requires touching the visual layer — just drop a
// new .mdx (or a new row in a data file) that matches the schema below.
// ─────────────────────────────────────────────────────────────────────────────

// /writing — the journal on the bench. One .mdx per essay.
const writing = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    subtitle: z.string(), // one italic line under the title
    // how tended a piece is; seedlings are allowed to be wrong
    stage: z.enum(['seedling', 'budding', 'evergreen']).optional(),
    related: z.array(z.string()).optional(), // slugs of neighbouring pieces
    draft: z.boolean().optional(),
  }),
});

// /work — the greenhouse. Posts and case studies, grouped by org.
const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    org: z.enum(['amazon', 'notion', 'assembled', 'independent']),
    summary: z.string(),
    draft: z.boolean().optional(),
  }),
});

// /projects — the seedling tray. Side projects raised deliberately.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    status: z.enum(['sprouting', 'growing', 'harvested', 'dormant']),
    summary: z.string(),
    link: z.string().url().optional(),
    repo: z.string().url().optional(),
    draft: z.boolean().optional(),
  }),
});

// /books — the book crate. A flat data file; the soul is the one-line notes.
const books = defineCollection({
  loader: file('./src/content/books/books.yaml'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    shelf: z.enum(['kept close', 'argued with', 'returning to']),
    note: z.string(), // one opinionated italic sentence
  }),
});

// /colophon — the tending log. The site's changelog, in garden vocabulary.
const tending = defineCollection({
  loader: file('./src/content/tending/tending-log.yaml'),
  schema: z.object({
    id: z.string(),
    version: z.string(),
    date: z.coerce.date(),
    note: z.string(),
  }),
});

// Singleton prose pages (about, now, interests, work-intro, colophon-prose).
// Each is a single .mdx whose body is rendered inside its page.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    // /now uses this to render "planted this season · rewritten YYYY-MM-DD"
    lastTended: z.coerce.date().optional(),
  }),
});

export const collections = { writing, work, projects, books, tending, pages };
