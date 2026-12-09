import type { CollectionKey } from "astro:content";

export interface Section {
  collection: CollectionKey;
  slug: string;
  label: string;
  number: string;
  description: string;
}

export const sections: Section[] = [
  {
    collection: "journals",
    slug: "journal",
    label: "Journal",
    number: "01",
    description: "Thoughts, experiences and everyday moments.",
  },
  {
    collection: "articles",
    slug: "articles",
    label: "Articles",
    number: "02",
    description: "Long-form writing, ideas and perspectives.",
  },
  {
    collection: "notes",
    slug: "notes",
    label: "Notes",
    number: "03",
    description: "Knowledge, learning and collected references.",
  },
  {
    collection: "projects",
    slug: "projects",
    label: "Projects",
    number: "04",
    description: "Things I build, explore and experiment with.",
  },
  {
    collection: "life",
    slug: "life",
    label: "Life",
    number: "05",
    description: "Travel, tennis, photography and other memories.",
  },
];
