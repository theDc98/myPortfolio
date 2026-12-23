// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  redirects: {
    '/': '/en/',
    '/experience': '/en/experience',
    '/projects': '/en/projects',
    '/studies': '/en/studies',
    '/about': '/en/about',
    '/cv': '/en/cv',
    '/contact': '/en/contact',
  },
});
