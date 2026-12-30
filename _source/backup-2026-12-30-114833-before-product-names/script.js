(() => {
  document.getElementById('year').textContent = new Date().getFullYear();
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- Menu ----- */
  const nav = document.getElementById('nav');
  const menu = document.querySelector('.menu');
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
  window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* ----- Hero slider ----- */
  const hero = document.querySelector('.hero');
  const slides = [...hero.querySelectorAll('.slide')];
  const ticks = [...hero.querySelectorAll('.ticks button')];
  const pause = hero.querySelector('.pause');
  let at = 0, timer = 0, stopped = calm, held = false, seen = true;

  const play = () => {
    clearTimeout(timer);
    const go = !stopped && !held && seen && !document.hidden;
    hero.classList.toggle('playing', go);
    hero.classList.toggle('stopped', stopped);
    pause.setAttribute('aria-label', stopped ? 'Play slideshow' : 'Pause slideshow');
    if (go) timer = setTimeout(() => show(at + 1), 7000);
  };
  // later slides carry data-src, so their photographs load only when they are about to appear
  const fetchSlide = i => slides[(i + slides.length) % slides.length].querySelectorAll('img[data-src]').forEach(img => {
    img.srcset = img.dataset.srcset; img.src = img.dataset.src;
    img.removeAttribute('data-src'); img.removeAttribute('data-srcset');
  });
  let ready = false;
  window.addEventListener('load', () => setTimeout(() => { ready = true; fetchSlide(at + 1); }, 1500));
  const show = n => {
    at = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle('on', i === at); s.inert = i !== at; });
    ticks.forEach((t, i) => i === at ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
    fetchSlide(at);
    if (ready) fetchSlide(at + 1);
    play();
  };
  hero.querySelectorAll('[data-hero]').forEach(b => b.addEventListener('click', () => show(at + Number(b.dataset.hero))));
  ticks.forEach((t, i) => t.addEventListener('click', () => show(i)));
  pause.addEventListener('click', () => { stopped = !stopped; play(); });
  hero.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  const hold = v => () => { held = v; play(); };
  hero.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) hold(true)(); });
  hero.addEventListener('focusout', hold(false));
  document.addEventListener('visibilitychange', play);
  new IntersectionObserver(([e]) => { if (seen !== e.isIntersecting) { seen = e.isIntersecting; play(); } }, { threshold: .2 }).observe(hero);

  let sx = null, sy = 0;
  hero.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  window.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(at + (dx < 0 ? 1 : -1));
  });
  window.addEventListener('pointercancel', () => { sx = null; });
  hero.addEventListener('dragstart', e => e.preventDefault());
  show(0);

  /* ----- Sliders: native scrolling, plus arrows, mouse drag and progress ----- */
  const slider = (rail, items, onSync) => {
    const arrows = [...document.querySelectorAll(`[data-rail][aria-controls="${rail.id}"]`)];
    // photographs differ in width, so work from each one's real position
    const left = el => el.getBoundingClientRect().left + rail.scrollLeft;
    const stops = () => items.map(el => left(el) - left(items[0]));
    const nearest = () => { const s = stops(), x = rail.scrollLeft; return s.reduce((b, v, i) => Math.abs(v - x) < Math.abs(s[b] - x) ? i : b, 0); };
    const slideTo = i => rail.scrollTo({ left: stops()[Math.max(0, Math.min(items.length - 1, i))], behavior: calm ? 'auto' : 'smooth' });
    const sync = () => {
      const max = rail.scrollWidth - rail.clientWidth, x = rail.scrollLeft;
      arrows[0].disabled = x < 8;
      arrows[1].disabled = x > max - 8;
      onSync(x, max, stops);
    };
    arrows.forEach(b => b.addEventListener('click', () => slideTo(nearest() + Number(b.dataset.rail))));
    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    sync();

    let drag = null, moved = false;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button) return;
      drag = { x: e.clientX, left: rail.scrollLeft }; moved = false;
    });
    window.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) { moved = true; rail.classList.add('drag'); }
      if (moved) rail.scrollLeft = drag.left - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!drag) return;
      drag = null;
      if (!moved) return;
      slideTo(nearest());
      setTimeout(() => rail.classList.remove('drag'), 450);
    });
    rail.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
    rail.addEventListener('dragstart', e => e.preventDefault());
    return slideTo;
  };

  const rail = document.getElementById('rail');
  const bar = document.querySelector('.rail-bar i');
  slider(rail, [...rail.children], (x, max) => {
    const share = rail.clientWidth / rail.scrollWidth;
    bar.style.width = share * 100 + '%';
    bar.style.transform = `translateX(${max > 0 ? (x / max) * (1 / share - 1) * 100 : 0}%)`;
  });

  /* Silver: the group names jump along the row, and mark where you are */
  const silver = document.getElementById('silver-rail');
  const cards = [...silver.querySelectorAll('li, .silver-ask')];
  const tabs = [...document.querySelectorAll('[data-group]')];
  const firsts = tabs.map(t => cards.indexOf(document.getElementById(t.dataset.group).querySelector('li')));
  let picked = -1; // the last groups share the end of the row, so remember which one was chosen
  const mark = (x, max, stops) => {
    const s = stops();
    const on = x > max - 8 ? (picked >= 0 && s[firsts[picked]] > max - 8 ? picked : tabs.length - 1)
      : Math.max(0, firsts.filter(i => s[i] <= x + 8).length - 1);
    tabs.forEach((t, i) => i === on ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
  };
  const toCard = slider(silver, cards, mark);
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    picked = i;
    toCard(firsts[i]);
    silver.dispatchEvent(new Event('scroll')); // already at the end: nothing moves, so mark it now
  }));
  ['pointerdown', 'wheel', 'keydown'].forEach(n => silver.addEventListener(n, () => { picked = -1; }, { passive: true }));
  document.querySelectorAll('[data-rail][aria-controls="silver-rail"]').forEach(b => b.addEventListener('click', () => { picked = -1; }));

  /* ----- Fades and current section ----- */
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal, .hang').forEach(el => reveal.observe(el));

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    links.find(a => a.hash === '#' + e.target.id)?.classList.toggle('on', e.isIntersecting);
  }), { rootMargin: '-45% 0px -54% 0px' });
  links.forEach(a => spy.observe(document.querySelector(a.hash)));
})();
