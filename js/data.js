/**
 * Datos estructurados y verificados de Engrana Software, S.A.S. (Servicio SIP-001)
 * Extraídos íntegramente de los 10 documentos oficiales del proyecto.
 */
export const COMPANY = {
  name: "Engrana Software, S.A.S.",
  serviceCode: "SIP-001",
  serviceName: "Desarrollo de Sistemas de Información Personalizados y Modulares",
  department: "Desarrollo de software",
  domain: "engrana.mx",
  supportEmail: "soporte@engrana.mx",
  supportPhone: "55 6769 2423",
  hours: "Lunes a viernes, 9:00 a 18:00 h (hora del centro de México)",
  startDate: "25 de agosto de 2026",
  pilotDelivery: "29 de enero de 2027",
  warrantyClose: "01 de abril de 2027",
  targetMarket: {
    main: "Pequeñas y medianas empresas (PyMEs) de comercio, servicios y manufactura ligera en la Zona Metropolitana del Valle de México (~240,000 unidades económicas en México).",
    secondary: "Microempresas en crecimiento que buscan dejar hojas de cálculo y papel.",
    stats: [
      { label: "Unidades económicas en México (INEGI 2024)", value: "5,451,113" },
      { label: "Empleo generado por MiPyMEs", value: "70.7%" },
      { label: "Pequeñas empresas con equipo de cómputo", value: "86.2%" },
      { label: "Medianas empresas con equipo de cómputo", value: "92.8%" }
    ]
  },
  team: [
    {
      name: "Wilfrido Cruz Merlin",
      role: "Líder de proyecto y analista de sistemas",
      secondaryRole: "Apoyo en desarrollo web junior y QA",
      type: "Socio fundador",
      email: "wilfrido.cruz@engrana.mx",
      phone: "55 1703 4968",
      schedule: "L a V, 9:00 a 18:00",
      responsibilities: "Relación con el cliente, levantamiento de requerimientos, planeación, seguimiento, control de cambios y calidad."
    },
    {
      name: "Alan López Hernández",
      role: "Líder técnico y desarrollador full stack",
      secondaryRole: "Diseño UX/UI y QA",
      type: "Socio fundador",
      email: "alan.lopez@engrana.mx",
      phone: "55 4126 0257",
      schedule: "L a V, 9:00 a 18:00",
      responsibilities: "Arquitectura, base de datos relacional, desarrollo del núcleo base y módulos, despliegue en contenedores y respaldos."
    },
    {
      name: "Equipo Extendido por Proyecto",
      role: "Desarrollador Junior (1–2), Diseñador UX/UI (1), Tester QA (1)",
      secondaryRole: "Contador mensual (CFDI) y Asesor jurídico por evento",
      type: "Honorarios / Servicios externos",
      email: "soporte@engrana.mx",
      phone: "55 6769 2423",
      schedule: "Según fase del proyecto",
      responsibilities: "Escalamiento de capacidad en proyectos grandes, prototipos, pruebas funcionales/seguridad y cumplimiento fiscal/legal."
    }
  ],
  academic: {
    institution: "Instituto Politécnico Nacional (IPN)",
    school: "Escuela Superior de Cómputo (ESCOM)",
    program: "Ingeniería en Sistemas Computacionales · Grupo 7CV4",
    course: "IT Governance (Gobierno Corporativo y Gobierno de TI)",
    professor: "Prof. Rocío Palacios Solano",
    authors: ["Wilfrido Cruz Merlin", "Alan López Hernández", "Edgar Sánchez Catarino"]
  }
};

export const MODULES = [
  {
    id: "nucleo",
    name: "Núcleo Base Reutilizable",
    badge: "Incluido en todos los paquetes",
    included: true,
    icon: "shield",
    description: "Base común y segura que reduce al menos 25% el tiempo de desarrollo en cada proyecto.",
    features: ["Gestión de usuarios y perfiles", "Control de acceso por roles (RBAC)", "Cifrado de contraseñas y sesiones", "Bitácora de operaciones y configuración"]
  },
  {
    id: "inventarios",
    name: "Inventarios y Almacén",
    badge: "Módulo adaptable",
    included: false,
    icon: "box",
    description: "Control exacto de existencias, movimientos, entradas, salidas y alertas de stock mínimo.",
    features: ["Catálogo de productos y SKUs", "Kardex y movimientos en tiempo real", "Alertas de reabastecimiento", "Control multi-almacén"]
  },
  {
    id: "ventas",
    name: "Ventas y Facturación",
    badge: "Módulo adaptable",
    included: false,
    icon: "cart",
    description: "Registro ágil de cotizaciones, pedidos, puntos de venta y seguimiento comercial.",
    features: ["Cotizaciones y notas de venta", "Historial por cliente y vendedor", "Descuentos y listas de precios", "Integrable con CFDI vía API"]
  },
  {
    id: "compras",
    name: "Compras y Proveedores",
    badge: "Módulo adaptable",
    included: false,
    icon: "truck",
    description: "Órdenes de compra, recepción de mercancía, cuentas por pagar y evaluación de proveedores.",
    features: ["Directorio de proveedores", "Órdenes de compra y recepción", "Conciliación contra inventario", "Control de costos de adquisición"]
  },
  {
    id: "crm",
    name: "Clientes (CRM)",
    badge: "Módulo adaptable",
    included: false,
    icon: "users",
    description: "Seguimiento integral de prospectos, clientes activos, historial de atención y postventa.",
    features: ["Expediente único del cliente", "Embudo y seguimiento comercial", "Recordatorios y tareas", "Segmentación para campañas"]
  },
  {
    id: "rh",
    name: "Recursos Humanos",
    badge: "Módulo adaptable",
    included: false,
    icon: "id",
    description: "Administración de expedientes del personal, asistencias, incidencias y roles operativos.",
    features: ["Expediente digital de empleados", "Control de asistencias e incidencias", "Organigrama y áreas", "Permisos y vacaciones"]
  },
  {
    id: "reportes",
    name: "Reportes e Indicadores",
    badge: "Módulo adaptable",
    included: false,
    icon: "chart",
    description: "Tableros gerenciales en tiempo real para dueños y directivos, sin consolidar hojas de cálculo.",
    features: ["Indicadores operativos en tiempo real", "Exportación a PDF y Excel", "Cortes por periodo y sucursal", "Trazabilidad para decisiones"]
  }
];

