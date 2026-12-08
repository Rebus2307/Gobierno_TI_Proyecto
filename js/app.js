import {
  COMPANY,
  MODULES,
  PACKAGES,
  POLICIES,
  COMPETITORS,
  FINANCIALS,
  HIRING_STEPS,
  ROADMAP_PHASES,
  BSC_DIMENSIONS,
  KPIS,
  SLA_PRIORITIES,
  RACI_MATRIX,
  BIA_PROCESSES,
  BCP_DATA,
  ASSETS_RISKS,
  PDF_DOCUMENTS
} from "./data.js";

const fmtMXN = (n) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  }).format(n);

const ARCH_DETAILS = {
  usuarios: {
    tag: "CAPA DE PRESENTACIÓN",
    title: "Usuarios de la Empresa Cliente",
    desc: "Dueños, gerentes, personal operativo (almacén, ventas, compras, RH) y administrador designado por el cliente acceden desde navegador web en PC, tableta o teléfono móvil.",
    specs: [
      "Acceso cifrado por HTTPS/TLS sin instalación local",
      "Interfaz web responsiva adaptada a computadora y celular",
      "Autenticación obligatoria y control de permisos por rol (RBAC)",
      "Dimensionado inicial para hasta 30 usuarios concurrentes (p95 ≤ 3 s) y 50 registrados"
    ]
  },
  nucleo: {
    tag: "COMPONENTE CENTRAL REUTILIZABLE",
    title: "Núcleo Base (Ahorro ≥ 25% en desarrollo)",
    desc: "Componente común en todos los sistemas entregados por Engrana Software. Centraliza la seguridad, identidad y configuración antes de acoplar módulos de negocio.",
    specs: [
      "Gestión de usuarios, roles y privilegios mínimos",
      "Contraseñas almacenadas con hash seguro",
      "Bitácora de operaciones y registro de eventos",
      "Configuración general del sistema y plantillas UI"
    ]
  },
  modulos: {
    tag: "MONOLITO MODULAR EN 3 CAPAS",
    title: "6 Módulos Independientes Adaptables",
    desc: "Cada módulo se desarrolla o adapta según el levantamiento de requerimientos y se acopla al núcleo base en contenedores sin afectar al resto del sistema.",
    specs: [
      "Inventarios, Ventas, Compras, Clientes (CRM), Recursos Humanos y Reportes",
      "Permite iniciar con 3 módulos (Paquete Inicial) o los 6 (Empresarial)",
      "Módulos adicionales se integran después sin reemplazar el sistema",
      "Validación incremental en sprints de 2 semanas"
    ]
  },
  bd: {
    tag: "PERSISTENCIA RELACIONAL",
    title: "Base de Datos Relacional (MySQL / PostgreSQL)",
    desc: "Almacena de forma centralizada toda la información operativa del cliente, eliminando la doble captura en hojas de cálculo aisladas.",
    specs: [
      "Puerto de base de datos cerrado a internet (acceso interno únicamente)",
      "Cuentas de aplicación con privilegio mínimo y cuentas administrativas nominativas",
      "Capacidad mínima de referencia (cliente): 2 vCPU, 4 GB RAM, 80 GB SSD",
      "Respaldo obligatorio previo a cualquier cambio de esquema (RPO = 0 para cambios)"
    ]
  },
  apis: {
    tag: "INTEROPERABILIDAD",
    title: "Integraciones por API REST",
    desc: "Conecta el sistema modular con las plataformas que la empresa ya utiliza sin duplicar captura administrativa.",
    specs: [
      "Facturación electrónica oficial en México (CFDI / PAC)",
      "Pasarelas y plataformas de pago",
      "Software contable existente",
      "1 integración incluida en el Paquete Empresarial"
    ]
  },
  respaldos: {
    tag: "CONTINUIDAD Y RESILIENCIA",
    title: "Respaldos Periódicos (Regla 3-2-1)",
    desc: "Copias automáticas cifradas de la base de datos almacenadas fuera del servidor de producción del cliente para garantizar recuperación ante fallas o ransomware.",
    specs: [
      "Frecuencia semanal (RPO ≤ 7 días) en Garantía/Básica; diaria (RPO ≤ 24 h) en Plus",
      "Almacenamiento externo versionado e inmutable (bloqueo de objetos)",
      "Llave de cifrado separada en bóveda de contraseñas",
      "Prueba de restauración trimestral documentada (RTO ≤ 1 día hábil)"
    ]
  },
  infra: {
    tag: "OPERACIÓN INTERNA ENGRANA",
    title: "Infraestructura de Desarrollo, QA y Despliegue",
    desc: "Entorno controlado por Engrana Software para diseño, pruebas, control de versiones y despliegue reproducible en el servidor del cliente.",
    specs: [
      "VPS de pruebas y demostración (datos anonimizados, SSH por llave y Docker Compose)",
      "GitHub organizacional con 2FA obligatorio, ramas protegidas y copia espejo semanal",
      "Diseño de prototipos en Figma y pruebas de seguridad OWASP Top 10 antes de entrega",
      "Mínimo 2 administradores por servicio con 2FA y bóveda cifrada"
    ]
  }
};

