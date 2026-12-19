/**
 * Esquema do currículo (CV-01). Vale para todos os idiomas (pt-br.yaml, en.yaml…).
 * Campo obrigatório ausente ou inválido interrompe a geração.
 * Objetos estritos: campos desconhecidos (ex.: telefone, endereço) são recusados (CV-07).
 */
import { z } from 'astro/zod';

export const texto = (campo: string) =>
  z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? `Campo obrigatório ausente: "${campo}".`
          : `O campo "${campo}" deve ser um texto.`,
    })
    .trim()
    .min(1, { error: `O campo "${campo}" não pode ficar vazio.` });

export const lista = <T extends z.ZodType>(campo: string, item: T) =>
  z
    .array(item, {
      error: (issue) =>
        issue.input === undefined
          ? `Campo obrigatório ausente: "${campo}".`
          : `O campo "${campo}" deve ser uma lista.`,
    })
    .min(1, { error: `A lista "${campo}" precisa ter pelo menos um item.` });

export const objeto = <T extends z.core.$ZodLooseShape>(campo: string, forma: T) =>
  z.strictObject(forma, {
    error: (issue) =>
      issue.code === 'unrecognized_keys'
        ? `Campo não previsto em "${campo}": ${issue.keys.join(', ')}.`
        : issue.input === undefined
          ? `Campo obrigatório ausente: "${campo}".`
          : `O campo "${campo}" deve ser um objeto.`,
  });

/** Mês no formato AAAA-MM. O YAML pode ler 2024-06 como texto; aceitamos só esse formato. */
const mes = (campo: string) =>
  z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? `Campo obrigatório ausente: "${campo}".`
          : `O campo "${campo}" deve estar no formato AAAA-MM.`,
    })
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, {
      error: `O campo "${campo}" deve estar no formato AAAA-MM (ex.: 2024-06).`,
    });

const ano = (campo: string) =>
  z
    .number({
      error: (issue) =>
        issue.input === undefined
          ? `Campo obrigatório ausente: "${campo}".`
          : `O campo "${campo}" deve ser um ano (ex.: 2004).`,
    })
    .int()
    .min(1900)
    .max(2100);

const destaque = objeto('destaque', {
  cliente: texto('cliente').optional(),
  texto: texto('texto'),
});

const experiencia = objeto('experiência', {
  empresa: texto('empresa'),
  complemento: texto('complemento').optional(),
  cargo: texto('cargo'),
  inicio: mes('inicio'),
  /** Ausente = experiência atual. */
  fim: mes('fim').optional(),
  destaques: lista('destaques', destaque),
}).refine((e) => e.fim === undefined || e.fim >= e.inicio, {
  error: 'O campo "fim" não pode ser anterior a "inicio".',
  path: ['fim'],
});

export const cvSchema = objeto('currículo', {
  cabecalho: objeto('cabecalho', {
    nome: texto('nome'),
    cargo: texto('cargo'),
    localizacao: texto('localizacao'),
    preferencia: texto('preferencia'),
  }),
  contato: objeto('contato', {
    email: z.email({ error: 'O campo "email" deve ser um e-mail válido.' }),
    links: lista(
      'links',
      objeto('link', {
        rotulo: texto('rotulo'),
        url: z.url({
          protocol: /^https$/,
          error: 'O campo "url" deve ser um endereço https:// válido.',
        }),
      }),
    ),
    freelance: texto('freelance').optional(),
  }),
  resumo: texto('resumo'),
  experiencias: lista('experiencias', experiencia),
  projetos: lista(
    'projetos',
    objeto('projeto', {
      nome: texto('nome'),
      descricao: texto('descricao'),
      /** Identificador do estudo de caso em src/content/projetos/<idioma>/<estudo>.md, se houver. */
      estudo: texto('estudo').optional(),
    }),
  ),
  habilidades: objeto('habilidades', {
    principais: lista('principais', texto('habilidade')),
    tambem: lista('tambem', texto('habilidade')).optional(),
  }),
  formacao: lista(
    'formacao',
    objeto('formação', {
      titulo: texto('titulo'),
      instituicao: texto('instituicao').optional(),
      ano: ano('ano'),
    }),
  ),
  idiomas: lista(
    'idiomas',
    objeto('idioma', {
      idioma: texto('idioma'),
      nivel: texto('nivel'),
    }),
  ),
});

export type Cv = z.infer<typeof cvSchema>;
