// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://lucas-nahuel-pinto.github.io',
  trailingSlash: 'never',
  redirects: {
    '/': '/intro.html',
  },
});