const state = {
  selectedModuleId: MODULES[0].id,
  selectedPackageId: PACKAGES[0].id,
  extraModules: 0,
  extraApis: 0,
  selectedPolicyId: POLICIES[1].id,
  compareUsers: 10,
  selectedArchNode: "usuarios",
  plusSla: false,
  raciRole: "all",
  riskSearch: "",
  riskProcess: "all",
  riskLevel: "all",
  icOnly: false,
  selectedBcpScenario: "E1",
  docCategory: "all",
  docSearch: ""
};

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* ==========================================================================
   Theme & Mobile Nav
   ========================================================================== */
function initChrome() {
  const html = document.documentElement;
  const saved = localStorage.getItem("engrana_theme");
  if (saved === "light" || saved === "dark") {
    html.setAttribute("data-theme", saved);
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("engrana_theme", next);
  });

  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================================================
   1. Modules & Competitors
   ========================================================================== */
function renderModules() {
  const grid = document.getElementById("modulesGrid");
  const detail = document.getElementById("moduleDetail");

  grid.innerHTML = MODULES.map((m) => {
    const active = m.id === state.selectedModuleId ? "active" : "";
    const core = m.included ? "is-core" : "";
    return `
      <button class="module-card ${active} ${core}" data-id="${m.id}" role="tab" aria-selected="${m.id === state.selectedModuleId}" type="button">
        <span class="mod-badge">${m.badge}</span>
        <h4>${m.name}</h4>
        <p>${m.description}</p>
      </button>
    `;
  }).join("");

  const current = MODULES.find((m) => m.id === state.selectedModuleId) || MODULES[0];
  detail.innerHTML = `
    <span class="mono-tag">${current.included ? "NÚCLEO OBLIGATORIO" : "MÓDULO ADAPTABLE DEL CATÁLOGO"}</span>
    <h3>${current.name}</h3>
    <p>${current.description}</p>
    <ul class="feature-list">
      ${current.features.map((f) => `<li>✓ ${f}</li>`).join("")}
    </ul>
    <div style="margin-top: 1.1rem;">
      <a href="#cotizador" class="btn btn-sm btn-primary">Incluir en mi cotización →</a>
    </div>
  `;

  grid.querySelectorAll(".module-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedModuleId = btn.dataset.id;
      renderModules();
    });
  });
}

function renderCompetitors() {
  const tbody = document.querySelector("#competitorTable tbody");
  tbody.innerHTML = COMPETITORS.map((c) => `
    <tr class="${c.highlight ? "row-highlight" : ""}">
      <td>${c.name}</td>
      <td>${c.cost}</td>
      <td>${c.usersLicense}</td>
      <td>${c.fit}</td>
      <td>${c.support}</td>
    </tr>
  `).join("");
}

/* ==========================================================================
   2. Configurador / Cotizador
   ========================================================================== */
