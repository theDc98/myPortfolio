export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const pageNames = ['experience', 'projects', 'studies', 'about', 'cv', 'contact'] as const;
export type PageName = (typeof pageNames)[number];
export type SitePage = PageName | '';

export function pagePath(locale: Locale, page: SitePage = '', slug?: string) {
  if (page && slug) return `/${locale}/${page}/${slug}`;
  return page ? `/${locale}/${page}` : `/${locale}/`;
}

export function localizeLink(href: string, locale: Locale) {
  const path = href.split(/[?#]/, 1)[0];
  if (path === '/') return pagePath(locale) + href.slice(1);
  if (pageNames.some((name) => path === `/${name}` || path === `/${name}/`)) {
    return `/${locale}${href}`;
  }
  return href;
}