export const PACKAGES = [
  {
    id: "inicial",
    name: "Paquete Inicial",
    price: 85000,
    modulesIncluded: 3,
    apiIncluded: 0,
    tag: "Ideal para PyMEs que inician su digitalización",
    includes: [
      "Núcleo base reutilizable (usuarios, roles, seguridad)",
      "3 módulos a elegir del catálogo adaptable",
      "Implementación en servidor local o nube del cliente",
      "Carga inicial de datos y capacitación a usuarios",
      "Manual de usuario y documentación técnica",
      "60 días naturales de garantía sin costo"
    ]
  },
  {
    id: "empresarial",
    name: "Paquete Empresarial",
    price: 150000,
    modulesIncluded: 6,
    apiIncluded: 1,
    tag: "Solución integral con automatización total",
    featured: true,
    includes: [
      "Núcleo base reutilizable (usuarios, roles, seguridad)",
      "Los 6 módulos completos del catálogo adaptable",
      "1 integración por API REST (CFDI, pagos o contabilidad)",
      "Implementación en contenedores + carga inicial de datos",
      "Capacitación integral y manuales completos",
      "60 días naturales de garantía sin costo"
    ]
  }
];

export const POLICIES = [
  {
    id: "ninguna",
    name: "Solo Garantía Inicial (60 días)",
    monthlyPrice: 0,
    hours: "Corrección de errores sin costo por 60 días",
    backup: "Respaldo semanal automático (RPO ≤ 7 días)",
    sla: "Estándar (Crítica ≤ 1 h resp. / ≤ 1.5 h restab.)",
    extra: "Posterior a 60 días: horas fuera de póliza a $450 MXN/h"
  },
  {
    id: "basica",
    name: "Póliza de Mantenimiento Básica",
    monthlyPrice: 3500,
    hours: "Hasta 6 horas de soporte al mes",
    backup: "Respaldos semanales verificados + prueba de restauración trimestral (RPO ≤ 7 días)",
    sla: "Estándar (Crítica ≤ 1 h resp. / ≤ 1.5 h restab.)",
    extra: "Incluye actualizaciones de seguridad y mantenimiento preventivo/correctivo"
  },
  {
    id: "plus",
    name: "Póliza de Mantenimiento Plus",
    monthlyPrice: 6500,
    hours: "Hasta 15 horas de soporte al mes + mejoras menores",
    backup: "Respaldo diario automático con copia externa (RPO ≤ 24 h) + prueba trimestral",
    sla: "Prioritario: tiempos de respuesta reducidos a la mitad",
    extra: "Incluye monitoreo continuo de disponibilidad y reporte mensual automatizado"
  }
];

export const COMPETITORS = [
  {
    name: "Engrana Software (SIP-001)",
    cost: "Inicial $85,000 · Empresarial $150,000 MXN (pago único)",
    usersLicense: "Sin licencias por usuario",
    fit: "100% a la medida de los procesos del cliente; crece por módulos",
    support: "Garantía 60 días + documentación + soporte local en español",
    highlight: true
  },
  {
    name: "ERP Comercial (Odoo, SAP B1, Aspel, CONTPAQi)",
    cost: "US$31–39/usuario/mes + implementación (≈ US$3,700–4,700/año para 10 usuarios)",
    usersLicense: "Licenciamiento recurrente por cada usuario",
    fit: "Funciones estandarizadas; la empresa adapta su operación al sistema",
    support: "Soporte por niveles / partners externos",
    highlight: false
  },
  {
    name: "Agencias y Fábricas de Software",
    cost: "$80,000 a $400,000 MXN (8 a 24 semanas)",
    usersLicense: "Variable según proyecto",
    fit: "A la medida, pero con costos elevados para micro y pequeñas empresas",
    support: "Contratos de mantenimiento costosos",
    highlight: false
  },
  {
    name: "Desarrolladores Independientes (Freelance)",
    cost: "Variable, generalmente menor",
    usersLicense: "Sin licencias",
    fit: "Desarrollo puntual sin arquitectura modular reutilizable",
    support: "Sin garantía formal, sin documentación ni continuidad garantizada",
    highlight: false
  }
];

