import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { cvSchema } from './content/cv-schema';

/** Um arquivo YAML por idioma: src/content/cv/pt-br.yaml, en.yaml, eo.yaml. */
const cv = defineCollection({
  loader: glob({
    base: './src/content/cv',
    pattern: '*.yaml',
    generateId: ({ entry }) => entry.replace(/\.yaml$/, ''),
  }),
  schema: cvSchema,
});

export const collections = { cv };
