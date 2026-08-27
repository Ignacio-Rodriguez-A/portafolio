export const profile = {
  name: "Ignacio Rodríguez",
  fullName: "Ignacio Rodríguez Arriaza",
  role: "Desarrollador Frontend · Diseñador Web",
  location: "Santiago, Chile",
  email: "rignacio871@gmail.com",
  linkedin: "https://linkedin.com/in/ignacio-rodriguez-0b66b6174",
  github: "https://github.com/Ignacio-Rodriguez-A",
  status: "Disponible para nuevos proyectos",
  headline: "Diseño y\nconstruyo\ninterfaces.",
  lede:
    "No separo el diseño de la implementación. Defino la estructura y la interfaz, y después la construyo en React. Seis años entregando web para clientes institucionales.",
  facts: [
    { k: "Ubicación", v: "Santiago, Chile" },
    { k: "Modalidad", v: "Híbrido o remoto" },
    { k: "Foco", v: "React · JavaScript · CSS" },
    { k: "Diseño", v: "Figma · Arquitectura de información" },
    { k: "Idiomas", v: "Español nativo · Inglés B1-B2" },
  ],
};

export const about = [
  "Soy Técnico en Desarrollo y Diseño Web y estudio Ingeniería en Informática en Duoc UC. Esa doble formación explica cómo trabajo: no separo el diseño de la implementación, porque he tenido que hacer ambos en el mismo proyecto.",
  "Actualmente desarrollo el frontend del sistema institucional de gestión de voluntarios de **Teletón Chile**, hoy en producción. Antes entregué de punta a punta el sitio corporativo de **GCV** —arquitectura de información, interfaz, maquetación y publicación— y trabajé maquetación web para **CNTV Infantil** y **SIFUP**.",
  "Complemento el frontend con infraestructura: diseñé y opero una plataforma de datos en Google Cloud. No es mi eje profesional, pero me da criterio para conversar con backend sobre contratos de API, rendimiento y costos, que es donde suelen originarse los problemas de una interfaz.",
];

export const experience = [
  {
    when: "ago. 2025 — Actualidad",
    role: "Desarrollador Frontend",
    resumen: "Frontend en React de un sistema institucional en producción, sobre un backend ASP.NET y en célula ágil.",
    org: "CITT Duoc UC · cliente: Teletón Chile",
    bullets: [
      "Desarrollo el frontend del sistema institucional de gestión de voluntarios y agendamiento de visitas, actualmente en producción.",
      "Construyo componentes reutilizables en React que consumen APIs REST de un backend ASP.NET, con diseño responsive.",
      "Trabajo en célula ágil bajo Scrum: refinamiento de requisitos, estimación y revisión de código.",
    ],
    tags: ["React", "JavaScript", "APIs REST", "ASP.NET", "Scrum"],
  },
  {
    when: "may. 2025",
    role: "Desarrollador y Diseñador Web",
    resumen: "Sitio corporativo completo entregado solo: desde la arquitectura de información hasta la publicación.",
    org: "GCV — Gestión de Calidad de Vida Laboral · Freelance",
    bullets: [
      "Diseñé y desarrollé el sitio corporativo completo: arquitectura de información, diseño de interfaz, maquetación responsive, formulario de contacto y publicación.",
      "Único responsable del proyecto de punta a punta, con excepción del logotipo y la imagen corporativa.",
      "El sitio se encuentra en línea y operativo.",
    ],
    tags: ["Diseño UI", "Arquitectura de información", "WordPress", "Responsive"],
    caseStudy: "/caso/gcv",
  },
  {
    when: "feb. — ago. 2021",
    role: "Administrador Web y Datos Operacionales",
    resumen: "Administración del sitio corporativo y desarrollo de interfaces para proyectos de clientes.",
    org: "Ssgrafika, Santiago",
    bullets: [
      "Administré y mantuve el sitio web corporativo: actualizaciones, respaldos, publicación de contenido y resolución de incidencias.",
      "Desarrollé y maqueté interfaces web para proyectos de clientes con HTML5, CSS3 y Bootstrap.",
      "Gestioné artículos gráficos para clientes y elaboré reportes operacionales internos.",
    ],
    tags: ["HTML5", "CSS3", "Bootstrap", "WordPress"],
  },
  {
    when: "sep. — dic. 2019",
    role: "Práctica profesional — Desarrollo y Diseño Web",
    resumen: "Maquetación en WordPress para CNTV Infantil y SIFUP, sobre plataformas de alto tráfico.",
    org: "Social Web, Santiago",
    bullets: [
      "Maquetación y desarrollo de sitios en WordPress con Divi para clientes institucionales: CNTV Infantil (Consejo Nacional de Televisión) y SIFUP (Sindicato de Futbolistas Profesionales de Chile).",
      "Trabajo sobre plataformas de alto tráfico y contenido audiovisual, con foco en maquetación responsive y consistencia visual.",
    ],
    tags: ["WordPress", "Divi", "Maquetación", "Responsive"],
  },
];