export const FINANCIALS = {
  initialInvestment: 121906,
  monthlyFixed: 56906,
  annualFixed: 682872,
  variablePerProject: 36000,
  avgProjectPrice: 110000,
  contributionMargin: 74000,
  contributionPct: "67%",
  breakEvenNoPolicies: 9.2,
  breakEvenWithPolicies: 7.0,
  projections: [
    { label: "Proyectos contratados", y1: "8", y2: "12" },
    { label: "Ingreso por proyectos (prom. $110,000)", y1: "$880,000", y2: "$1,320,000" },
    { label: "Pólizas activas promedio ($4,500/mes)", y1: "3", y2: "7" },
    { label: "Ingreso por pólizas de mantenimiento", y1: "$162,000", y2: "$378,000" },
    { label: "Ingreso total anual", y1: "$1,042,000", y2: "$1,698,000", bold: true },
    { label: "(-) Costos fijos (operación + mantenimiento)", y1: "$682,872", y2: "$682,872" },
    { label: "(-) Costos variables de proyectos", y1: "$288,000", y2: "$432,000" },
    { label: "Utilidad estimada antes de impuestos", y1: "$71,128", y2: "$583,128", bold: true, accent: true }
  ]
};

export const HIRING_STEPS = [
  { step: 1, title: "Primer contacto", desc: "El cliente agenda una reunión de diagnóstico sin costo vía web, redes sociales o recomendación." },
  { step: 2, title: "Diagnóstico preliminar", desc: "Se identifican los procesos internos a automatizar y los módulos necesarios." },
  { step: 3, title: "Propuesta técnica y económica", desc: "En máximo 5 días hábiles se entrega cotización con módulos, cronograma y precio (vigencia de 30 días)." },
  { step: 4, title: "Formalización", desc: "Firma del contrato de prestación de servicios, anexo de alcance y acuerdo de confidencialidad." },
  { step: 5, title: "Esquema de pagos por etapas", desc: "40% anticipo a la firma · 30% al validar módulos intermedios · 30% contra entrega final (con CFDI)." },
  { step: 6, title: "Entrega, garantía y póliza", desc: "Acta de entrega-recepción, carga inicial, capacitación, 60 días de garantía y oferta de póliza." }
];

export const ROADMAP_PHASES = [
  { no: 1, phase: "Planeación y arranque del servicio", duration: "2 semanas", start: "25/08/2026", end: "04/09/2026", detail: "Catálogo de módulos y precios, constitución legal (S.A.S.) y repositorios." },
  { no: 2, phase: "Desarrollo del núcleo base", duration: "4 semanas", start: "07/09/2026", end: "02/10/2026", detail: "Módulos reutilizables de usuarios, roles, seguridad, configuración y plantillas UI." },
  { no: 3, phase: "Promoción y captación de clientes", duration: "4 semanas", start: "14/09/2026", end: "09/10/2026", detail: "Sitio web, redes sociales, demostraciones con núcleo base y visitas a empresas." },
  { no: 4, phase: "Levantamiento de requerimientos (Piloto)", duration: "2 semanas", start: "12/10/2026", end: "23/10/2026", detail: "Entrevistas con cliente piloto, selección de módulos y firma de requerimientos." },
  { no: 5, phase: "Diseño del sistema", duration: "2 semanas", start: "26/10/2026", end: "06/11/2026", detail: "Modelo de base de datos relacional, arquitectura y prototipos de pantallas." },
  { no: 6, phase: "Desarrollo de módulos (3 Sprints)", duration: "6 semanas", start: "09/11/2026", end: "18/12/2026", detail: "Tres sprints de 2 semanas con entrega y validación incremental." },
  { no: 7, phase: "Pruebas y validación", duration: "2 semanas", start: "04/01/2027", end: "15/01/2027", detail: "Pruebas funcionales, de integración, seguridad (OWASP Top 10) y aceptación." },
  { no: 8, phase: "Implementación y capacitación", duration: "2 semanas", start: "18/01/2027", end: "29/01/2027", detail: "Instalación en servidor del cliente o nube, carga inicial de datos y manuales." },
  { no: 9, phase: "Cierre y garantía", duration: "60 días nat.", start: "01/02/2027", end: "01/04/2027", detail: "Acta entrega-recepción, soporte de garantía sin costo y oferta de póliza." }
];

