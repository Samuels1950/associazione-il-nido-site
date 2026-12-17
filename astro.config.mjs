import { defineConfig } from 'astro/config';

export default defineConfig({
  // The address the site is published at. Change this one line at go-live
  // (to https://associazioneilnido.it) and every canonical, sitemap and
  // structured-data address follows.
  site: 'https://static.associazioneilnido.it',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
});
