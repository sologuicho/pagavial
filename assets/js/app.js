/* ============================================================
   app.js – Funciones compartidas y lógica por página
   TecNM Reynosa 2026 – Taller de Ingeniería de Software
   ============================================================ */

/* ── Modo Demo ──────────────────────────────────────────────
   Los recuadros amarillos (.demo-box) están ocultos por defecto.
   Se activan con ?demo=1 en la URL o presionando la tecla D.
   El estado se persiste en sessionStorage para toda la sesión.
   ────────────────────────────────────────────────────────── */
(function () {
  /* Activar si la URL trae ?demo=1 */
  var params = new URLSearchParams(window.location.search);
  if (params.get('demo') === '1') {
    sessionStorage.setItem('demoMode', '1');
  }

  /* Aplicar clase al <body> de forma inmediata (sin esperar DOMContentLoaded)
     ya que los scripts están al final del <body> y éste ya existe. */
  function applyDemoClass() {
    var active = sessionStorage.getItem('demoMode') === '1';
    document.body.classList.toggle('demo-active', active);
  }

  applyDemoClass();

  /* Tecla D para alternar el modo demo */
  document.addEventListener('keydown', function (e) {
    var tag = document.activeElement ? document.activeElement.tagName : '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].indexOf(tag) !== -1) return;
    if (e.key !== 'd' && e.key !== 'D') return;

    var nowActive = sessionStorage.getItem('demoMode') === '1';
    var next      = !nowActive;
    sessionStorage.setItem('demoMode', next ? '1' : '0');
    document.body.classList.toggle('demo-active', next);

    /* Actualizar el badge flotante */
    var badge = document.getElementById('demo-mode-badge');
    if (badge) badge.style.display = next ? 'block' : 'none';
  });

  /* Badge flotante discreto que indica cuándo el modo está activo */
  document.addEventListener('DOMContentLoaded', function () {
    var badge = document.createElement('div');
    badge.id  = 'demo-mode-badge';
    badge.setAttribute('role', 'status');
    badge.setAttribute('aria-live', 'polite');
    badge.textContent = '🎬 DEMO activo · D para ocultar';
    badge.style.display = sessionStorage.getItem('demoMode') === '1' ? 'block' : 'none';
    document.body.appendChild(badge);
  });
})();

/* ── Formato de moneda ── */
window.formatCurrency = function (amount) {
  return '$' + Number(amount).toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' MXN';
};

/* ── Formato de fecha ── */
window.formatDate = function (dateStr) {
  if (!dateStr) return '';
  var meses = ['enero','febrero','marzo','abril','mayo','junio',
                'julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var parts = dateStr.split('-');
  var d = parseInt(parts[2], 10);
  var m = parseInt(parts[1], 10) - 1;
  var y = parts[0];
  return d + ' de ' + meses[m] + ' de ' + y;
};

/* ── Fecha y hora actual formateada ── */
window.formatNow = function () {
  var now = new Date();
  var d   = now.getDate();
  var m   = now.getMonth();
  var y   = now.getFullYear();
  var hh  = String(now.getHours()).padStart(2, '0');
  var mm  = String(now.getMinutes()).padStart(2, '0');
  var meses = ['enero','febrero','marzo','abril','mayo','junio',
                'julio','agosto','septiembre','octubre','noviembre','diciembre'];
  return d + ' de ' + meses[m] + ' de ' + y + ' a las ' + hh + ':' + mm;
};

/* ── HTML del badge según estado ── */
window.getBadgeHTML = function (estado) {
  var map = {
    'pendiente': '<span class="badge badge-pendiente">⏳ Pendiente</span>',
    'pagada':    '<span class="badge badge-pagada">✓ Pagada</span>',
    'vencida':   '<span class="badge badge-vencida">⚠ Vencida</span>'
  };
  return map[estado] || '<span class="badge">' + estado + '</span>';
};

/* ── Calcula el monto con descuento ── */
window.calcularMonto = function (multa) {
  if (multa.aplicaDescuento && multa.estado === 'pendiente') {
    return multa.monto * (1 - multa.descuento);
  }
  return multa.monto;
};

/* ── Sesión – guardar multas seleccionadas ── */
window.guardarMultasSeleccionadas = function (folios) {
  sessionStorage.setItem('multasSeleccionadas', JSON.stringify(folios));
};

/* ── Sesión – obtener multas seleccionadas ── */
window.obtenerMultasSeleccionadas = function () {
  try {
    return JSON.parse(sessionStorage.getItem('multasSeleccionadas')) || [];
  } catch (e) {
    return [];
  }
};

/* ── Sesión – usuario logueado ── */
window.getUsuarioSesion = function () {
  try {
    return JSON.parse(sessionStorage.getItem('usuarioSesion'));
  } catch (e) {
    return null;
  }
};

window.setUsuarioSesion = function (usuario) {
  sessionStorage.setItem('usuarioSesion', JSON.stringify(usuario));
};

window.cerrarSesion = function () {
  sessionStorage.removeItem('usuarioSesion');
  sessionStorage.removeItem('adminSesion');
  window.location.href = 'index.html';
};

/* ── Genera folio de operación ── */
window.generarFolioOp = function () {
  var num = Math.floor(100000 + Math.random() * 900000);
  return 'OP-2026-' + num;
};

/* ── Lógica de pestañas genérica ── */
window.initTabs = function (containerSelector) {
  var containers = document.querySelectorAll(containerSelector || '[data-tabs]');
  containers.forEach(function (container) {
    var buttons = container.querySelectorAll('.tab-btn');
    var panels  = container.querySelectorAll('.tab-panel');

    buttons.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        panels.forEach(function (p)  { p.classList.remove('active'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        if (panels[i]) panels[i].classList.add('active');
      });
    });
  });
};

