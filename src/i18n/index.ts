import en from './en.json';
import es from './es.json';

export const langs = ['en', 'es'] as const;
export type Lang = (typeof langs)[number];
export type Page = 'home' | 'about' | 'why';
export type Copy = typeof en;

const copy: Record<Lang, Copy> = { en, es: es as Copy };
export const t = (lang: Lang): Copy => copy[lang];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');

/** Localised slugs, as named in the 2027 copy deck. */
export const slugs: Record<Lang, Record<Exclude<Page, 'home'>, string>> = {
  en: { about: 'about', why: 'why-pipxlabs' },
  es: { about: 'nosotros', why: 'por-que-pipxlabs' },
};

export const url = (lang: Lang, page: Page): string =>
  page === 'home' ? `/${lang}/` : `/${lang}/${slugs[lang][page]}/`;
