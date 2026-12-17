// Structured data (schema.org) for search engines, carried over from the WordPress site
// (Rank Math settings, November 2026); described as a non-profit association since 17 December 2026. The blog-style "Article" and "author" entries and the
// site-search action were left out: the static site has no posts, authors or search.
import { SITE_NAME, CONTACT } from '../data/site';

export function structuredData(path: string, page: { title: string; name: string; ogImage: string }, site: URL): string {
  const abs = (p: string) => new URL(p, site).href;
  const root = abs('/');
  const address = {
    '@type': 'PostalAddress',
    streetAddress: 'Via Marmorata, 169',
    addressLocality: 'Roma',
    addressRegion: 'RM',
    postalCode: '00153',
    addressCountry: 'IT',
  };
  const graph: any[] = [
    { '@type': 'Place', '@id': `${root}#place`, address },
    {
      // An association (non-profit) that runs courses; the birth services belong to the sister site.
      '@type': ['Organization', 'NGO'],
      description: 'Associazione senza scopo di lucro a Testaccio, Roma: corsi di preparazione alla nascita, yoga in gravidanza e dopo il parto, musicalità per bambini da 0 a 36 mesi, Spazio Mamma e English Mother Baby Circle.',
      foundingDate: '1997',
      areaServed: { '@type': 'City', name: 'Roma' },
      knowsAbout: ['Corsi preparto', 'Yoga in gravidanza', 'Yoga mamme e bimbi', 'Musicalità 0–36 mesi', 'Casa maternità'],
      '@id': `${root}#organization`,
      name: SITE_NAME,
      url: root,
      sameAs: ['https://www.facebook.com/associazioneilnido/', 'https://twitter.com/ilnidoroma'],
      email: CONTACT.email,
      telephone: CONTACT.phone,
      address,
      logo: {
        '@type': 'ImageObject',
        '@id': `${root}#logo`,
        url: abs('/assets/img/new-logo.png'),
        contentUrl: abs('/assets/img/new-logo.png'),
        caption: SITE_NAME,
        inLanguage: 'it-IT',
      },
      image: { '@id': `${root}#logo` },
      openingHours: ['Mo,Tu,We,Th,Fr 09:00-20:00'],
      location: { '@id': `${root}#place` },
    },
    {
      '@type': 'WebSite',
      '@id': `${root}#website`,
      url: root,
      name: SITE_NAME,
      publisher: { '@id': `${root}#organization` },
      inLanguage: 'it-IT',
    },
    {
      '@type': 'WebPage',
      '@id': `${abs(path)}#webpage`,
      url: abs(path),
      name: page.title,
      isPartOf: { '@id': `${root}#website` },
      about: path === '/' ? { '@id': `${root}#organization` } : undefined,
      primaryImageOfPage: { '@type': 'ImageObject', url: abs(page.ogImage) },
      inLanguage: 'it-IT',
      breadcrumb: path === '/' ? undefined : { '@id': `${abs(path)}#breadcrumb` },
    },
  ];
  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${abs(path)}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, item: { '@id': root, name: 'Home' } },
        { '@type': 'ListItem', position: 2, item: { '@id': abs(path), name: page.name } },
      ],
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
