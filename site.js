document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    const label = toggle.querySelector('.sr-only');
    if (label) label.textContent = isOpen ? 'Close menu' : 'Open menu';
    const icon = toggle.querySelector('span[aria-hidden="true"]');
    if (icon) icon.textContent = isOpen ? '×' : '☰';
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });
});