function renderConfigurator() {
  const pkgBox = document.getElementById("packageSelector");
  pkgBox.innerHTML = PACKAGES.map((p) => `
    <button class="choice-card ${p.id === state.selectedPackageId ? "active" : ""}" data-pkg="${p.id}" type="button">
      <strong>${p.name}</strong>
      <span class="price-tag">${fmtMXN(p.price)} <small style="display:inline;font-weight:500;">+ IVA</small></span>
      <small>Núcleo + ${p.modulesIncluded} módulos${p.apiIncluded ? ` + ${p.apiIncluded} API` : ""}</small>
    </button>
  `).join("");

  pkgBox.querySelectorAll("[data-pkg]").forEach((el) => {
    el.addEventListener("click", () => {
      state.selectedPackageId = el.dataset.pkg;
      renderConfigurator();
    });
  });

  const polBox = document.getElementById("policySelector");
  polBox.innerHTML = POLICIES.map((p) => `
    <button class="choice-card ${p.id === state.selectedPolicyId ? "active" : ""}" data-pol="${p.id}" type="button">
      <strong>${p.name}</strong>
      <span class="price-tag">${p.monthlyPrice ? `${fmtMXN(p.monthlyPrice)}/mes` : "$0 / mes"}</span>
      <small>${p.hours}</small>
    </button>
  `).join("");

  polBox.querySelectorAll("[data-pol]").forEach((el) => {
    el.addEventListener("click", () => {
      state.selectedPolicyId = el.dataset.pol;
      renderConfigurator();
    });
  });

  updateQuote();
}

