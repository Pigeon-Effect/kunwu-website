// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * The site lives at the root of its own domain. Both can be set from the environment, for another place:
 *   SITE_URL   origin, used for canonical / hreflang / og URLs and the sitemap
 *   SITE_BASE  path the site is served under
 * All internal links go through localePath() / asset() in src/i18n/utils.ts, which read the base.
 */
const site = process.env.SITE_URL || 'https://kunwukungfu.com';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: true,
      // `/` is a hand-written page (src/pages/index.astro) that picks en or zh.
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-Hans' } },
      filter: (page) => /\/(en|zh)\//.test(page),
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
    // not the default (Lightning CSS): it folds `animation-timeline` into the `animation` shorthand, which browsers
    // reject – every scroll-driven animation would be dropped from the built site
    build: { cssMinify: 'esbuild' },
  },
});
