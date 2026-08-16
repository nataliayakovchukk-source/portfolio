const c=document.getElementById('caseCarousel');document.querySelector('.carousel-btn.next').addEventListener('click',()=>c.scrollBy({left:330,behavior:'smooth'}));document.querySelector('.carousel-btn.prev').addEventListener('click',()=>c.scrollBy({left:-330,behavior:'smooth'}));
;(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent = 'Меню';
  };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Закрыть' : 'Меню';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
