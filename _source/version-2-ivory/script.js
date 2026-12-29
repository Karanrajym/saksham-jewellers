(() => {
  document.getElementById('year').textContent = new Date().getFullYear();

  const header = document.querySelector('.header');
  const nav = document.getElementById('nav');
  const menu = document.querySelector('.menu');

  // Header gains its ivory ground once the page moves
  const onScroll = () => header.classList.toggle('solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Full-screen menu on tablet and phone
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });
  window.matchMedia('(min-width: 1001px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  // Copy fades in once as it arrives
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  // Mark the section being read
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(a => document.querySelector(a.hash));
  const mark = new IntersectionObserver(() => {
    const line = window.innerHeight * .4;
    const now = sections.filter(s => s.getBoundingClientRect().top <= line && s.getBoundingClientRect().bottom > line).pop();
    links.forEach(a => a.classList.toggle('on', !!now && a.hash === '#' + now.id));
  }, { rootMargin: '-40% 0px -59% 0px' });
  sections.forEach(s => mark.observe(s));
})();
