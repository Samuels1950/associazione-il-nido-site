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
| "Il nostro logo" page | `src/pages/il-nostro-logo.astro` |
| "Nascere in Casa Maternità" page | `src/pages/nascere-in-casa-maternita.astro` |
| “Siti gemelli” bar, header and phone menu / footer | `src/components/Header.astro` / `src/components/Footer.astro` |
| Blue title band of the inner pages | `src/components/PageBand.astro` |
| Head tags (SEO, social previews, structured data) and page frame | `src/layouts/Base.astro` |
| Structured data (schema.org) for search engines | `src/lib/structured-data.ts` |
| Styles (fonts, colours, layout) | `src/styles/site.css` |
| Server settings (caching, security headers), robots.txt | `public/.htaccess`, `public/_astro/.htaccess`, `public/robots.txt` |
| Summary for AI assistants (copied from the WordPress site; update it when the timetable changes) | `public/llms.txt` |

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

1. `astro.config.mjs`: set `site` to `https://associazioneilnido.it`.
2. `src/data/site.ts`: set `TEST_SITE = false` (removes the test bar and the noindex tag).
3. `public/robots.txt`: replace with the go-live version written in its comments.
4. `public/.htaccess`: remove the `X-Robots-Tag` block.
5. On Hostinger, back up the WordPress site, then point associazioneilnido.it at the `deploy` branch of this repository.
   The parked domains associazioneilnido.com and associazioneilnido.eu follow automatically.
6. Submit `https://associazioneilnido.it/sitemap.xml` in Google Search Console.
