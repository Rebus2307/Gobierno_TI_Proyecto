# Engrana Software, S.A.S. — Portal Corporativo y Gobierno de TI (`SIP-001`)

Sitio web interactivo y responsivo diseñado para **Engrana Software, S.A.S.** (*Desarrollo de Sistemas de Información Personalizados y Modulares*), adaptado al contenido oficial de los 11 documentos del proyecto de **Gobierno Corporativo y Gobierno de TI** (IPN — ESCOM, Grupo 7CV4).

## Funcionalidades principales

- **Solución Modular (`SIP-001`)**: Explorador interactivo del **Núcleo Base Reutilizable** y los **6 módulos adaptables** (Inventarios, Ventas, Compras, Clientes CRM, Recursos Humanos y Reportes), además de comparativa frente a ERPs comerciales y desarrollos independientes.
- **Cotizador / Simulador Comercial**: Selección de **Paquete Inicial ($85,000 MXN)** o **Paquete Empresarial ($150,000 MXN)**, módulos adicionales, integraciones API REST, pólizas de mantenimiento (**Básica $3,500/mes** y **Plus $6,500/mes**), desglose de pagos **40% / 30% / 30%** y comparativa de ahorro frente a licencias por usuario.
- **Arquitectura en 3 Capas y Metodología**: Inspector interactivo por componente (Presentación HTTPS, Contenedores, MySQL/PostgreSQL, API REST, Respaldos 3-2-1, Infraestructura VPS/GitHub), procedimiento de contratación en 6 pasos y cronograma piloto de 9 fases.
- **Dashboard de Gobierno de TI**:
  - **Balanced Scorecard 2027** (4 dimensiones, cascada de metas COBIT, 20 estrategias) y **9 KPIs**.
  - **SLA, OLA y Matriz RACI** con simulador de Póliza Plus y resaltado de roles.
  - **Inventario de 20 Activos y Matriz de Riesgos** con búsqueda, filtros por proceso/nivel y filtro de las **10 Infraestructuras Críticas (Grados IV–V)**.
  - **Continuidad (BIA bajo ISO 22301:2012 y BCP bajo ISO 22301:2019)**: Roles titular/suplente, niveles de incidente, secuencia de activación, 8 escenarios de recuperación (`E1`–`E8`), programa de ejercicios 2027 y proyección financiera a 2 años.
- **Centro de Descargas PDF**: Acceso directo y descarga de los **11 documentos oficiales en formato PDF** desde `assets/docs/`.
- **Diseño Responsivo y Tema Claro/Oscuro**: Adaptado para computadoras, tabletas y teléfonos móviles.

## Estructura del proyecto

```text
├── index.html          # Estructura principal del portal
├── styles/main.css     # Sistema de diseño responsivo (Dark/Light)
├── js/data.js          # Datos estructurados de los 11 documentos
├── js/app.js           # Lógica interactiva, filtros y cotizador
├── assets/docs/        # 11 documentos listos para descarga en PDF
├── Documentos/         # Documentos fuente originales (.pdf, .doc, .xlsx)
└── .nojekyll           # Desactiva Jekyll para servir directo en GitHub Pages
```

## Publicación en GitHub Pages

1. Sube los cambios a la rama `main` del repositorio `Rebus2307/Gobierno_TI_Proyecto`.
2. En GitHub, entra a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **Deploy from a branch**.
4. Elige la rama **`main`** y la carpeta **`/ (root)`**, y haz clic en **Save**.
5. En ~1–2 minutos el sitio quedará publicado en `https://rebus2307.github.io/Gobierno_TI_Proyecto/`.