export const BSC_DIMENSIONS = [
  {
    id: "financiera",
    dimension: "Financiera",
    cascade: { beneficios: "P", recursos: "S", riesgos: "—" },
    goal2027: "Incrementar en 15% los ingresos por contratos de servicio durante el segundo trimestre de 2027 (1 de abril al 30 de junio), respecto al primer trimestre de 2027.",
    strategies: [
      "Aumentar al 30% la conversión de cotizaciones con referencias de clientes satisfechos.",
      "Migrar clientes de la Póliza Básica a la Póliza Plus.",
      "Convertir al menos el 60% de las garantías en pólizas de mantenimiento.",
      "Vender módulos adicionales a clientes con sistema en operación.",
      "Evitar costos por pérdida de información y penalizaciones del SLA."
    ]
  },
  {
    id: "cliente",
    dimension: "Cliente / Usuario",
    cascade: { beneficios: "S", recursos: "—", riesgos: "P" },
    goal2027: "Alcanzar una satisfacción promedio de al menos 4.5 de 5 en la encuesta que se aplica a cada cliente al cierre de su proyecto, del 1 de enero al 31 de diciembre de 2027.",
    strategies: [
      "Proteger la confidencialidad de los datos del cliente.",
      "Enviar al cliente un informe mensual de disponibilidad e incidencias.",
      "Cumplir los tiempos de respuesta y restablecimiento del SLA.",
      "Entregar el 90% de los módulos en la fecha comprometida y validados por el cliente.",
      "Recuperar la información del cliente dentro del RPO acordado."
    ]
  },
  {
    id: "interna",
    dimension: "Interna / Proceso",
    cascade: { beneficios: "—", recursos: "P", riesgos: "S" },
    goal2027: "Automatizar el 50% de los procesos de monitoreo de infraestructura a más tardar el 31 de diciembre de 2027.",
    strategies: [
      "Aplicar controles de seguridad (2FA, mínimo privilegio, OWASP Top 10).",
      "Configurar alertas y respuesta automática ante fallas.",
      "Estandarizar la atención de incidentes con procedimientos documentados.",
      "Implementar integración y despliegue continuos (CI/CD) con pruebas automáticas.",
      "Automatizar los respaldos y su verificación."
    ]
  },
  {
    id: "aprendizaje",
    dimension: "Aprendizaje y Crecimiento",
    cascade: { beneficios: "—", recursos: "S", riesgos: "P" },
    goal2027: "Capacitar en seguridad de la información, dentro de sus primeros 30 días, al 100% del personal que se incorpore del 1 de enero al 31 de diciembre de 2027.",
    strategies: [
      "Programa de inducción en seguridad de la información (onboarding).",
      "Capacitar al equipo en herramientas de monitoreo y automatización.",
      "Certificar al equipo técnico en ITIL 4 Foundation.",
      "Capacitar en CI/CD y pruebas automatizadas.",
      "Capacitar en administración de bases de datos y recuperación de respaldos."
    ]
  }
];

export const KPIS = [
  { name: "Cumplimiento de entregas en tiempo", type: "Eficacia", target: "≥ 90%", formula: "(Módulos entregados en fecha ÷ Total comprometidos) × 100" },
  { name: "Satisfacción del cliente", type: "Calidad", target: "≥ 4.5 / 5", formula: "Suma de calificaciones encuesta de cierre ÷ Encuestas aplicadas" },
  { name: "Defectos por módulo entregado", type: "Calidad", target: "≤ 3 / módulo", formula: "Errores reportados en 30 días post-entrega ÷ Módulos entregados" },
  { name: "Tiempo promedio de solución", type: "Eficiencia", target: "≤ 24 h hábiles", formula: "Suma de horas del reporte a solución ÷ Incidencias atendidas" },
  { name: "Desviación de esfuerzo estimado", type: "Eficiencia", target: "≤ 10%", formula: "((Horas reales − Horas estimadas) ÷ Horas estimadas) × 100" },
  { name: "Tasa de conversión de cotizaciones", type: "Eficacia", target: "≥ 30%", formula: "(Proyectos contratados ÷ Cotizaciones enviadas) × 100" },
  { name: "Retención de clientes con póliza", type: "Estratégico", target: "≥ 60%", formula: "(Clientes con póliza activa ÷ Clientes con sistema entregado) × 100" },
  { name: "Margen de contribución por proyecto", type: "Financiero", target: "≥ 60%", formula: "((Ingreso − Costos variables) ÷ Ingreso) × 100" },
  { name: "Disponibilidad en producción", type: "Calidad", target: "≥ 99%", formula: "(Horas en operación ÷ Horas totales del periodo) × 100" }
];

export const SLA_PRIORITIES = [
  {
    level: "1. Crítica",
    severity: "danger",
    desc: "El sistema o un módulo principal no funciona y no hay alternativa.",
    slaResp: "≤ 1 h hábil",
    slaFix: "≤ 1.5 h hábiles",
    olaResp: "≤ 30 min hábiles",
    olaFix: "≤ 1 h hábil",
    plus: "Tiempos reducidos a la mitad (≤ 30 min resp. / ≤ 45 min restab.)"
  },
  {
    level: "2. Alta",
    severity: "warning",
    desc: "Una función importante falla, pero existe alternativa operativa.",
    slaResp: "≤ 4 h hábiles",
    slaFix: "≤ 2 días hábiles",
    olaResp: "≤ 2 h hábiles",
    olaFix: "≤ 1 día hábil",
    plus: "Tiempos reducidos a la mitad (≤ 2 h resp. / ≤ 1 día hábil)"
  },
  {
    level: "3. Normal",
    severity: "success",
    desc: "Error menor, consulta operativa o solicitud de ajuste.",
    slaResp: "≤ 24 h hábiles",
    slaFix: "≤ 5 días hábiles",
    olaResp: "≤ 12 h hábiles",
    olaFix: "≤ 3 días hábiles",
    plus: "Tiempos reducidos a la mitad (≤ 12 h resp. / ≤ 2.5 días)"
  }
];

