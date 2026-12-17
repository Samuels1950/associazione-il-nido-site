// Site-wide settings: name, contact details, menu and the test-site switch.

// Set to false at go-live: removes the test-version bar and the "noindex" tag.
export const TEST_SITE = true;

export const SITE_NAME = 'Associazione Il Nido e Casa Maternità Testaccio';

export const CONTACT = {
  street: 'Via Marmorata 169',
  city: '00153 Rome (RM)',
  email: 'ilnidoroma@gmail.com',
  phone: '06 57300707',
  phoneHref: '+390657300707',
  whatsapp: '349 1922450',
  whatsappHref: 'https://wa.me/393491922450',
  facebook: 'https://www.facebook.com/associazioneilnido',
  mapEmbed: 'https://maps.google.com/maps?q=Via%20Marmorata%20169&t=m&z=14&output=embed&iwloc=near',
};

// Menu, in order. The current page is highlighted automatically.
export const MENU = [
  { label: 'Home', href: '/' },
  { label: 'IL NOSTRO LOGO', href: '/il-nostro-logo/' },
  { label: 'NASCERE IN CASA MATERNITÀ', href: '/nascere-in-casa-maternita/' },
];
