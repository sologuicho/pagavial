# PagaVial – Portal Municipal de Tránsito C2A

> Prototipo académico desarrollado para el **Taller de Ingeniería de Software**  
> **TecNM Campus Reynosa** – Semestre Enero–Junio 2026

## Descripción

Portal web estático para la consulta y pago en línea de multas de tránsito del H. Ayuntamiento de Reynosa, Tamaulipas. El sistema permite buscar infracciones por número de placa o folio, ver el detalle de cada multa, realizar pagos con tarjeta y descargar comprobantes.

> **⚠ Aviso:** Este es un prototipo académico con datos ficticios. No es un sitio oficial del gobierno municipal.

## Integrantes

| Nombre | Matrícula |
|--------|-----------|
| Luis García Flores | 20XXX001 |
| [Nombre Compañera] | 20XXX002 |

## Tecnologías

- HTML5 semántico y accesible
- CSS3 puro (custom properties, flexbox, grid, responsive)
- JavaScript ES5/vanilla (sin frameworks ni build tools)
- Google Fonts – Inter

## Pantallas del prototipo

| # | Pantalla | Archivo |
|---|----------|---------|
| 1 | Inicio con buscador | `index.html` |
| 2 | Consulta de multa | `consulta.html` |
| 3 | Resultados por placa | `resultados.html?placa=ABC-123-A` |
| 4 | Detalle de multa | `detalle.html?folio=TR-2026-004512` |
| 5 | Realizar pago | `pago.html` |
| 6 | Comprobante de pago | `comprobante.html` |
| 7 | Pago rechazado | `rechazado.html` |
| 8 | Catálogo de infracciones | `infracciones.html` |
| 9 | Iniciar sesión / Registro | `login.html` |
| 10 | Mi cuenta | `cuenta.html` |
| 11 | Centro de ayuda | `ayuda.html` |
| 12 | Panel administrativo | `admin.html` |

## Datos de prueba

**Placas disponibles:**
- `ABC-123-A` – Toyota Corolla 2020 (2 multas pendientes)
- `XYZ-456-B` – Nissan Versa 2022 (1 pagada, 1 vencida)
- `DEF-789-C` – Chevrolet Aveo 2019 (1 multa pendiente)

**Credenciales de prueba:**
- Portal: `demo@pagavial.mx` / `Demo1234`
- Admin: `admin@pagavial.mx` / `Admin2026`

## Estructura de archivos

```
pagavial/
├── index.html          # Inicio
├── consulta.html       # Consulta de multa
├── resultados.html     # Resultados de búsqueda
├── detalle.html        # Detalle de infracción
├── pago.html           # Realizar pago
├── comprobante.html    # Comprobante exitoso
├── rechazado.html      # Pago rechazado
├── infracciones.html   # Catálogo de infracciones
├── login.html          # Login / Registro
├── cuenta.html         # Mi cuenta
├── ayuda.html          # FAQ y contacto
├── admin.html          # Panel administrativo
└── assets/
    ├── css/
    │   └── styles.css  # Estilos globales
    └── js/
        ├── layout.js   # Header y footer dinámicos
        ├── data.js     # Datos de prueba
        └── app.js      # Funciones compartidas
```

## Demo en vivo

**https://sologuicho.github.io/pagavial/**

---

*Proyecto educativo – TecNM Campus Reynosa, 2026. No es un sitio oficial.*
