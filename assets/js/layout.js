/* ============================================================
   layout.js – Inyecta header y footer en todas las páginas
   TecNM Reynosa 2026 – Taller de Ingeniería de Software
   ============================================================ */

(function () {

  /* ── SVG del logo PagaVial ── */
  var LOGO_SVG = '<svg class="logo-svg" viewBox="0 0 180 40" xmlns="http://www.w3.org/2000/svg" aria-label="PagaVial">'
    + '<rect x="2" y="4" width="22" height="34" rx="4" fill="none" stroke="#fff" stroke-width="2"/>'
    + '<circle cx="13" cy="11" r="3.5" fill="#B92D43"/>'
    + '<circle cx="13" cy="21" r="3.5" fill="#FFB82E"/>'
    + '<circle cx="13" cy="31" r="3.5" fill="#4CAF50"/>'
    + '<rect x="30" y="22" width="20" height="13" rx="2" fill="none" stroke="#fff" stroke-width="1.8"/>'
    + '<line x1="30" y1="27" x2="50" y2="27" stroke="#fff" stroke-width="1.5"/>'
    + '<circle cx="34" cy="31" r="1.5" fill="#fff" fill-opacity="0.7"/>'
    + '<polyline points="56,28 60,34 68,22" fill="none" stroke="#4CAF50" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<text x="74" y="28" font-family="Inter,Arial,sans-serif" font-size="17" font-weight="700" fill="#FFFFFF">Paga</text>'
    + '<text x="114" y="28" font-family="Inter,Arial,sans-serif" font-size="17" font-weight="700" fill="#007F7D">Vial</text>'
    + '</svg>';

  /* ── Íconos SVG para el nav ── */
  var ICON_HOME = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>';
  var ICON_SEARCH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var ICON_CARD = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>';
  var ICON_DOC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>';
  var ICON_USER = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  var ICON_HELP = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';

  /* ── Determina la página activa ── */
  function getActivePage() {
    var path = window.location.pathname;
    var file = path.split('/').pop() || 'index.html';
    if (file === '' || file === 'index.html') return 'inicio';
    if (file === 'consulta.html') return 'consulta';
    if (file === 'pago.html' || file === 'comprobante.html' || file === 'rechazado.html') return 'pagos';
    if (file === 'infracciones.html') return 'infracciones';
    if (file === 'login.html' || file === 'cuenta.html') return 'cuenta';
    if (file === 'ayuda.html') return 'ayuda';
    return '';
  }

  /* ── Construye un enlace de nav ── */
  function navLink(icon, label, href, page, active) {
    var cls = 'nav-link' + (active === page ? ' active' : '');
    var aria = active === page ? ' aria-current="page"' : '';
    return '<a class="' + cls + '" href="' + href + '"' + aria + '>' + icon + label + '</a>';
  }

  /* ── Genera el header ── */
  function buildHeader() {
    var active = getActivePage();
    var html = '<header class="site-header" role="banner">'
      + '<div class="header-inner">'
      + '<a class="site-logo" href="index.html" aria-label="PagaVial – Inicio">' + LOGO_SVG + '</a>'
      + '<button class="nav-toggle" id="navToggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="mainNav">'
      + '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
      + '</button>'
      + '<nav class="site-nav" id="mainNav" role="navigation" aria-label="Menú principal">'
      + navLink(ICON_HOME, 'Inicio', 'index.html', 'inicio', active)
      + navLink(ICON_SEARCH, 'Consulta', 'consulta.html', 'consulta', active)
      + navLink(ICON_CARD, 'Pagos', 'pago.html', 'pagos', active)
      + navLink(ICON_DOC, 'Infracciones', 'infracciones.html', 'infracciones', active)
      + navLink(ICON_USER, 'Mi cuenta', 'login.html', 'cuenta', active)
      + navLink(ICON_HELP, 'Ayuda', 'ayuda.html', 'ayuda', active)
      + '</nav>'
      + '</div>'
      + '</header>';
    return html;
  }

  /* ── Genera el footer ── */
  function buildFooter() {
    var year = new Date().getFullYear();
    return '<footer class="site-footer" role="contentinfo">'
      + '<div class="footer-inner">'
      + '<div class="site-logo" style="justify-content:center;">' + LOGO_SVG + '</div>'
      + '<p class="footer-brand">H. Ayuntamiento de Reynosa &middot; Dirección de Tránsito Municipal</p>'
      + '<p class="footer-disclaimer">'
      + 'Este sitio es un <strong>prototipo académico</strong> desarrollado en el Taller de Ingeniería de Software – '
      + 'TecNM Campus Reynosa, ' + year + '. No es un sitio oficial del gobierno. '
      + 'Los datos mostrados son ficticios con fines educativos.'
      + '</p>'
      + '<a class="footer-admin-link" href="admin.html">Acceso administrativo</a>'
      + '</div>'
      + '</footer>';
  }

  /* ── Inyecta header y footer al cargar el DOM ── */
  document.addEventListener('DOMContentLoaded', function () {
    var headerEl = document.getElementById('app-header');
    var footerEl = document.getElementById('app-footer');

    if (headerEl) headerEl.innerHTML = buildHeader();
    if (footerEl) footerEl.innerHTML = buildFooter();

    /* Lógica de hamburguesa */
    var toggle = document.getElementById('navToggle');
    var nav    = document.getElementById('mainNav');

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      });

      /* Cierra el menú al hacer clic fuera */
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !toggle.contains(e.target)) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  /* ── Función para inyectar breadcrumbs ── */
  window.injectBreadcrumbs = function (items) {
    document.addEventListener('DOMContentLoaded', function () {
      var headerEl = document.getElementById('app-header');
      if (!headerEl) return;

      var nav = document.createElement('nav');
      nav.className = 'breadcrumb-nav';
      nav.setAttribute('aria-label', 'Ruta de navegación');

      var ol = document.createElement('ol');
      ol.className = 'breadcrumb';

      items.forEach(function (item, i) {
        var li = document.createElement('li');
        if (i < items.length - 1) {
          li.innerHTML = '<a href="' + item.url + '">' + item.label + '</a>';
        } else {
          li.innerHTML = '<span aria-current="page">' + item.label + '</span>';
        }
        ol.appendChild(li);
      });

      nav.appendChild(ol);
      headerEl.insertAdjacentElement('afterend', nav);
    });
  };

})();
