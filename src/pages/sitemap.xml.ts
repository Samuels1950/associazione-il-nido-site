// Builds sitemap.xml from the pages listed in src/data/pages.json, with each page's last-updated date.
import type { APIRoute } from 'astro';
import pages from '../data/pages.json';

export const GET: APIRoute = ({ site }) => {
  const urls = Object.entries(pages).map(([p, v]: [string, any]) =>
    `  <url><loc>${new URL(p, site).href}</loc>${v.updated ? `<lastmod>${v.updated}</lastmod>` : ''}</url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
