/**
 * Esquema dos estudos de caso (T09). O cabeçalho (frontmatter) de cada arquivo
 * em src/content/projetos/<idioma>/ é validado na geração; o texto fica no corpo
 * do Markdown. Objetos estritos: campos desconhecidos são recusados.
 */
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { lista, objeto, texto } from './cv-schema';

const endereco = (campo: string) =>
  z
    .url({
      protocol: /^https$/,
      error: `O campo "${campo}" deve ser um endereço https completo.`,
    })
    .min(1);

export const projetoSchema = ({ image }: SchemaContext) =>
  objeto('projeto', {
    titulo: texto('titulo'),
    resumo: texto('resumo'),
    situacao: texto('situacao'),
    codigo: endereco('codigo'),
    tecnologias: lista('tecnologias', texto('tecnologia')),
    imagem: image(),
    imagemAlt: texto('imagemAlt'),
    /** Menor número vem primeiro na lista de /projetos. */
    ordem: z.number({ error: 'O campo "ordem" deve ser um número.' }).int(),
  });
