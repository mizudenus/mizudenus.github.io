
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const contentSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  category: z.string().optional(),
  cover: z.string().optional(),
  //add img gallery
  gallery: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
});

const articles = defineCollection({
  loader: glob({
    base: "./src/content/articles",
    pattern: "**/*.{md,mdx}",
  }),
  schema: contentSchema,
});

const journals = defineCollection({
  loader: glob({
    base: "./src/content/journals",
    pattern: "**/*.{md,mdx}",
  }),
  schema: contentSchema,
});

const notes = defineCollection({
  loader: glob({
    base: "./src/content/notes",
    pattern: "**/*.{md,mdx}",
  }),
  schema: contentSchema,
});

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "**/*.{md,mdx}",
  }),
  schema: contentSchema,
});

const life = defineCollection({
  loader: glob({
    base: "./src/content/life",
    pattern: "**/*.{md,mdx}",
  }),
  schema: contentSchema,
});

export const collections = {
  articles,
  journals,
  notes,
  projects,
  life,
};
