import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { cvSchema } from './content/cv-schema';
import { projetoSchema } from './content/projetos-schema';

/** Um arquivo YAML por idioma: src/content/cv/pt-br.yaml, en.yaml, eo.yaml. */
const cv = defineCollection({
  loader: glob({
    base: './src/content/cv',
    pattern: '*.yaml',
    generateId: ({ entry }) => entry.replace(/\.yaml$/, ''),
  }),
  schema: cvSchema,
});

/** Estudos de caso: src/content/projetos/<idioma>/<estudo>.md (id "pt-br/ponte"). */
const projetos = defineCollection({
  loader: glob({
    base: './src/content/projetos',
    pattern: '*/*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: projetoSchema,
});

export const collections = { cv, projetos };
