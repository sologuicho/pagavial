/* ============================================================
   data.js – Datos de prueba para PagaVial
   TecNM Reynosa 2026 – Taller de Ingeniería de Software
   ============================================================ */

/* Vehículos registrados con sus multas */
window.VEHICULOS_DATA = {
  "ABC-123-A": {
    placa:  "ABC-123-A",
    marca:  "Toyota",
    modelo: "Corolla",
    anio:   2020,
    color:  "Rojo",
    estado: "Tamaulipas"
  },
  "XYZ-456-B": {
    placa:  "XYZ-456-B",
    marca:  "Nissan",
    modelo: "Versa",
    anio:   2022,
    color:  "Blanco",
    estado: "Tamaulipas"
  },
  "DEF-789-C": {
    placa:  "DEF-789-C",
    marca:  "Chevrolet",
    modelo: "Aveo",
    anio:   2019,
    color:  "Gris",
    estado: "Tamaulipas"
  }
};

/* Multas – indexadas por folio y agrupadas por placa */
window.MULTAS_DATA = {
  "TR-2026-004512": {
    folio:            "TR-2026-004512",
    placa:            "ABC-123-A",
    fecha:            "2026-03-15",
    hora:             "10:30",
    lugar:            "Blvd. Hidalgo km 3.5, Reynosa, Tamps.",
    motivo:           "Exceso de velocidad (80 km/h en zona 40 km/h)",
    agente:           "Eduardo Ramírez Leal – Badge #TR-041",
    monto:            1500,
    descuento:        0.5,
    estado:           "pendiente",
    aplicaDescuento:  true,
    coordenadas:      "26.0834° N, 98.2850° W"
  },
  "TR-2026-004513": {
    folio:            "TR-2026-004513",
    placa:            "ABC-123-A",
    fecha:            "2026-02-20",
    hora:             "14:15",
    lugar:            "Calle Morelos #450, Col. Centro, Reynosa",
    motivo:           "Uso de teléfono celular al conducir",
    agente:           "María González Torres – Badge #TR-027",
    monto:            1000,
    descuento:        0.5,
    estado:           "pendiente",
    aplicaDescuento:  true,
    coordenadas:      "26.0920° N, 98.2820° W"
  },
  "TR-2026-003891": {
    folio:            "TR-2026-003891",
    placa:            "XYZ-456-B",
    fecha:            "2026-01-10",
    hora:             "09:00",
    lugar:            "Av. Tecnológico #200, Reynosa",
    motivo:           "Estacionamiento en lugar prohibido",
    agente:           "Carlos Pérez Martínez – Badge #TR-055",
    monto:            500,
    descuento:        0.5,
    estado:           "pagada",
    aplicaDescuento:  false,
    coordenadas:      "26.0760° N, 98.2960° W"
  },
  "TR-2026-003892": {
    folio:            "TR-2026-003892",
    placa:            "XYZ-456-B",
    fecha:            "2026-03-01",
    hora:             "16:45",
    lugar:            "Libramiento Monterrey-Matamoros km 12, Reynosa",
    motivo:           "No respetar semáforo en luz roja",
    agente:           "Eduardo Ramírez Leal – Badge #TR-041",
    monto:            2000,
    descuento:        0,
    estado:           "vencida",
    aplicaDescuento:  false,
    coordenadas:      "26.0540° N, 98.3050° W"
  },
  "TR-2026-005001": {
    folio:            "TR-2026-005001",
    placa:            "DEF-789-C",
    fecha:            "2026-03-20",
    hora:             "08:20",
    lugar:            "Blvd. Morelos #800, Reynosa",
    motivo:           "Conducir sin cinturón de seguridad",
    agente:           "María González Torres – Badge #TR-027",
    monto:            800,
    descuento:        0.5,
    estado:           "pendiente",
    aplicaDescuento:  true,
    coordenadas:      "26.0870° N, 98.2780° W"
  }
};

