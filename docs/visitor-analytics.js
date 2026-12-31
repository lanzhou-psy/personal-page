/* MapMyVisitors: collect only on the published GitHub Pages site. */
(() => {
  'use strict';
  if (location.hostname !== 'lanzhou-psy.github.io' || !location.pathname.startsWith('/personal-page/')) return;
  if (document.getElementById('mapmyvisitors')) return;

  const visibleContainer = document.getElementById('visitor-map');
  const container = visibleContainer || document.createElement('div');
  if (!visibleContainer) {
    container.hidden = true;
    container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(container);
  }
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.id = 'mapmyvisitors';
  script.async = true;
  script.src = 'https://mapmyvisitors.com/map.js?d=mMgJdVpNeiH1-O4q5pBuMfeYWhSmlsxZyCTLSqudi98&cl=ffffff&w=a';
  script.addEventListener('load', () => {
    const note = document.getElementById('visitor-map-status');
    if (note) note.textContent = 'The map is provided by MapMyVisitors. If it does not appear, check whether your browser is blocking the widget.';
  });
  script.addEventListener('error', () => {
    const note = document.getElementById('visitor-map-status');
    if (note) note.textContent = 'The visitor map could not be loaded. You can sign in to MapMyVisitors to check your statistics.';
  });
  container.appendChild(script);
})();