export const RACI_MATRIX = [
  { activity: "Diagnóstico y propuesta técnico-económica", lp: "A/R", lt: "C", dev: "—", ux: "—", qa: "—" },
  { activity: "Levantamiento y análisis de requerimientos", lp: "A/R", lt: "C", dev: "I", ux: "C", qa: "C" },
  { activity: "Diseño de arquitectura y base de datos", lp: "C", lt: "A/R", dev: "I", ux: "I", qa: "I" },
  { activity: "Diseño de interfaces y prototipos", lp: "C", lt: "A", dev: "I", ux: "R", qa: "I" },
  { activity: "Desarrollo del núcleo base y módulos", lp: "I", lt: "A/R", dev: "R", ux: "C", qa: "I" },
  { activity: "Pruebas funcionales, integración y seguridad", lp: "A", lt: "C", dev: "C", ux: "I", qa: "R" },
  { activity: "Implementación y carga inicial de datos", lp: "C", lt: "A/R", dev: "R", ux: "—", qa: "C" },
  { activity: "Capacitación, manuales y documentación", lp: "A/R", lt: "R", dev: "—", ux: "C", qa: "C" },
  { activity: "Control de cambios y módulos adicionales", lp: "A/R", lt: "C", dev: "I", ux: "I", qa: "I" },
  { activity: "Atención de incidencias (garantía y pólizas)", lp: "A", lt: "R", dev: "R", ux: "—", qa: "C" },
  { activity: "Respaldos, monitoreo y seguridad", lp: "I", lt: "A/R", dev: "C", ux: "—", qa: "—" }
];

export const BIA_PROCESSES = [
  {
    id: "ENG_DES_01",
    name: "Desarrollo e implementación de sistemas",
    owner: "Wilfrido Cruz Merlin (Líder de proyecto)",
    mtpd: "< 120 horas (5 días)",
    rto: "< 48 horas",
    rpo: "≤ 1 día de trabajo (código) / ≤ 7 días (docs)",
    mbco: "Mantener en desarrollo el módulo con entrega más próxima con al menos 1 desarrollador y acceso al repositorio, sin retrasar entregas más de 5 días hábiles (holgura del 15%).",
    activities: [
      "Levantamiento y firma de requerimientos",
      "Diseño de BD, arquitectura e interfaces",
      "Sprints de 2 semanas (núcleo y módulos)",
      "Pruebas funcionales, integración y OWASP",
      "Implementación con contenedores y carga inicial",
      "Capacitación remota grabada y manuales PDF"
    ]
  },
  {
    id: "ENG_SOP_02",
    name: "Soporte y mantenimiento de sistemas en operación",
    owner: "Wilfrido Cruz Merlin (Mesa de soporte) / Alan López (Atención)",
    mtpd: "< 12 horas",
    rto: "< 5 horas",
    rpo: "≤ 24 h (registro incidencias) / ≤ 7 días o 24 h (BD cliente)",
    mbco: "Atender el 100% de incidencias críticas y altas dentro del SLA (crítica: respuesta ≤ 1 h, restablecimiento ≤ 1.5 h hábiles), posponiendo temporalmente mejoras menores.",
    activities: [
      "Recepción multicanal y desvío a celulares",
      "Clasificación por prioridad (Crítica/Alta/Normal)",
      "Solución con bóveda de credenciales y runbooks",
      "Parches preventivos con aviso ≥ 48 h",
      "Monitoreo de disponibilidad (Póliza Plus)",
      "Restauración desde copia externa probada"
    ]
  },
  {
    id: "ENG_INF_03",
    name: "Gestión de infraestructura tecnológica y respaldos",
    owner: "Alan López Hernández (Líder técnico)",
    mtpd: "< 24 horas",
    rto: "< 12 horas",
    rpo: "0 (credenciales bóveda) / ≤ 24 h Plus / ≤ 7 días Básica",
    mbco: "Garantizar al menos una copia de respaldo verificada y accesible por cliente dentro de su RPO, y acceso al repositorio y bóveda de credenciales para al menos 2 administradores.",
    activities: [
      "Respaldos automáticos (pg_dump / mysqldump) + copia externa",
      "Prueba de restauración trimestral documentada",
      "Cuentas privilegiadas nominativas con 2FA",
      "Repositorio GitHub + copia espejo semanal externa",
      "VPS de pruebas reconstruible vía Docker Compose",
      "Renovación automática dominio engrana.mx y TLS"
    ]
  }
];

