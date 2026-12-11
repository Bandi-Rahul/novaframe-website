import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const team = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      surname: z.string().optional(),
      initial: z.string(),
      role: z.string(),
      bio: z.string(),
      experience: z.string().optional(),
      photo: image(),
      alt: z.string(),
      // Head-and-shoulders crop: zoom, and the transform origin as percentages.
      zoom: z.number(),
      ox: z.number(),
      oy: z.number(),
      links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    }),
});

import { readdirSync } from 'node:fs';

// With no entries yet, use an empty loader so builds stay free of "no files found" warnings.
const hasWork = readdirSync('./src/content/work').some((f) => f.endsWith('.md'));
const work = defineCollection({
  loader: hasWork ? glob({ pattern: '**/*.md', base: './src/content/work' }) : { name: 'empty-work', load: async () => {} },
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      label: z.string(),
      kind: z.enum(['reel', 'website']),
      thumbnail: image(),
      alt: z.string(),
      video: z.string().optional(),
      url: z.string().optional(),
    }),
});

export const collections = { team, work };
