import { defaultLang, languages, months, ui, type Lang, type UiKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/** Descobre o idioma pelo primeiro segmento do caminho (/en/..., /eo/...). */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

/** Devolve uma função de tradução; usa o pt-BR quando falta a tradução. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui['pt-br'][key];
  };
}

/** Caminho com o prefixo do idioma (o pt-BR fica na raiz). */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}

/** Formata um mês "AAAA-MM" como "Jun/2024". */
export function formatMonth(yearMonth: string, lang: Lang): string {
  const [year, month] = yearMonth.split('-');
  const names = months[lang] ?? months['pt-br'];
  const name = names[Number(month) - 1];
  if (year === undefined || name === undefined) {
    throw new Error(`Mês inválido: "${yearMonth}" (esperado AAAA-MM).`);
  }
  return `${name}/${year}`;
}

/** Endereço legível, sem protocolo, "www." e barra final: linkedin.com/in/rafael-biasi */
export function readableUrl(url: string): string {
  const u = new URL(url);
  const path = u.pathname.replace(/\/+$/, '');
  return `${u.hostname.replace(/^www\./, '')}${path}${u.search}`;
}

/** Normaliza um caminho para comparação (sem barra final, exceto a raiz). */
export function normalizePath(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}