/* ── Íconos SVG inline comunes ── */
window.ICONS = {
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  card: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  doc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>',
  car: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-1"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
  user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  help: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  checkCircle: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>',
  xCircle: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  download: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  camera: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  edit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
  emptyBox: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'
};

/* ── QR simulado en SVG ── */
window.generateQRSVG = function (text) {
  /* Genera un patrón visual que simula un código QR */
  var size = 120;
  var cells = 11;
  var cell  = size / cells;
  var svg   = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Código QR de verificación">';

  /* Fondo blanco */
  svg += '<rect width="' + size + '" height="' + size + '" fill="white" rx="4"/>';

  /* Patrón pseudoaleatorio basado en el texto */
  var seed = 0;
  for (var i = 0; i < text.length; i++) seed += text.charCodeAt(i);

  function rand(x, y) {
    var v = (seed * 9301 + x * 49297 + y * 233) % 1000;
    return v > 450;
  }

  /* Detectores de posición (esquinas) */
  function drawFinder(ox, oy) {
    svg += '<rect x="' + (ox * cell) + '" y="' + (oy * cell) + '" width="' + (7 * cell) + '" height="' + (7 * cell) + '" fill="black"/>';
    svg += '<rect x="' + ((ox + 1) * cell) + '" y="' + ((oy + 1) * cell) + '" width="' + (5 * cell) + '" height="' + (5 * cell) + '" fill="white"/>';
    svg += '<rect x="' + ((ox + 2) * cell) + '" y="' + ((oy + 2) * cell) + '" width="' + (3 * cell) + '" height="' + (3 * cell) + '" fill="black"/>';
  }

  drawFinder(0, 0);
  drawFinder(cells - 7, 0);
  drawFinder(0, cells - 7);

  /* Módulos de datos */
  for (var row = 0; row < cells; row++) {
    for (var col = 0; col < cells; col++) {
      /* Saltar áreas de los detectores */
      var inFinder = (row < 8 && col < 8) || (row < 8 && col >= cells - 8) || (row >= cells - 8 && col < 8);
      if (!inFinder && rand(col, row)) {
        svg += '<rect x="' + (col * cell) + '" y="' + (row * cell) + '" width="' + cell + '" height="' + cell + '" fill="black"/>';
      }
    }
  }

  svg += '</svg>';
  return svg;
};

/* ── Inicializar pestañas al cargar DOM (si existen) ── */
document.addEventListener('DOMContentLoaded', function () {
  initTabs('[data-tabs]');
});
