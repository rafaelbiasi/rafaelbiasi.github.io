/**
 * Textos de interface, separados dos componentes (seção 3 da especificação).
 * O conteúdo do currículo NÃO fica aqui: ele virá dos arquivos YAML (T02).
 */

export const languages = {
  'pt-br': { label: 'Português', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
  en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US' },
  eo: { label: 'Esperanto', htmlLang: 'eo', ogLocale: 'eo' },
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'pt-br';

const ptBr = {
  'site.name': 'Rafael Biasi',
  'a11y.skipToContent': 'Pular para o conteúdo',
  'nav.label': 'Navegação principal',
  'nav.home': 'Início',
  'nav.cv': 'Currículo',
  'home.title': 'Rafael Biasi',
  'home.description': 'Rafael Costa Biasi, Desenvolvedor Back-end Java.',
  'home.role': 'Desenvolvedor Back-end Java',
  'home.placeholder': 'Página de exemplo. O conteúdo definitivo vem na tarefa T05.',
  'footer.source': 'Código-fonte',
} as const;

export type UiKey = keyof typeof ptBr;

/** O pt-BR é completo; os demais idiomas podem ter traduções parciais. */
export const ui: { 'pt-br': Record<UiKey, string> } & Record<
  Exclude<Lang, 'pt-br'>,
  Partial<Record<UiKey, string>>
> = {
  'pt-br': ptBr,
  en: {},
  eo: {},
};