export const projects = [
  {
    status: "Caso de diseño",
    title: "GCV — Sitio corporativo",
    description:
      "Diseño e implementación completos del sitio de una consultora de calidad de vida laboral. Definí la arquitectura de información, la jerarquía de la página y la interfaz, y luego la construí y publiqué. Es el proyecto donde el trabajo de diseño está más a la vista.",
    tags: ["Diseño UI", "Arquitectura de información", "WordPress", "Responsive"],
    to: "/caso/gcv",
    linkLabel: "Ver el caso completo",
    wordmark: "GCV",
    year: "2025",
    kind: "Diseño e implementación",
  },
  {
    status: "En producción",
    year: "2025 —",
    kind: "Frontend",
    title: "Sistema de Voluntarios — Teletón Chile",
    description:
      "Frontend del sistema institucional de gestión de voluntarios y agendamiento de visitas a institutos. Componentes React sobre un backend ASP.NET, en célula ágil bajo Scrum.",
    tags: ["React", "APIs REST", "ASP.NET", "Scrum"],
    wordmark: "Teletón",
    locked: "Capturas no públicas hasta su salida a producción",
  },
  {
    status: "En operación",
    year: "2025 —",
    kind: "Arquitectura de datos",
    wordmark: "GCP",
    to: "/caso/incendios",
    linkLabel: "Ver el caso técnico",
    title: "Plataforma de datos — Riesgo de incendios",
    description:
      "Arquitectura de ingesta batch y streaming en Google Cloud: Cloud Scheduler dispara productores en Cloud Run que publican en Pub/Sub, con un consumidor que escribe en BigQuery. Data warehouse dimensional y un modelo de BigQuery ML de riesgo por comuna.",
    tags: ["GCP", "BigQuery", "Cloud Run", "Pub/Sub", "Python"],
  },
];

export const skills = [
  {
    n: "01",
    group: "Frontend",
    note: "Donde paso el día",
    lead: ["React", "JavaScript", "HTML5", "CSS3"],
    rest: ["Diseño responsive", "Consumo de APIs REST", "Componentes reutilizables", "Bootstrap"],
  },
  {
    n: "02",
    group: "Diseño",
    note: "Formación base",
    lead: ["Figma", "Arquitectura de información"],
    rest: ["Diseño de interfaces", "Maquetación", "Jerarquía visual", "WordPress", "Divi"],
  },
  {
    n: "03",
    group: "Herramientas y método",
    note: "Cómo trabajo en equipo",
    lead: ["Git", "Scrum"],
    rest: ["GitHub", "Revisión de código", "VS Code", "Postman", "Vite"],
  },
  {
    n: "04",
    group: "Datos y cloud",
    note: "Lo que complementa el frontend",
    lead: ["Google Cloud", "BigQuery"],
    rest: ["Python", "SQL", "Power BI", "Looker Studio"],
  },
];

export const education = [
  { what: "Ingeniería en Informática", where: "Instituto Profesional Duoc UC", when: "2023 — 2027 (en curso)" },
  { what: "Técnico en Desarrollo y Diseño Web", where: "Instituto Profesional Duoc UC", when: "Currículum completo 2020" },
  { what: "TOEIC Bridge — Inglés B1-B2", where: "ETS", when: "2026" },
  { what: "Desarrollo Frontend", where: "Duoc UC", when: "2025 — 2026" },
  { what: "Implementación de Frameworks", where: "Duoc UC", when: "2025 — 2026" },
  { what: "Arquitectura y Diseño de Interfaces Web", where: "Duoc UC", when: "2025 — 2026" },
  { what: "Gestión de Proyectos y Servicios", where: "Duoc UC", when: "2025 — 2026" },
  { what: "Líder de Robótica", where: "CITT Duoc UC", when: "2023 — 2026" },
];