function updateQuote() {
  const pkg = PACKAGES.find((p) => p.id === state.selectedPackageId) || PACKAGES[0];
  const pol = POLICIES.find((p) => p.id === state.selectedPolicyId) || POLICIES[0];
  const extraModCost = state.extraModules * 18000;
  const oneTimeTotal = pkg.price + extraModCost;
  const p40 = oneTimeTotal * 0.4;
  const p30 = oneTimeTotal * 0.3;

  // Referencia Odoo Estándar ~US$35/usuario/mes (~$700 MXN/usuario/mes a 20 MXN/USD)
  const erpAnnualMXN = state.compareUsers * 35 * 12 * 20;
  const engranaYear1 = oneTimeTotal + pol.monthlyPrice * 10; // 2 meses garantía + 10 meses póliza
  const savings3Years = erpAnnualMXN * 3 - (oneTimeTotal + pol.monthlyPrice * 34);

  const summary = document.getElementById("quoteSummary");
  summary.innerHTML = `
    <span class="mono-tag">ESTIMACIÓN DE INVERSIÓN · SIN IVA</span>
    <h3>${pkg.name}</h3>
    <p style="font-size:0.86rem;margin-bottom:0.5rem;">${pkg.tag}</p>

    <div class="quote-total-box">
      <small style="color:var(--text-muted);display:block;">Inversión estimada en desarrollo (pago único)</small>
      <div class="amount">${fmtMXN(oneTimeTotal)} <small style="font-size:0.85rem;font-weight:600;color:var(--text-muted);">MXN</small></div>
      ${state.extraModules > 0 ? `<small class="hint">Incluye ${state.extraModules} módulo(s) adicional(es) desde $18,000 MXN c/u.</small>` : ""}
      ${state.extraApis > 0 ? `<small class="hint">+ ${state.extraApis} integración(es) API adicional(es) a cotizar tras diagnóstico.</small>` : ""}
    </div>

    <small style="font-weight:600;display:block;">Esquema de pagos por etapas (con CFDI):</small>
    <div class="payment-split">
      <div class="split-pill"><small>40% Anticipo</small><strong>${fmtMXN(p40)}</strong></div>
      <div class="split-pill"><small>30% Avance</small><strong>${fmtMXN(p30)}</strong></div>
      <div class="split-pill"><small>30% Entrega</small><strong>${fmtMXN(p30)}</strong></div>
    </div>

    <ul class="feature-list" style="margin-top:0.65rem;">
      <li><strong>Soporte post-garantía:</strong> ${pol.name} (${pol.monthlyPrice ? fmtMXN(pol.monthlyPrice) + "/mes" : "Sin costo mensual; $450/h bajo demanda"})</li>
      <li><strong>Respaldo / SLA:</strong> ${pol.backup}</li>
      ${pkg.includes.slice(0, 4).map((i) => `<li>✓ ${i}</li>`).join("")}
    </ul>

    <div class="savings-callout">
      <strong>Comparativa vs. ERP (${state.compareUsers} usuarios):</strong> Un ERP por licencia cuesta aprox. <strong>${fmtMXN(erpAnnualMXN)}/año</strong> (ref. US$35/usr/mes). Con Engrana en 3 años ahorrarías aprox. <strong>${fmtMXN(Math.max(0, savings3Years))} MXN</strong> y el sistema es tuyo sin rentas por usuario.
    </div>

    <div class="quote-actions">
      <button class="btn btn-primary" id="copyQuoteBtn" type="button">Copiar resumen de configuración</button>
      <a class="btn btn-outline" href="mailto:${COMPANY.supportEmail}?subject=${encodeURIComponent(`Cotización ${pkg.name} - Engrana Software`)}&body=${encodeURIComponent(`Hola equipo Engrana,\n\nMe interesa agendar un diagnóstico sin costo para:\n- Paquete: ${pkg.name} (${fmtMXN(pkg.price)})\n- Módulos adicionales: ${state.extraModules}\n- Integraciones API adicionales: ${state.extraApis}\n- Póliza post-garantía: ${pol.name}\n- Usuarios estimados: ${state.compareUsers}\n\nQuedo atento a su respuesta.`)}">Solicitar diagnóstico sin costo</a>
    </div>
  `;

  document.getElementById("copyQuoteBtn").addEventListener("click", async () => {
    const text = `Engrana Software (SIP-001) - Resumen estimado:\n• Paquete: ${pkg.name} (${fmtMXN(pkg.price)})\n• Módulos adicionales: ${state.extraModules}\n• Integraciones API extra: ${state.extraApis}\n• Total desarrollo estimado: ${fmtMXN(oneTimeTotal)} MXN + IVA (40%/30%/30%)\n• Póliza elegida: ${pol.name}\n• Contacto: ${COMPANY.supportEmail} | ${COMPANY.supportPhone}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Resumen de cotización copiado al portapapeles.");
    } catch {
      showToast("Resumen listo para enviar por correo.");
    }
  });
}

function wireConfiguratorInputs() {
  const modRange = document.getElementById("extraModulesRange");
  const apiRange = document.getElementById("extraApiRange");
  const usrRange = document.getElementById("usersCompareRange");

  modRange.addEventListener("input", () => {
    state.extraModules = Number(modRange.value);
    document.getElementById("extraModulesVal").textContent = state.extraModules;
    updateQuote();
  });

  apiRange.addEventListener("input", () => {
    state.extraApis = Number(apiRange.value);
    document.getElementById("extraApiVal").textContent = state.extraApis;
    updateQuote();
  });

  usrRange.addEventListener("input", () => {
    state.compareUsers = Number(usrRange.value);
    document.getElementById("usersCompareVal").textContent = `${state.compareUsers} usuarios`;
    updateQuote();
  });
}

/* ==========================================================================
   3. Architecture, Hiring & Roadmap
   ========================================================================== */
function renderArchitecture() {
  const inspector = document.getElementById("archInspector");
  const d = ARCH_DETAILS[state.selectedArchNode] || ARCH_DETAILS.usuarios;

  inspector.innerHTML = `
    <span class="mono-tag">${d.tag}</span>
    <h3>${d.title}</h3>
    <p>${d.desc}</p>
    <ul class="feature-list">
      ${d.specs.map((s) => `<li>✓ ${s}</li>`).join("")}
    </ul>
  `;

  document.querySelectorAll(".arch-node").forEach((node) => {
    node.classList.toggle("active", node.dataset.node === state.selectedArchNode);
  });
}

function initArchitecture() {
  document.querySelectorAll(".arch-node").forEach((node) => {
    node.addEventListener("click", () => {
      state.selectedArchNode = node.dataset.node;
      renderArchitecture();
    });
  });
  renderArchitecture();

  document.getElementById("hiringStepsList").innerHTML = HIRING_STEPS.map((s) => `
    <li>
      <span class="step-num">${s.step}</span>
      <div>
        <strong>${s.title}</strong>
        <p style="font-size:0.85rem;margin:0.15rem 0 0;">${s.desc}</p>
      </div>
    </li>
  `).join("");

  document.getElementById("roadmapList").innerHTML = ROADMAP_PHASES.map((r) => `
    <div class="roadmap-item">
      <div class="roadmap-top">
        <strong>${r.no}. ${r.phase}</strong>
        <span>${r.start} – ${r.end} (${r.duration})</span>
      </div>
      <p>${r.detail}</p>
    </div>
  `).join("");
}

/* ==========================================================================
   4. IT Governance Tabs (BSC, SLA/RACI, Risks, BIA & Finance)
   ========================================================================== */
function initGovernanceTabs() {
  const btns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      btns.forEach((b) => {
        const isTarget = b === btn;
        b.classList.toggle("active", isTarget);
        b.setAttribute("aria-selected", String(isTarget));
      });
      panels.forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
    });
  });

  // Tab 1: BSC & KPIs
  document.getElementById("bscGrid").innerHTML = BSC_DIMENSIONS.map((d) => `
    <article class="card bsc-card">
      <h4>${d.dimension}</h4>
      <div class="cascade-badges">
        ${d.cascade.beneficios !== "—" ? `<span class="badge badge-primary">Beneficios: ${d.cascade.beneficios}</span>` : ""}
        ${d.cascade.recursos !== "—" ? `<span class="badge badge-success">Recursos: ${d.cascade.recursos}</span>` : ""}
        ${d.cascade.riesgos !== "—" ? `<span class="badge badge-warning">Riesgos: ${d.cascade.riesgos}</span>` : ""}
      </div>
      <p style="font-size:0.86rem;"><strong>Meta 2027:</strong> ${d.goal2027}</p>
      <ul style="font-size:0.82rem;color:var(--text-muted);display:grid;gap:0.35rem;">
        ${d.strategies.map((s) => `<li>${s}</li>`).join("")}
      </ul>
    </article>
  `).join("");

  document.getElementById("kpisGrid").innerHTML = KPIS.map((k) => `
    <article class="card kpi-card">
      <div class="kpi-card-top">
        <span class="badge badge-primary">${k.type}</span>
        <span class="kpi-target">${k.target}</span>
      </div>
      <h4 style="font-size:0.96rem;">${k.name}</h4>
      <p style="font-size:0.8rem;color:var(--text-muted);margin:0;">${k.formula}</p>
    </article>
  `).join("");

  // Tab 2: SLA & RACI
  document.getElementById("plusSlaToggle").addEventListener("change", (e) => {
    state.plusSla = e.target.checked;
    renderSLA();
  });
  renderSLA();

  document.getElementById("raciRoleFilter").addEventListener("change", (e) => {
    state.raciRole = e.target.value;
    renderRACI();
  });
  renderRACI();

  // Tab 3: Risks
  document.getElementById("riskSearch").addEventListener("input", (e) => {
    state.riskSearch = e.target.value.trim().toLowerCase();
    renderRisks();
  });
  document.getElementById("riskProcessFilter").addEventListener("change", (e) => {
    state.riskProcess = e.target.value;
    renderRisks();
  });
  document.getElementById("riskLevelFilter").addEventListener("change", (e) => {
    state.riskLevel = e.target.value;
    renderRisks();
  });
  document.getElementById("icOnlyToggle").addEventListener("change", (e) => {
    state.icOnly = e.target.checked;
    renderRisks();
  });
  renderRisks();

  // Tab 4: BIA & Finance
  document.getElementById("biaGrid").innerHTML = BIA_PROCESSES.map((b) => `
    <article class="card">
      <span class="mono-tag">${b.id}</span>
      <h4 style="margin-top:0.25rem;">${b.name}</h4>
      <p style="font-size:0.82rem;color:var(--text-muted);">Responsable: ${b.owner}</p>
      <div class="bia-metrics">
        <div class="bia-metric"><small>MTPD (Máx. tolerado)</small><strong>${b.mtpd}</strong></div>
        <div class="bia-metric"><small>RTO (Recuperación)</small><strong>${b.rto}</strong></div>
      </div>
      <p style="font-size:0.82rem;"><strong>RPO:</strong> ${b.rpo}</p>
      <p style="font-size:0.82rem;"><strong>MBCO:</strong> ${b.mbco}</p>
      <ul style="font-size:0.8rem;color:var(--text-muted);display:grid;gap:0.25rem;">
        ${b.activities.map((a) => `<li>${a}</li>`).join("")}
      </ul>
    </article>
  `).join("");

  document.getElementById("financeHighlights").innerHTML = `
    <span class="mono-tag">ECONOMÍA DEL SERVICIO</span>
    <h3>Indicadores de Viabilidad</h3>
    <div class="finance-kpis">
      <div class="fin-row"><span>Inversión inicial total</span><strong>${fmtMXN(FINANCIALS.initialInvestment)}</strong></div>
      <div class="fin-row"><span>Costos fijos mensuales</span><strong>${fmtMXN(FINANCIALS.monthlyFixed)}</strong></div>
      <div class="fin-row"><span>Costo variable por proyecto</span><strong>${fmtMXN(FINANCIALS.variablePerProject)}</strong></div>
      <div class="fin-row"><span>Margen de contribución promedio</span><strong>${fmtMXN(FINANCIALS.contributionMargin)} (${FINANCIALS.contributionPct})</strong></div>
      <div class="fin-row"><span>Punto equilibrio (sin pólizas)</span><strong>${FINANCIALS.breakEvenNoPolicies} proyectos/año</strong></div>
      <div class="fin-row"><span>Punto equilibrio (con 3 pólizas)</span><strong style="color:var(--success);">${FINANCIALS.breakEvenWithPolicies} proyectos/año</strong></div>
    </div>
  `;

  document.querySelector("#financeTable tbody").innerHTML = FINANCIALS.projections.map((row) => `
    <tr class="${row.accent ? "row-highlight" : ""}">
      <td style="${row.bold ? "font-weight:700;" : ""}">${row.label}</td>
      <td style="${row.bold ? "font-weight:700;" : ""}">${row.y1}</td>
      <td style="${row.bold ? "font-weight:700;" : ""}">${row.y2}</td>
    </tr>
  `).join("");

  renderBCP();
}

function renderBCP() {
  document.getElementById("bcpOverview").innerHTML = `
    <article class="card">
      <span class="mono-tag">NIVELES DE INCIDENTE</span>
      <h4>Criterios de Activación del BCP</h4>
      <div style="display:grid;gap:0.6rem;margin-top:0.75rem;">
        ${BCP_DATA.levels.map((l) => `
          <div style="padding:0.65rem;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);">
            <span class="badge badge-${l.severity}">${l.level}</span>
            <p style="font-size:0.82rem;margin:0.35rem 0 0;">${l.desc}</p>
          </div>
        `).join("")}
      </div>
    </article>

    <article class="card">
      <span class="mono-tag">SECUENCIA DE ACTIVACIÓN (0 → RTO)</span>
      <h4>Respuesta Escalonada</h4>
      <ol class="timeline-list" style="margin-top:0.75rem;">
        ${BCP_DATA.activationSteps.map((s) => `
          <li>
            <span class="step-num">${s.step}</span>
            <div>
              <strong>${s.time} · ${s.action}</strong>
              <p style="font-size:0.78rem;color:var(--text-muted);margin:0;">Responsable: ${s.owner}</p>
            </div>
          </li>
        `).join("")}
      </ol>
    </article>

    <article class="card">
      <span class="mono-tag">EQUIPO DE CONTINUIDAD</span>
      <h4>Roles Titular y Suplente</h4>
      <div style="display:grid;gap:0.55rem;margin-top:0.75rem;">
        ${BCP_DATA.roles.map((r) => `
          <div style="padding:0.6rem 0.75rem;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);">
            <strong style="font-size:0.86rem;">${r.role}</strong>
            <div style="font-size:0.78rem;color:var(--primary);margin:0.15rem 0;">Titular: ${r.owner} · Suplente: ${r.backup}</div>
            <p style="font-size:0.78rem;color:var(--text-muted);margin:0;">${r.summary}</p>
          </div>
        `).join("")}
      </div>
    </article>
  `;

  document.querySelector("#bcpExercisesTable tbody").innerHTML = BCP_DATA.exercises2027.map((ex) => `
    <tr>
      <td><strong>${ex.name}</strong></td>
      <td>${ex.type}</td>
      <td>${ex.freq}</td>
      <td>${ex.participants}</td>
      <td style="font-size:0.82rem;">${ex.criteria}</td>
    </tr>
  `).join("");

  renderBcpScenario();
}

function renderBcpScenario() {
  const tabs = document.getElementById("bcpScenarioTabs");
  const detail = document.getElementById("bcpScenarioDetail");

  tabs.innerHTML = BCP_DATA.scenarios.map((sc) => `
    <button class="bcp-scenario-btn ${sc.id === state.selectedBcpScenario ? "active" : ""}" data-sc="${sc.id}" role="tab" aria-selected="${sc.id === state.selectedBcpScenario}" type="button">
      <strong>${sc.id}. ${sc.title}</strong>
      <small>${sc.level} · Objetivo: ${sc.target}</small>
    </button>
  `).join("");

  const cur = BCP_DATA.scenarios.find((s) => s.id === state.selectedBcpScenario) || BCP_DATA.scenarios[0];
  detail.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem;">
      <span class="mono-tag">ESCENARIO ${cur.id} · ${cur.process}</span>
      <span class="badge ${cur.level.includes("3") ? "badge-danger" : "badge-warning"}">${cur.level}</span>
    </div>
    <h3>${cur.title}</h3>
    <div class="bia-metrics">
      <div class="bia-metric"><small>Activos involucrados</small><strong>${cur.assets}</strong></div>
      <div class="bia-metric"><small>Origen / Riesgo</small><strong>${cur.origin}</strong></div>
    </div>
    <p style="font-size:0.86rem;"><strong>Objetivo de recuperación:</strong> ${cur.target}</p>
    <ul class="feature-list">
      ${cur.steps.map((st) => `<li>✓ ${st}</li>`).join("")}
    </ul>
  `;

  tabs.querySelectorAll("[data-sc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedBcpScenario = btn.dataset.sc;
      renderBcpScenario();
    });
  });
}

