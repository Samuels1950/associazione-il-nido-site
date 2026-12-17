import { defineConfig } from 'astro/config';

export default defineConfig({
  // The address the site is published at. Every canonical, sitemap and
  // structured-data address follows it.
  site: 'https://associazioneilnido.it',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
});
