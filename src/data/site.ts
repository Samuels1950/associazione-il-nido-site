// Site-wide settings: name, contact details, menu and the test-site switch.

// true shows the test-version bar and adds a "noindex" tag (used on the test site before go-live).
export const TEST_SITE = false;

export const SITE_NAME = 'Associazione Il Nido e Casa Maternità Testaccio';

// The association as registered (from its membership form). Shown on the privacy page.
export const LEGAL = {
  name: 'Il Nido – Associazione Mamme-Bimbi e Scuola di Genitori',
  taxCode: '97143430581',
};

export const CONTACT = {
  street: 'Via Marmorata 169',
  city: '00153 Rome (RM)',
  email: 'ilnidoroma@gmail.com',
  phone: '06 57300707',
  phoneHref: '+390657300707',
  whatsapp: '349 1922450',
  whatsappHref: 'https://wa.me/393491922450',
  facebook: 'https://www.facebook.com/associazioneilnido',
  instagram: 'https://www.instagram.com/ilnidodiroma/',
  // Opening hours, as on the Google Maps profile (Monday–Saturday 9.00–20.00).
  openingHours: ['Mo,Tu,We,Th,Fr,Sa 09:00-20:00'],
  mapEmbed: 'https://maps.google.com/maps?q=Via%20Marmorata%20169&t=m&z=14&output=embed&iwloc=near',
};

// Menu, in order. The current page is highlighted automatically.
export const MENU = [
  { label: 'Home', href: '/' },
  { label: 'La settimana', href: '/#settimana' },
  { label: 'Nascere in casa maternità', href: '/nascere-in-casa-maternita/' },
  { label: 'Il nostro logo', href: '/il-nostro-logo/' },
  { label: 'Contatti', href: '/#contatti' },
];

// Links in the footer. The addresses are in English because automatic checks look for "about" and "contact";
// /chi-siamo/ and /contatti/ lead there too (public/.htaccess).
export const FOOTER_LINKS = [
  { label: 'Chi siamo', href: '/about/' },
  { label: 'Contatti', href: '/contact/' },
  { label: 'Privacy e note legali', href: '/privacy/' },
];

// The sister site, linked from the bar at the top and from the footer.
export const SISTER = {
  name: 'The Rome Birth Center',
  tagline: 'Casa Maternità a Testaccio',
  href: 'https://romebirthcenter.com/',
};