function renderSLA() {
  const box = document.getElementById("slaCards");
  box.innerHTML = SLA_PRIORITIES.map((s) => `
    <article class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
        <h4 style="margin:0;">${s.level}</h4>
        <span class="badge badge-${s.severity}">${state.plusSla ? "Póliza Plus (50%)" : "SLA Estándar"}</span>
      </div>
      <p style="font-size:0.85rem;">${s.desc}</p>
      <ul class="feature-list">
        <li><strong>Respuesta SLA:</strong> ${state.plusSla ? s.plus : s.slaResp}</li>
        ${!state.plusSla ? `<li><strong>Restablecimiento / Solución:</strong> ${s.slaFix}</li>` : ""}
        <li><strong>OLA Interno:</strong> Resp. ${s.olaResp} · Sol. ${s.olaFix}</li>
      </ul>
    </article>
  `).join("");
}

function renderRACI() {
  const cols = ["lp", "lt", "dev", "ux", "qa"];
  const tbody = document.querySelector("#raciTable tbody");
  tbody.innerHTML = RACI_MATRIX.map((r) => `
    <tr>
      <td>${r.activity}</td>
      ${cols.map((c) => `<td class="${state.raciRole === c ? "raci-cell-active" : ""}">${r[c]}</td>`).join("")}
    </tr>
  `).join("");

  document.querySelectorAll("#raciTable th[data-col]").forEach((th) => {
    th.classList.toggle("raci-cell-active", state.raciRole === th.dataset.col);
  });
}

