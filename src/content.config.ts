import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Entry ids are `<lang>/<slug>` (or just `<lang>` for single-file collections). */

/** Masters are not a collection: see src/data/masters.ts (both languages in one typed file). */

/**
 * The parts of the one program (/training): the branches of kung fu, and neigong, their inner side.
 * The slug is the anchor on the page (/training/#shaolin).
 */
const training = defineCollection({
  loader: glob({ pattern: '{en,zh}/*.md', base: './src/content/training' }),
  schema: z.object({
    part: z.enum(['kungfu', 'neigong']),
    title: z.string(),
    nameZh: z.string(),
    order: z.number(),
    summary: z.string(),
    focus: z.array(z.string()),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '{en,zh}/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    topic: z.enum(['before', 'training', 'life', 'booking']),
    order: z.number(),
  }),
});

export const collections = { training, faq };
