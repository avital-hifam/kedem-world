// The mobile menu. Nothing else.
const btn = document.querySelector('.menu');
const nav = document.getElementById('mobile-nav');
const setOpen = (open) => {
  nav.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
  btn.textContent = open ? btn.dataset.close : btn.dataset.open;
};
btn?.addEventListener('click', () => setOpen(nav.hidden));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav && !nav.hidden) { setOpen(false); btn.focus(); }
});
matchMedia('(min-width: 821px)').addEventListener('change', (m) => { if (m.matches && nav) setOpen(false); });
