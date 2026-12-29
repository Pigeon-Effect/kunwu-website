/** The part of the i18n helpers that also runs in the Worker (worker/index.ts): nothing here may need Astro or Vite. */
import en from './en.json';
import zh from './zh.json';

export const locales = ['en', 'zh'] as const;
export type Lang = (typeof locales)[number];

export type Dict = typeof en;
// Compile-time guarantee that zh.json has exactly the same keys as en.json.
const zhDict: Dict = zh;
export const dicts: Record<Lang, Dict> = { en, zh: zhDict };

export const isLang = (value: unknown): value is Lang => locales.includes(value as Lang);

/** Replace {name} tokens in a string. */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));

/** "1 week", "3 weeks", "1 month", "2 months" – 1 周, 3 周, 1 个月, 2 个月 */
export const lengthLabel = (lang: Lang, length: { unit: 'week' | 'month'; count: number }): string => {
  const w = dicts[lang].common[length.unit === 'week' ? 'weeks' : 'months'];
  return length.count === 1 ? w.one : fill(w.other, { n: length.count });
};
