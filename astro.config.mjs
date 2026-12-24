// @ts-check
import { defineConfig } from 'astro/config';

const base = (process.env.GITHUB_PAGES_BASE ?? '').replace(/\/$/, '');

// https://astro.build/config
export default defineConfig({
  site: process.env.GITHUB_PAGES_SITE,
  base: base || '/',
  redirects: {
    '/': `${base}/en/`,
    '/experience': `${base}/en/experience`,
    '/projects': `${base}/en/projects`,
    '/studies': `${base}/en/studies`,
    '/about': `${base}/en/about`,
    '/cv': `${base}/en/cv`,
    '/contact': `${base}/en/contact`,
  },
});
