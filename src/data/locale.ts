export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const pageNames = ['experience', 'projects', 'studies', 'about', 'cv', 'contact'] as const;
export type PageName = (typeof pageNames)[number];
export type SitePage = PageName | '';

export function withBase(href: string) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  return import.meta.env.BASE_URL.replace(/\/$/, '') + href;
}

export function pagePath(locale: Locale, page: SitePage = '', slug?: string) {
  if (page && slug) return withBase(`/${locale}/${page}/${slug}`);
  return withBase(page ? `/${locale}/${page}` : `/${locale}/`);
}

export function localizeLink(href: string, locale: Locale) {
  const path = href.split(/[?#]/, 1)[0];
  if (path === '/') return pagePath(locale) + href.slice(1);
  if (pageNames.some((name) => path === `/${name}` || path === `/${name}/`)) {
    return withBase(`/${locale}${href}`);
  }
  return withBase(href);
}
