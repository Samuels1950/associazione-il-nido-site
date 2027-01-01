// Phone menu: the ☰ button opens and closes the menu.
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('site-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  });
}

// The 30th anniversary band belongs to 2027: hide it afterwards even if the site was not rebuilt.
if (new Date().getFullYear() > 2027) {
  const band = document.querySelector('.anniversary');
  if (band) band.hidden = true;
}
