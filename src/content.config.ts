import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies, one MDX file per language: src/content/projects/{es,en}/<slug>.mdx
 * The frontmatter feeds the landing summary; the MDX body is the full case study page.
 * Translations of the same project share `key`.
 */
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		key: z.string(),
		order: z.number(),
		draft: z.boolean().default(false),
		/** Published but unconfirmed: shows a "pending review" tag */
		pending: z.boolean().default(false),
		kind: z.enum(['web', 'mobile']),
		title: z.string(),
		/** Short line above the title, e.g. "2025 · Sitio web" */
		meta: z.string(),
		summary: z.string(),
		problem: z.string(),
		solution: z.string(),
		result: z.string(),
		role: z.string().optional(),
		duration: z.string().optional(),
		metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
		stack: z.array(z.string()).default([]),
		/** External links (live site, repo, stores); without `href` they show as pending */
		links: z.array(z.object({ label: z.string(), href: z.string().optional() })).default([]),
		/** Web: tall full-page screenshot in /public */
		image: z.string().optional(),
		/** Mobile: screenshots in /public (~9:19.5) */
		screens: z.array(z.string()).optional(),
	}),
});

export const collections = { projects };
