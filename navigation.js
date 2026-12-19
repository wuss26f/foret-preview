(() => {
  'use strict';
  const menu = document.querySelector('.mobile-navigation');
  if (menu) {
    const summary = menu.querySelector('summary');
    const close = (focus = false) => { menu.open = false; if (focus) summary.focus(); };
    menu.addEventListener('toggle', () => summary.setAttribute('aria-label', menu.open ? 'Close navigation menu' : 'Open navigation menu'));
    menu.querySelector('nav').addEventListener('click', event => { if (event.target.closest('a')) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.open) close(true); });
    document.addEventListener('click', event => { if (menu.open && !menu.contains(event.target)) close(); });
    matchMedia('(min-width: 961px)').addEventListener('change', event => { if (event.matches) close(); });
  }
  // Compatibility only for old homepage section bookmarks. All primary links are ordinary URLs.
  if (document.body.dataset.page === 'home') {
    const routes = {'#menu':'menu/','#breakfast':'menu/breakfast/','#story':'about/','#about':'about/','#visit':'#hours-location','#hours':'#hours-location'};
    const redirect = () => { const route = routes[location.hash]; if (route) { const target = new URL(route, document.baseURI); target.search = location.search; location.replace(target.href); } };
    window.addEventListener('hashchange', redirect);
    redirect();
  }
})();
