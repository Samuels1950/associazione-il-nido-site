// Builds /llms.txt, a plain-text summary of the association for AI assistants.
// The weekly timetable comes from src/data/week.ts, so it always matches the homepage.
import type { APIRoute } from 'astro';
import { CONTACT } from '../data/site';
import { WEEK, COURSES, UPDATED } from '../data/week';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const week = WEEK.map((d) => `- ${d.day} / ${d.dayEn}: ${d.items.map(([t, n]) => `${n} ${t.replace(/\./g, ':').replace(/ – /g, '–')}`).join('; ')}`).join('\n');
  const text = `# Associazione Il Nido e Casa Maternità Testaccio

> Associazione a Roma (quartiere Testaccio) che accompagna gravidanza, nascita e primi anni di vita del bambino: casa maternità con ostetriche, corsi preparto (anche in inglese: Birthing As A Couple), yoga in gravidanza, yoga mamme e bimbi, yoga ormonale, musicalità per bambini da 0 a 36 mesi, Spazio Mamma e un gruppo in inglese (English Mother Baby Circle).
> An association in Testaccio, Rome, supporting pregnancy, birth and early parenthood: a birth center (casa maternità) run with midwives, antenatal classes (also in English: Birthing As A Couple), pregnancy yoga, mother-and-baby yoga, hormonal yoga, music for babies aged 0–36 months, a mothers' group, and an English-language Mother Baby Circle.

Il sito è in italiano. / The site is in Italian.
Sito gemello per l'assistenza ostetrica e il parto / Sister site for midwifery care and birth: The Rome Birth Center, https://romebirthcenter.com/

## Contatti / Contact

- Indirizzo / Address: ${CONTACT.street}, 00153 Roma (RM), Italia
- Email: ${CONTACT.email}
- Telefono / Phone: ${CONTACT.phone}
- WhatsApp: ${CONTACT.whatsapp}
- Facebook: ${CONTACT.facebook}
- Instagram: ${CONTACT.instagram}
- Orari / Opening hours: lunedì–sabato / Monday–Saturday 9:00–20:00

## Pagine / Pages

- [Home](${abs('/')}): benvenuto e programma settimanale delle attività ("La settimana al Nido"), contatti e mappa.
- [Nascere in Casa Maternità](${abs('/nascere-in-casa-maternita/')}): che cos'è la casa maternità, chi può partorire lì, come si svolge il parto (naturale, senza interventi farmacologici, strumentali o manuali, in presenza di gravidanza fisiologica), l'assistenza dopo il parto e gli ambienti (ingresso, stanza gialla, stanza azzurra con vasca, stanza rosa, bagno).
- [Il nostro logo](${abs('/il-nostro-logo/')}): il significato del logo, "l'abbraccio che accoglie".
- [Chi siamo](${abs('/about/')}): l'associazione, i suoi scopi e le attività. / About the association.
- [Contatti](${abs('/contact/')}): indirizzo, telefono, WhatsApp, email e orari. / Contact details and opening hours.
- [Privacy e note legali](${abs('/privacy/')}): dati dell'associazione, privacy e uso del sito. / Privacy and legal notes.

## La settimana al Nido / Weekly programme

Orari aggiornati a ${UPDATED.label}; verificare sempre sul sito o contattando l'associazione. / Times as of ${UPDATED.iso}; check the site or contact the association for changes.

${week}

## Corsi / Courses

${COURSES.map((c) => `- ${c.name}: ${c.text}${c.textEn ? ' / ' + c.textEn : ''}${c.note ? ' ' + c.note : ''}`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
