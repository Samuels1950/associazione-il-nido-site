// "La settimana al Nido": the weekly timetable. Used by the homepage, by llms.txt and by the
// structured data, so a change here updates all three. Change UPDATED whenever the timetable changes.
export const UPDATED = { iso: '2026-12', label: 'dicembre 2026' };

export const WEEK: { day: string; dayEn: string; items: [string, string][] }[] = [
  { day: 'Lunedì', dayEn: 'Monday', items: [
    ['16.00 – 16.45', 'Musicalità 0–12 mesi'],
    ['16.45 – 17.30', 'Musicalità 12–24 mesi'],
    ['17.30 – 18.15', 'Musicalità 24–36 mesi'],
  ] },
  { day: 'Martedì', dayEn: 'Tuesday', items: [
    ['9.30 – 11.00', 'Yoga gravidanza'],
    ['11.00 – 12.30', 'Yoga mamme e bimbi'],
  ] },
  { day: 'Mercoledì', dayEn: 'Wednesday', items: [
    ['11.00 – 13.00', 'Spazio Mamma'],
    ['18.00 – 20.30', 'Corso preparto Carpe Diem'],
  ] },
  { day: 'Venerdì', dayEn: 'Friday', items: [
    ['11.00 – 13.00', 'English Mother Baby Circle'],
  ] },
];