export const ASSETS_RISKS = [
  { id: "ENG_BD_10", process: "ENG_SOP_02", name: "Bases de datos de producción de clientes", cid: "5/5/5 (15)", vuln: 4, threat: 4, prob: 2, risk: 480, priority: 1, ic: "V", owner: "Alan López Hernández", mainRisk: "Pérdida, cifrado (ransomware) o fuga de información operativa del cliente.", controls: "Sin exposición a internet, privilegio mínimo, respaldo previo a cambios, respaldo diario (Plus), cifrado y restauración de prueba trimestral." },
  { id: "ENG_CRE_13", process: "ENG_SOP_02", name: "Credenciales de acceso administrativo a sistemas de clientes", cid: "5/5/4 (14)", vuln: 4, threat: 4, prob: 2, risk: 448, priority: 2, ic: "V", owner: "Alan López Hernández", mainRisk: "Acceso no autorizado a servidores y bases de datos de clientes.", controls: "Bóveda cifrada con 2FA, cuentas nominativas, rotación trimestral y al término de contratos, llaves SSH con contraseña." },
  { id: "ENG_CTA_19", process: "ENG_INF_03", name: "Cuentas de administración de servicios en la nube", cid: "5/5/4 (14)", vuln: 4, threat: 4, prob: 2, risk: 448, priority: 2, ic: "V", owner: "Alan López Hernández", mainRisk: "Pérdida del control de infraestructura por phishing o salida de socio.", controls: "Al menos 2 administradores con 2FA física/app, códigos de recuperación en bóveda, correo corporativo de recuperación." },
  { id: "ENG_SIS_09", process: "ENG_SOP_02", name: "Sistemas de clientes en producción", cid: "4/5/5 (14)", vuln: 4, threat: 3, prob: 2, risk: 336, priority: 4, ic: "IV", owner: "Alan López Hernández", mainRisk: "Interrupción del sistema del cliente o explotación web.", controls: "Pruebas OWASP Top 10 antes de liberar, actualización de dependencias en pólizas, despliegues con plan de reversión y RBAC." },
  { id: "ENG_REP_02", process: "ENG_DES_01", name: "Repositorio de código en la nube (GitHub)", cid: "4/5/4 (13)", vuln: 4, threat: 3, prob: 2, risk: 312, priority: 5, ic: "IV", owner: "Alan López Hernández", mainRisk: "Acceso no autorizado al repositorio o indisponibilidad del código.", controls: "2FA obligatorio, mínimos privilegios, revocación de ex colaboradores, protección de ramas y copia espejo semanal (git clone --mirror)." },
  { id: "ENG_EQU_05", process: "ENG_DES_01", name: "Equipos de cómputo portátiles (2)", cid: "4/3/4 (11)", vuln: 4, threat: 3, prob: 2, risk: 264, priority: 6, ic: "IV", owner: "Alan López Hernández", mainRisk: "Robo o daño físico en coworking/transporte con pérdida de trabajo.", controls: "Cifrado de disco completo, bloqueo y borrado remoto, push diario a Git, fondo de reserva ($1,556/mes) para reposición." },
  { id: "ENG_RES_15", process: "ENG_INF_03", name: "Respaldos de bases de datos de clientes", cid: "5/5/4 (14)", vuln: 4, threat: 4, prob: 1, risk: 224, priority: 7, ic: "V", owner: "Alan López Hernández", mainRisk: "Imposibilidad de restaurar información ante falla o ransomware.", controls: "Regla 3-2-1, almacenamiento versionado e inmutable (bloqueo de objetos), llave separada en bóveda, alertas por falla y prueba trimestral." },
  { id: "ENG_PER_06", process: "ENG_DES_01", name: "Personal clave (líder de proyecto y líder técnico)", cid: "3/3/5 (11)", vuln: 5, threat: 2, prob: 2, risk: 220, priority: 8, ic: "V", owner: "Wilfrido Cruz Merlin", mainRisk: "Interrupción de entregas y soporte por enfermedad o ausencia de un socio.", controls: "Documentación técnica obligatoria, runbooks por cliente, capacitación cruzada entre socios y red de desarrolladores por honorarios." },
  { id: "ENG_SER_04", process: "ENG_DES_01", name: "Servidor VPS de pruebas y demostración", cid: "3/3/3 (9)", vuln: 4, threat: 3, prob: 2, risk: 216, priority: 9, ic: "II", owner: "Alan López Hernández", mainRisk: "Intrusión o caída del entorno de pruebas y demostración.", controls: "SSH solo con llave y firewall, parches mensuales, datos de prueba anonimizados, reconstrucción rápida con Docker Compose." },
  { id: "ENG_DAT_07", process: "ENG_DES_01", name: "Datos del cliente para la carga inicial", cid: "5/4/2 (11)", vuln: 4, threat: 2, prob: 2, risk: 176, priority: 10, ic: "III", owner: "Wilfrido Cruz Merlin", mainRisk: "Divulgación de datos personales (incumplimiento LFPDPPP).", controls: "Intercambio por carpeta cifrada con acceso restringido, borrado seguro tras la carga inicial y NDA firmado." },
  { id: "ENG_DOC_03", process: "ENG_DES_01", name: "Documentación de proyectos", cid: "4/4/3 (11)", vuln: 3, threat: 2, prob: 2, risk: 132, priority: 11, ic: "III", owner: "Wilfrido Cruz Merlin", mainRisk: "Pérdida o fuga de contratos y controversias sobre el alcance.", controls: "Repositorio único por cliente con permisos, versiones firmadas en PDF solo lectura y documentación técnica junto al código." },
  { id: "ENG_MSA_11", process: "ENG_SOP_02", name: "Mesa de soporte (canales de atención)", cid: "3/3/5 (11)", vuln: 3, threat: 2, prob: 2, risk: 132, priority: 11, ic: "III", owner: "Wilfrido Cruz Merlin", mainRisk: "Incidencias sin atender dentro de los tiempos comprometidos en el SLA.", controls: "Desvío de línea telefónica a ambos socios, respuesta automática con folio y segundo canal de reporte." },
  { id: "ENG_REG_12", process: "ENG_SOP_02", name: "Registro de incidencias y bitácora de cambios", cid: "3/4/3 (10)", vuln: 3, threat: 2, prob: 2, risk: 120, priority: 13, ic: "I", owner: "Wilfrido Cruz Merlin", mainRisk: "Pérdida o alteración de la evidencia del cumplimiento del SLA.", controls: "Herramienta de tickets con historial, respaldo semanal y registros no editables tras el cierre." },
  { id: "ENG_COD_01", process: "ENG_DES_01", name: "Código fuente del núcleo base y módulos", cid: "4/5/4 (13)", vuln: 3, threat: 3, prob: 1, risk: 117, priority: 14, ic: "IV", owner: "Alan López Hernández", mainRisk: "Pérdida, alteración del código o fuga de propiedad intelectual.", controls: "Ramas protegidas, revisión obligatoria de código, escaneo de secretos/dependencias y cesión de derechos en contratos." },
  { id: "ENG_ALM_16", process: "ENG_INF_03", name: "Almacenamiento en la nube para respaldos", cid: "4/4/4 (12)", vuln: 3, threat: 3, prob: 1, risk: 108, priority: 15, ic: "IV", owner: "Alan López Hernández", mainRisk: "Pérdida de acceso a copias de respaldo por falla o suspensión.", controls: "Dos administradores con 2FA, versionado con bloqueo de objetos, método de pago alterno y copia secundaria mensual." },
  { id: "ENG_RED_18", process: "ENG_INF_03", name: "Conexión a internet (fibra óptica)", cid: "2/2/5 (9)", vuln: 3, threat: 1, prob: 2, risk: 54, priority: 16, ic: "II", owner: "Alan López Hernández", mainRisk: "Imposibilidad de dar soporte remoto y trabajar en línea.", controls: "Datos móviles como enlace alterno, coworking como sitio alterno y proveedores distintos por domicilio." },
  { id: "ENG_ENE_20", process: "ENG_INF_03", name: "Suministro eléctrico", cid: "1/2/4 (7)", vuln: 3, threat: 1, prob: 2, risk: 42, priority: 17, ic: "II", owner: "Wilfrido Cruz Merlin", mainRisk: "Corte temporal de trabajo y conectividad por apagón.", controls: "UPS dedicado para módem/router, baterías de laptops cargadas y traslado a coworking." },
  { id: "ENG_MON_14", process: "ENG_SOP_02", name: "Monitoreo y alertas (Póliza Plus)", cid: "2/3/3 (8)", vuln: 2, threat: 1, prob: 2, risk: 32, priority: 18, ic: "II", owner: "Alan López Hernández", mainRisk: "Caídas no detectadas y reporte de disponibilidad inexacto.", controls: "Alertas enviadas a ambos socios por dos canales, prueba mensual de alertas y conciliación contra incidencias." },
  { id: "ENG_DOM_17", process: "ENG_INF_03", name: "Dominio engrana.mx y certificados TLS", cid: "2/4/4 (10)", vuln: 2, threat: 1, prob: 1, risk: 20, priority: 19, ic: "III", owner: "Alan López Hernández", mainRisk: "Caída del correo/HTTPS o suplantación del dominio.", controls: "Renovación automática ≥ 15 días antes, bloqueo de transferencia y políticas SPF, DKIM y DMARC." },
  { id: "ENG_HER_08", process: "ENG_DES_01", name: "Herramientas de colaboración en la nube", cid: "3/2/3 (8)", vuln: 2, threat: 1, prob: 1, risk: 16, priority: 20, ic: "I", owner: "Wilfrido Cruz Merlin", mainRisk: "Pérdida temporal de comunicación y tableros de planeación.", controls: "2FA activado, método de pago alterno y exportación mensual de tableros y diseños en Figma." }
];

