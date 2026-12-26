import { defineConfig } from 'astro/config';
import markdown from './src/integrations/markdown.mjs';

export default defineConfig({
  // The address the site is published at. Every canonical, sitemap and
  // structured-data address follows it.
  site: 'https://associazioneilnido.it',
  trailingSlash: 'always',
  integrations: [markdown()],
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
});
