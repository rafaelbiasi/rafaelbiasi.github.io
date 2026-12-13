// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Idiomas do site (seção 3 da especificação): português na raiz,
// inglês em /en e esperanto em /eo.
export default defineConfig({
  site: 'https://rafaelbiasi.com.br',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'pt-br',
    locales: ['pt-br', 'en', 'eo'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt-br',
        locales: {
          'pt-br': 'pt-BR',
          en: 'en',
          eo: 'eo',
        },
      },
    }),
  ],
});
