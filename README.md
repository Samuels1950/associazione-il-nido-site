# Associazione Il Nido website

Source of the Associazione Il Nido e Casa Maternità Testaccio site (associazioneilnido.it), built with [Astro](https://astro.build).
Astro turns these files into plain static HTML pages: no WordPress, no database, no plugins to update.

It started as a faithful copy of the WordPress site (17 December 2026: same three pages, wording, photos and addresses) and now uses
design C, “Blu Testaccio”: the navy frame of its sister site, the Rome Birth Center, around a bright blue Il Nido, with the same fonts (Lora, Open Sans) and colours.

Test address: https://static.associazioneilnido.it (hidden from search engines).

## Where things are

| To change… | Edit |
|---|---|
| Address, email, phone, WhatsApp, Facebook, map, menu, link to the sister site | `src/data/site.ts` |
| A page's title, description and social-preview photo | `src/data/pages.json` |
| Homepage: hero, timetable ("La settimana al Nido"), flyers, casa maternità photos, contact block | `src/pages/index.astro` |
| 30th anniversary band on the homepage (shown in 2027 only, then disappears by itself) | `src/pages/index.astro`, `.anniversary` in `src/styles/site.css`, `src/scripts/site.js` |
| "Il nostro logo" page | `src/pages/il-nostro-logo.astro` |
| "Nascere in Casa Maternità" page | `src/pages/nascere-in-casa-maternita.astro` |
| “Siti gemelli” bar, header and phone menu / footer | `src/components/Header.astro` / `src/components/Footer.astro` |
| “Chi siamo”, “Contatti”, “Privacy e note legali” pages (footer links in `src/data/site.ts`) | `src/pages/about.astro`, `contact.astro`, `privacy.astro` |
| Blue title band of the inner pages | `src/components/PageBand.astro` |
| Head tags (SEO, social previews, structured data) and page frame | `src/layouts/Base.astro` |
| Structured data (schema.org) for search engines | `src/lib/structured-data.ts` |
| Styles (fonts, colours, layout) | `src/styles/site.css` |
| Server settings (caching, security headers), robots.txt | `public/.htaccess`, `public/_astro/.htaccess`, `public/robots.txt` |
| Summary for AI assistants (the timetable updates by itself) | `src/pages/llms.txt.ts` |
| Markdown copies of the pages for AI agents (written by each build) | `src/integrations/markdown.mjs`, served by `public/.htaccess` |

### Photos

- Photos shown on pages live in `src/assets/img/`. Astro resizes them and adds the correct width and height when the site is built.
  Use them by file name: `img("file-name.webp")`. A misspelt name stops the build, so a broken photo can never go live.
- Photos that need a fixed address (social previews, structured data, site icons) live in `public/assets/img/`.
- `scripts/images.txt` records where each photo came from on the WordPress site.

### Fonts

Lora and Open Sans (SIL Open Font License), the same files as the Rome Birth Center site, are served from `public/assets/fonts/`,
not from Google Fonts, so visitors' browsers make no request to Google for them.

## Building

```
npm ci
npm run build      # the finished site is written to dist/
npm run preview    # view dist/ locally
```

Every push to `main` is built by GitHub Actions (`.github/workflows/build.yml`); the finished site is pushed to the `deploy` branch,
which Hostinger publishes automatically. The site is also rebuilt just after midnight on 1 January, so the footer's copyright year moves on.

## Going live (replacing the WordPress site)

The code changes are ready on the branch `go-live` (site address, test bar and noindex removed,
robots.txt opened, redirects from the old WordPress addresses in `public/.htaccess`). On switch day:

1. Back up the WordPress site in hPanel (Websites › associazioneilnido.it › Backups: files and database).
2. Merge `go-live` into `main`. GitHub builds the live version to the `deploy` branch.
   From that moment the test address static.associazioneilnido.it redirects to associazioneilnido.it.
3. On Hostinger, move the WordPress files out of `domains/associazioneilnido.it/public_html/` into a dated folder
   next to it (the database is left as it is), then connect associazioneilnido.it to the `deploy` branch
   of this repository. The aliases associazioneilnido.com and associazioneilnido.eu follow automatically.
4. Check every page, https, the redirects, photos and map; clear Hostinger's cache.
5. Verify the site in Google Search Console and submit `https://associazioneilnido.it/sitemap.xml`.
6. Remove the test website static.associazioneilnido.it in hPanel.

To go back: move the WordPress files back into `public_html` (the database was never changed).
