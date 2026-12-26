import {defineCollection,z} from 'astro:content';
import {glob} from 'astro/loaders';
export const collections = {
  journal: defineCollection({
    loader:glob({base:'./src/content/journal',pattern:'**/*.{md,mdx}'}),
    schema:z.object({title:z.string(), date:z.coerce.date(), draft:z.boolean().default(true),
      summary:z.string().default(""), category:z.string().default("Engineering"),
      reference:z.string().regex(/^[A-Z]{3}-[0-9]{3,}$/).optional(),
      image:z.string().optional()})
  })
};