function renderRisks() {
  const filtered = ASSETS_RISKS.filter((a) => {
    if (state.riskProcess !== "all" && a.process !== state.riskProcess) return false;
    if (state.icOnly && a.ic !== "IV" && a.ic !== "V") return false;
    if (state.riskLevel === "high" && a.risk < 300) return false;
    if (state.riskLevel === "medium" && (a.risk < 100 || a.risk >= 300)) return false;
    if (state.riskLevel === "low" && a.risk >= 100) return false;
    if (state.riskSearch) {
      const hay = `${a.id} ${a.name} ${a.mainRisk} ${a.controls} ${a.owner}`.toLowerCase();
      if (!hay.includes(state.riskSearch)) return false;
    }
    return true;
  });

  const highCount = ASSETS_RISKS.filter((a) => a.risk >= 300).length;
  const medCount = ASSETS_RISKS.filter((a) => a.risk >= 100 && a.risk < 300).length;
  const icCount = ASSETS_RISKS.filter((a) => a.ic === "IV" || a.ic === "V").length;

  document.getElementById("riskStatsBar").innerHTML = `
    <div class="card stat-box"><strong style="color:var(--primary);">${filtered.length} / ${ASSETS_RISKS.length}</strong><span>Activos mostrados</span></div>
    <div class="card stat-box"><strong style="color:var(--danger);">${highCount}</strong><span>Riesgo Alto (≥ 300)</span></div>
    <div class="card stat-box"><strong style="color:var(--warning);">${medCount}</strong><span>Riesgo Medio (100–299)</span></div>
    <div class="card stat-box"><strong style="color:var(--success);">${icCount}</strong><span>Infraestructuras Críticas (IV–V)</span></div>
  `;

  const tbody = document.querySelector("#risksTable tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:1.5rem;">No se encontraron activos con los filtros actuales.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((a) => {
    const sevClass = a.risk >= 300 ? "danger" : a.risk >= 100 ? "warning" : "success";
    const pct = Math.min(100, Math.round((a.risk / 1125) * 100));
    const isIC = a.ic === "IV" || a.ic === "V";
    return `
      <tr>
        <td><span class="badge badge-${sevClass}">#${a.priority}</span></td>
        <td>
          <span class="mono-tag">${a.id}</span><br/>
          <strong>${a.name}</strong><br/>
          <small style="color:var(--text-muted);">${a.mainRisk}</small>
        </td>
        <td><span class="badge">${a.process}</span></td>
        <td><span class="mono-tag">${a.cid}</span></td>
        <td>
          <div class="risk-meter">
            <strong>${a.risk}</strong>
            <div class="risk-bar-bg"><div class="risk-bar-fill" style="width:${pct}%;background:var(--${sevClass});"></div></div>
          </div>
          <small style="color:var(--text-muted);">A:${a.threat} · V:${a.vuln} · P:${a.prob}</small>
        </td>
        <td><span class="badge ${isIC ? "badge-danger" : ""}">${isIC ? `IC Grado ${a.ic}` : `Grado ${a.ic}`}</span></td>
        <td style="font-size:0.82rem;">${a.controls}</td>
      </tr>
    `;
  }).join("");
}

/* ==========================================================================
   5. Centro de Documentos PDF
   ========================================================================== */
function renderDocs() {
  const filtered = PDF_DOCUMENTS.filter((doc) => {
    if (state.docCategory !== "all" && doc.category !== state.docCategory) return false;
    if (state.docSearch) {
      const hay = `${doc.title} ${doc.description} ${doc.categoryLabel}`.toLowerCase();
      if (!hay.includes(state.docSearch)) return false;
    }
    return true;
  });

  const grid = document.getElementById("docsGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;">No hay documentos que coincidan con tu búsqueda.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((doc) => `
    <article class="card doc-card">
      <div>
        <div class="doc-meta">
          <span class="badge badge-primary">${doc.categoryLabel}</span>
          <span class="mono-tag">${doc.date}</span>
        </div>
        <h4 style="font-size:1.02rem;">${doc.title}</h4>
        <p>${doc.description}</p>
      </div>
      <div>
        <small style="display:block;color:var(--text-muted);margin-bottom:0.65rem;">Formato: PDF · ${doc.pages}</small>
        <div class="doc-actions">
          <a href="${doc.file}" download class="btn btn-sm btn-primary">⬇ Descargar PDF</a>
          <a href="${doc.file}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">Abrir</a>
        </div>
      </div>
    </article>
  `).join("");
}

function initDocs() {
  document.querySelectorAll("#docCategoryFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.docCategory = chip.dataset.cat;
      document.querySelectorAll("#docCategoryFilters .chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderDocs();
    });
  });

  document.getElementById("docSearch").addEventListener("input", (e) => {
    state.docSearch = e.target.value.trim().toLowerCase();
    renderDocs();
  });

  renderDocs();
}

/* ==========================================================================
   6. Equipo y Contacto
   ========================================================================== */
function renderTeam() {
  document.getElementById("teamGrid").innerHTML = COMPANY.team.map((t) => `
    <article class="card">
      <span class="badge badge-primary">${t.type}</span>
      <h4 style="margin-top:0.55rem;">${t.name}</h4>
      <p style="font-size:0.86rem;font-weight:600;color:var(--text);margin-bottom:0.4rem;">${t.role}</p>
      <p style="font-size:0.82rem;color:var(--text-muted);">${t.responsibilities}</p>
      <div class="team-links">
        <a href="mailto:${t.email}">✉ ${t.email}</a>
        <a href="tel:${t.phone.replace(/\s+/g, "")}">☎ ${t.phone} · ${t.schedule}</a>
      </div>
    </article>
  `).join("");
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initChrome();
  renderModules();
  renderCompetitors();
  wireConfiguratorInputs();
  renderConfigurator();
  initArchitecture();
  initGovernanceTabs();
  initDocs();
  renderTeam();
});