export const PDF_DOCUMENTS = [
  {
    id: "caso-negocio",
    title: "Caso de Negocio del Servicio (SIP-001)",
    category: "comercial",
    categoryLabel: "Comercial y Estrategia",
    file: "assets/docs/Caso_de_Negocio_TI_Engrana.pdf",
    pages: "14 páginas",
    date: "06/10/2026",
    description: "Estudio de mercado MiPyME (INEGI 2024), comparativa competitiva, precios, costos, proyección financiera a 2 años, punto de equilibrio, riesgos y glosario técnico."
  },
  {
    id: "cedula-servicio",
    title: "Cédula de Servicio Engrana Modular",
    category: "comercial",
    categoryLabel: "Comercial y Servicio",
    file: "assets/docs/Cedula_de_Servicio_Engrana_Modular.pdf",
    pages: "9 páginas",
    date: "04/11/2026",
    description: "Ficha oficial SIP-001: catálogo de paquetes y pólizas, matriz RACI, arquitectura lógica en 3 capas, acuerdos SLA y niveles internos OLA."
  },
  {
    id: "bsc",
    title: "Metas Corporativas y Balanced Scorecard",
    category: "gobierno",
    categoryLabel: "Gobierno de TI",
    file: "assets/docs/Balanced_Scorecard_Metas_Corporativas.pdf",
    pages: "2 páginas",
    date: "23/09/2026",
    description: "Definición formal de las cuatro metas corporativas 2027 en las dimensiones Financiera, Cliente, Interna y Aprendizaje/Crecimiento."
  },
  {
    id: "mapa-estrategico",
    title: "Mapa Estratégico y Cascada de Metas",
    category: "gobierno",
    categoryLabel: "Gobierno de TI",
    file: "assets/docs/Mapa_Estrategico_y_Cascada_de_Metas.pdf",
    pages: "3 páginas",
    date: "29/09/2026",
    description: "Matriz de cascada de metas COBIT (Obtención de beneficios, Optimización de recursos y riesgos) y 20 estrategias causa-efecto por dimensión."
  },
  {
    id: "inventario-activos",
    title: "Inventario de Activos de Información",
    category: "riesgos",
    categoryLabel: "Activos y Continuidad",
    file: "assets/docs/Inventario_de_Activos_Engrana.pdf",
    pages: "Documento completo",
    date: "04/12/2026",
    description: "Relación de los 3 procesos críticos, factores de éxito y catálogo detallado de los 20 activos de información con clasificación y dependencias."
  },
  {
    id: "analisis-riesgos",
    title: "Análisis de Riesgos e Infraestructura Crítica",
    category: "riesgos",
    categoryLabel: "Activos y Continuidad",
    file: "assets/docs/Analisis_de_Riesgos_Engrana.pdf",
    pages: "3 hojas consolidadas",
    date: "Diciembre 2026",
    description: "Matriz CID, análisis de vulnerabilidades y amenazas, cálculo de riesgo con controles, tablas de ponderación y 10 infraestructuras críticas (Grados IV–V)."
  },
  {
    id: "bia-operacional",
    title: "BIA Operacional (ISO 22301:2012)",
    category: "riesgos",
    categoryLabel: "Activos y Continuidad",
    file: "assets/docs/BIA_Operacional_Engrana.pdf",
    pages: "Documento completo",
    date: "04/12/2026",
    description: "Priorización de recuperación de personal, datos, instalaciones, equipamiento, sistemas TIC, finanzas y proveedores críticos con RPO definidos."
  },
  {
    id: "bia-des-01",
    title: "BIA Táctico — Desarrollo e Implementación (ENG_DES_01)",
    category: "riesgos",
    categoryLabel: "Activos y Continuidad",
    file: "assets/docs/BIA_Tactico_ENG_DES_01_Engrana.pdf",
    pages: "Documento completo",
    date: "04/12/2026",
    description: "Evaluación de impacto temporal, MTPD (<120 h), RTO (<48 h), MBCO, estrategias de continuidad y dependencias del proceso de desarrollo."
  },
  {
    id: "bia-sop-02",
    title: "BIA Táctico — Soporte y Mantenimiento (ENG_SOP_02)",
    category: "riesgos",
    categoryLabel: "Activos y Continuidad",
    file: "assets/docs/BIA_Tactico_ENG_SOP_02_Engrana.pdf",
    pages: "Documento completo",
    date: "04/12/2026",
    description: "Evaluación de impacto temporal, MTPD (<12 h), RTO (<5 h), MBCO y mecanismos de continuidad para cumplir el SLA de incidencias críticas."
  },
  {
    id: "bia-inf-03",
    name: "BIA Táctico — Infraestructura y Respaldos",
    title: "BIA Táctico — Infraestructura y Respaldos (ENG_INF_03)",
    category: "riesgos",
    categoryLabel: "Activos y Continuidad",
    file: "assets/docs/BIA_Tactico_ENG_INF_03_Engrana.pdf",
    pages: "Documento completo",
    date: "04/12/2026",
    description: "Evaluación de impacto temporal, MTPD (<24 h), RTO (<12 h), MBCO y estrategias de continuidad de respaldos, bóveda, GitHub y VPS."
  }
];
