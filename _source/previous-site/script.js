(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Smooth scrolling, driven by GSAP's ticker when GSAP is available.
  let lenis;
  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (window.gsap) {
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  // Mobile navigation
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) lenis?.stop(); else lenis?.start();
  };
  toggle?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  // In-page links: close the menu, then scroll to clear the sticky header.
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    if (nav.classList.contains('open')) setMenu(false);
    const id = a.getAttribute('href');
    const target = document.querySelector(id);
    if (!lenis || !target || a.classList.contains('skip-link')) return;
    e.preventDefault();
    const header = document.querySelector('.site-header').offsetHeight;
    lenis.scrollTo(id === '#top' ? 0 : target, { offset: id === '#top' ? 0 : -header });
    history.pushState(null, '', id);
  }));

  // Highlight the section being read
  const links = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const spy = new IntersectionObserver(entries => entries.forEach(entry => {
    const link = links.find(l => l.hash === '#' + entry.target.id);
    link?.classList.toggle('active', entry.isIntersecting);
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = document.querySelector(l.hash); if (s) spy.observe(s); });

  // Entrances. Hidden states are only set here, so content stays visible if the CDN fails.
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    lenis?.on('scroll', ScrollTrigger.update);
    gsap.from('.hero-content > *', { y: 24, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out' });
    gsap.utils.toArray('.reveal').forEach(el => {
      gsap.from(el, { y: 30, opacity: 0, duration: .9, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    gsap.fromTo('.signature-photo img', { scale: 1.05 }, { scale: 1, ease: 'none',
      scrollTrigger: { trigger: '.signature-piece', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }

  // Gold dust over the hero. Runs only while the hero is on screen.
  const mount = document.getElementById('gold-canvas');
  if (mount && !reduceMotion) {
    const canvas = mount.appendChild(document.createElement('canvas'));
    const ctx = canvas.getContext('2d');
    const dust = Array.from({ length: 60 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + .4,
      v: Math.random() * .00022 + .00006, p: Math.random() * 6.28
    }));
    let w, h, frame = 0;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = mount.clientWidth; h = mount.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = t => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#dcb86f';
      dust.forEach(d => {
        d.y -= d.v; if (d.y < 0) d.y = 1;
        ctx.globalAlpha = .3 + .25 * Math.sin(t / 1100 + d.p);
        ctx.beginPath();
        ctx.arc((d.x + Math.sin(t / 5000 + d.p) * .008) * w, d.y * h, d.r, 0, 6.29);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    size();
    window.addEventListener('resize', size, { passive: true });
    new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(draw);
    }).observe(mount);
  }
})();
