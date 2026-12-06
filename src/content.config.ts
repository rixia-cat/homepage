import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const optionalDateTime = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce.date().optional()
);

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      slug: z.string(),
      publishedAt: z.coerce.date(),
      updatedAt: optionalDateTime,
      tags: z.array(z.string()).default([]),
      leadingImage: image().optional(),
      leadingImageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const scribble = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/scribble" }),
  schema: z.object({
    title: z.string(),
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
  }),
});

export const collections = { blog, scribble };
