// The courses of the Nido, with their weekly times. This one list feeds the timetable
// ("La settimana al Nido"), the course descriptions on the homepage, /llms.txt and the
// structured data, so a change here updates all of them. Change UPDATED whenever it changes.
// Wording from the course flyers and from John (17 December 2026).
export const UPDATED = { iso: '2026-12', label: 'dicembre 2026' };

export const DAYS = [
  ['Lunedì', 'Monday'],
  ['Martedì', 'Tuesday'],
  ['Mercoledì', 'Wednesday'],
  ['Giovedì', 'Thursday'],
  ['Venerdì', 'Friday'],
] as const;
type Day = (typeof DAYS)[number][0];

export interface Course {
  name: string;
  sessions: { day: Day; time: string; label?: string }[]; // label: the name in the timetable, if different
  text: string;
  textEn?: string;       // a second line in English, for the courses held in English
  note?: string;         // e.g. booking needed, number of meetings
  lang?: 'it' | 'en';    // language the course is held in
}

export const COURSES: Course[] = [
  {
    name: 'Musicalità, 0–36 mesi',
    sessions: [
      { day: 'Lunedì', time: '16.00 – 16.45', label: 'Musicalità 0–12 mesi' },
      { day: 'Lunedì', time: '16.45 – 17.30', label: 'Musicalità 12–24 mesi' },
      { day: 'Lunedì', time: '17.30 – 18.15', label: 'Musicalità 24–36 mesi' },
    ],
    text: 'Incontri di musica divisi per età, per favorire lo sviluppo dell’attitudine musicale di ciascun bambino.',
  },
  {
    name: 'Yoga in gravidanza',
    sessions: [{ day: 'Martedì', time: '9.30 – 11.00', label: 'Yoga gravidanza' }],
    text: 'Leggerezza nel respiro, forza fisica e mentale, centratura e consapevolezza, radicamento, accoglienza, coraggio e calma.',
  },
  {
    name: 'Yoga mamme e bimbi',
    sessions: [{ day: 'Martedì', time: '11.00 – 12.30' }],
    text: 'Per ritrovare il corpo dopo il parto tra mamme, con i propri bambini.',
  },
  {
    name: 'Birthing As A Couple',
    sessions: [{ day: 'Martedì', time: '18.00 – 20.30' }],
    text: 'Corso preparto in inglese per la coppia.',
    textEn: 'Prenatal classes at Nido, in English.',
    lang: 'en',
  },
  {
    name: 'Spazio Mamma',
    sessions: [{ day: 'Mercoledì', time: '11.00 – 13.00' }],
    text: 'Accoglienza e continuità durante il percorso della maternità: uno spazio di scambio e sostegno, di allattamento e di informazione, gratuito per le socie del Nido e i loro bimbi.',
    note: 'Prenotazione necessaria.',
  },
  {
    name: 'Corso preparto Carpe Diem',
    sessions: [{ day: 'Mercoledì', time: '18.00 – 21.00' }],
    text: 'Il corso preparto del Nido: un percorso di consapevolezza in coppia, un corso di preparazione attivo, profondo, vero e utile.',
    note: '8 incontri.',
  },
  {
    name: 'Yoga ormonale',
    sessions: [{ day: 'Giovedì', time: '19.30 – 21.00' }],
    text: 'Per il benessere femminile.',
  },
  {
    name: 'English Mother Baby Circle',
    sessions: [{ day: 'Venerdì', time: '11.00 – 13.00' }],
    text: 'Incontro in inglese: le mamme anglofone si ritrovano per condividere esperienze e competenze.',
    textEn: 'English-speaking moms meet to share experience and skills.',
    lang: 'en',
  },
];

// The timetable, built from COURSES: one entry per day that has sessions, in week order.
export const WEEK = DAYS.map(([day, dayEn]) => ({
  day,
  dayEn,
  items: COURSES.flatMap((c) => c.sessions.filter((s) => s.day === day).map((s) => [s.time, s.label ?? c.name] as [string, string]))
    .sort((a, b) => parseFloat(a[0]) - parseFloat(b[0])),
})).filter((d) => d.items.length > 0);
