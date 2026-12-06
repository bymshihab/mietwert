import { nl } from './nl';
import { en } from './en';

export const languages = ['nl', 'en'] as const;
export type Lang = (typeof languages)[number];
export const dicts = { nl, en };

export const pages = ['', 'how-it-works', 'about', 'sell', 'privacy', 'imprint', 'thanks'] as const;
export type Page = (typeof pages)[number];

export const href = (lang: Lang, page: Page = '') => `/${lang}/${page ? page + '/' : ''}`;

// One static route per language × page; used by every [lang]/ page.
export const staticPaths = () => languages.map((lang) => ({ params: { lang } }));