/* Multas agrupadas por placa para búsqueda */
window.MULTAS_POR_PLACA = {
  "ABC-123-A": ["TR-2026-004512", "TR-2026-004513"],
  "XYZ-456-B": ["TR-2026-003891", "TR-2026-003892"],
  "DEF-789-C": ["TR-2026-005001"]
};

/* Catálogo de infracciones */
window.INFRACCIONES_CATALOGO = [
  {
    clave:         "TR-001",
    descripcion:   "Exceso de velocidad en zona urbana",
    uma:           10,
    monto:         1131.40,
    sancion:       "Retención temporal del vehículo",
    descuento:     true
  },
  {
    clave:         "TR-002",
    descripcion:   "Exceso de velocidad en zona escolar o peatonal",
    uma:           20,
    monto:         2262.80,
    sancion:       "Retención del vehículo + curso de educación vial",
    descuento:     false
  },
  {
    clave:         "TR-003",
    descripcion:   "No respetar semáforo en luz roja",
    uma:           15,
    monto:         1697.10,
    sancion:       "Retención temporal del vehículo",
    descuento:     false
  },
  {
    clave:         "TR-004",
    descripcion:   "Estacionamiento en lugar prohibido o zona restringida",
    uma:           5,
    monto:         565.70,
    sancion:       "Inmovilización del vehículo (grúa)",
    descuento:     true
  },
  {
    clave:         "TR-005",
    descripcion:   "Uso de teléfono celular al conducir",
    uma:           10,
    monto:         1131.40,
    sancion:       "Retención temporal del vehículo",
    descuento:     true
  },
  {
    clave:         "TR-006",
    descripcion:   "Conducir sin cinturón de seguridad",
    uma:           7,
    monto:         791.98,
    sancion:       "Amonestación y pago de multa",
    descuento:     true
  },
  {
    clave:         "TR-007",
    descripcion:   "Conducir en sentido contrario",
    uma:           25,
    monto:         2828.50,
    sancion:       "Retención del vehículo + multa agravada",
    descuento:     false
  },
  {
    clave:         "TR-008",
    descripcion:   "Circular sin placas o con placas irregulares",
    uma:           12,
    monto:         1357.68,
    sancion:       "Retención del vehículo hasta regularizar documentos",
    descuento:     false
  }
];

/* Usuario demo */
window.USUARIO_DEMO = {
  nombre:    "Luis García Flores",
  email:     "demo@pagavial.mx",
  password:  "Demo1234",
  vehiculos: ["ABC-123-A", "DEF-789-C"]
};

/* Historial de pagos previos del usuario demo */
window.HISTORIAL_PAGOS = [
  {
    folio:     "TR-2026-003200",
    operacion: "OP-2026-000981",
    fecha:     "2026-01-18",
    placa:     "ABC-123-A",
    monto:     450,
    metodo:    "Tarjeta ****5589",
    motivo:    "Exceso de velocidad – Av. Tecnológico"
  },
  {
    folio:     "TR-2025-009874",
    operacion: "OP-2025-009010",
    fecha:     "2025-11-05",
    placa:     "DEF-789-C",
    monto:     250,
    metodo:    "Tarjeta ****2201",
    motivo:    "Estacionamiento en zona restringida"
  }
];

/* KPIs para el panel de administración */
window.ADMIN_KPI = {
  totalRegistradas: 7,
  totalPagadas:     2,
  totalPendientes:  4,
  recaudacion:      5250.00
};

/* Datos de la gráfica mensual (admin) */
window.ADMIN_GRAFICA = [
  { mes: "Oct",  monto: 3200 },
  { mes: "Nov",  monto: 4800 },
  { mes: "Dic",  monto: 2900 },
  { mes: "Ene",  monto: 5600 },
  { mes: "Feb",  monto: 4100 },
  { mes: "Mar",  monto: 5250 }
];
