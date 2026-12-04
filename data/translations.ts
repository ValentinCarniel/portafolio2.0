import type { Language } from "./projects"

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      projects: "Proyectos",
      services: "Enfoque",
      stack: "Stack",
      contact: "Contacto",
      copyEmail: "Copiar email",
      copied: "Copiado",
      openMenu: "Abrir menú",
    },
    hero: {
      availability: "Disponible para trabajo remoto y proyectos freelance",
      roleLine: "Desarrollador Backend · Python, FastAPI, PostgreSQL y Kotlin",
      bio: "Mi foco principal es el backend con Python (FastAPI) y bases de datos SQL, aunque me adapto rápido a otros lenguajes según lo que pida el proyecto. No me dedico a frontend, pero me apoyo en herramientas de IA para armar interfaces funcionales cuando necesito entregar una app completa en producción.",
      ctaPrimary: "Ver proyectos",
      ctaSecondary: "Contactarme",
      ctaCv: "CV en PDF",
      ctaUpwork: "Upwork",
      profileLabels: {
        location: "Ubicación",
        focus: "Foco principal",
        focusValue: "APIs REST · SQL · Backend",
        languages: "Idiomas",
        languagesValue: "Español (nativo) · Inglés",
      },
      latestLabel: "Último proyecto en producción",
      latestAction: "Ver detalle",
    },
    services: {
      eyebrow: "Cómo trabajo",
      title: "Backend práctico, sin sobre-ingeniería",
      intro:
        "Prefiero soluciones directas que funcionen bien en producción antes que arquitecturas innecesariamente complejas. Trabajo con contratos claros (OpenAPI), tests automatizados y comunicación constante en español o inglés.",
      note: "Abierto a contratos freelance en Upwork y posiciones remotas Backend.",
      items: [
        {
          id: "apis",
          num: "01",
          title: "APIs REST y lógica de negocio",
          description:
            "Endpoints bien estructurados con validación estricta, manejo predecible de errores, documentación Swagger/OpenAPI y tests automatizados.",
          tags: ["Python", "FastAPI", "Kotlin", "TypeScript", "pytest"],
        },
        {
          id: "databases",
          num: "02",
          title: "Bases de datos y modelado SQL",
          description:
            "Diseño de esquemas relacionales, índices (incluyendo JSONB/GIN en PostgreSQL), vistas SQL y consultas limpias pensadas para los datos reales del negocio.",
          tags: ["PostgreSQL", "Supabase", "MySQL", "SQL Server", "SQLite"],
        },
        {
          id: "ai",
          num: "03",
          title: "Integraciones y entrega completa",
          description:
            "Integración con APIs externas y modelos de OpenAI, procesamiento de archivos (PDFs) y despliegues en producción. Si hace falta interfaz web para entregar el producto completo, la armo en React / Next.js apoyándome en herramientas de IA.",
          tags: ["OpenAI API", "React", "Next.js", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "Trabajo en producción",
      title: "Proyectos",
      subtitle:
        "Sistemas que diseñé y desplegué, con su arquitectura, decisiones técnicas y capturas.",
      viewAll: "Ver todos",
      viewCaseStudy: "Ver caso técnico",
      repo: "Código",
      demo: "Demo",
      privateBadge: "Producción privada",
      screenshotsCount: (n: number) => `${n} ${n === 1 ? "captura" : "capturas"}`,
      categories: {
        all: "Todos",
        backend: "Backend & API",
        fullstack: "Full-Stack",
        mobile: "Android & Kotlin",
      },
      archiveTitle: "Proyectos",
      archiveSubtitle:
        "Listado de aplicaciones y APIs que desarrollé. Podés filtrar por categoría o tecnología.",
      filterByTech: "Tecnología:",
      clearFilter: "Limpiar",
      emptyState: "No hay proyectos con ese filtro.",
      showingCount: (shown: number, total: number) => `${shown} / ${total}`,
    },
    caseStudy: {
      backToProjects: "Volver a proyectos",
      home: "Inicio",
      projects: "Proyectos",
      roleLabel: "Rol",
      yearLabel: "Año",
      categoryLabel: "Categoría",
      liveDemo: "Abrir demo",
      sourceCode: "Ver código en GitHub",
      privateNotice:
        "Sistema en producción real para cliente privado. Por seguridad y confidencialidad de la empresa, la URL de acceso y el repositorio no son públicos; todas las capturas usan datos ficticios.",
      galleryTitle: "Capturas de la aplicación",
      galleryHint: "Clic en la imagen para verla en pantalla completa",
      zoomLabel: "Ampliar",
      closeLightbox: "Cerrar",
      prevImage: "Anterior",
      nextImage: "Siguiente",
      problemTitle: "Contexto y problema",
      solutionTitle: "Qué construí",
      architectureTitle: "Arquitectura",
      decisionsTitle: "Decisiones técnicas y trade-offs",
      highlightsTitle: "Detalles de implementación",
      stackTitle: "Tecnologías usadas",
      moreProjectsTitle: "Otros proyectos",
      ctaTitle: "¿Necesitás ayuda con un proyecto o buscás un backend?",
      ctaSubtitle:
        "Escribime con el contexto de lo que estás armando y lo charlamos.",
      ctaButton: "Ir a contacto",
    },
    skills: {
      eyebrow: "Herramientas",
      title: "Stack técnico",
      subtitle:
        "Las tecnologías que uso en mis proyectos actuales y en mi flujo diario.",
      groups: {
        backend: "Backend y lenguajes",
        data: "Bases de datos y APIs",
        workflow: "Web y flujo de trabajo",
      },
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos",
      subtitle:
        "Si estás buscando un desarrollador backend para tu equipo o necesitás avanzar con un proyecto en Upwork, escribime directo por correo o LinkedIn.",
      copyEmailCta: "Copiar email",
      emailCopied: "Email copiado",
      sendEmailCta: "Enviar correo",
      responseBadge: "Argentina (GMT-3) · Remoto · ES / EN",
      upworkLabel: "Ver perfil en Upwork",
    },
    footer: {
      rights: "Valentín Carniel",
      builtWith: "Next.js · TypeScript",
    },
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      services: "Approach",
      stack: "Stack",
      contact: "Contact",
      copyEmail: "Copy email",
      copied: "Copied",
      openMenu: "Toggle menu",
    },
    hero: {
      availability: "Available for remote roles & freelance work",
      roleLine: "Backend Developer · Python, FastAPI, PostgreSQL & Kotlin",
      bio: "My main focus is backend development with Python (FastAPI) and SQL databases, while picking up other languages quickly when a project calls for it. I'm not a frontend specialist, so I lean on AI tooling to put together clean, functional UIs whenever I need to ship a full app to production.",
      ctaPrimary: "View projects",
      ctaSecondary: "Get in touch",
      ctaCv: "Resume PDF",
      ctaUpwork: "Upwork",
      profileLabels: {
        location: "Location",
        focus: "Main focus",
        focusValue: "REST APIs · SQL · Backend",
        languages: "Languages",
        languagesValue: "English · Spanish (native)",
      },
      latestLabel: "Latest in production",
      latestAction: "Read write-up",
    },
    services: {
      eyebrow: "How I work",
      title: "Pragmatic backend engineering",
      intro:
        "I favor straightforward, reliable systems over unnecessary complexity. I work with clear API contracts (OpenAPI), automated tests, and direct async communication in English or Spanish.",
      note: "Available for Upwork contracts and remote Backend roles.",
      items: [
        {
          id: "apis",
          num: "01",
          title: "REST APIs & business logic",
          description:
            "Well-structured endpoints with strict validation, predictable error handling, Swagger/OpenAPI docs, and automated test suites.",
          tags: ["Python", "FastAPI", "Kotlin", "TypeScript", "pytest"],
        },
        {
          id: "databases",
          num: "02",
          title: "Databases & SQL modeling",
          description:
            "Relational schema design, indexing (including JSONB/GIN in PostgreSQL), SQL views, and clean queries built around real domain data.",
          tags: ["PostgreSQL", "Supabase", "MySQL", "SQL Server", "SQLite"],
        },
        {
          id: "ai",
          num: "03",
          title: "Integrations & end-to-end delivery",
          description:
            "Third-party and OpenAI API integrations, file processing (PDF parsing), and production deploys. When a project needs a web UI to ship end to end, I build functional React / Next.js interfaces with the help of AI tooling.",
          tags: ["OpenAI API", "React", "Next.js", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "Production work",
      title: "Projects",
      subtitle:
        "Systems I designed and deployed, with their architecture, technical decisions, and screenshots.",
      viewAll: "View all",
      viewCaseStudy: "Read write-up",
      repo: "Code",
      demo: "Live",
      privateBadge: "Private production",
      screenshotsCount: (n: number) => `${n} ${n === 1 ? "screenshot" : "screenshots"}`,
      categories: {
        all: "All",
        backend: "Backend & API",
        fullstack: "Full-Stack",
        mobile: "Android & Kotlin",
      },
      archiveTitle: "Projects",
      archiveSubtitle:
        "Applications and APIs I've built. Filter by category or technology.",
      filterByTech: "Tech:",
      clearFilter: "Reset",
      emptyState: "No projects match that filter.",
      showingCount: (shown: number, total: number) => `${shown} / ${total}`,
    },
    caseStudy: {
      backToProjects: "Back to projects",
      home: "Home",
      projects: "Projects",
      roleLabel: "Role",
      yearLabel: "Year",
      categoryLabel: "Category",
      liveDemo: "Open live app",
      sourceCode: "View on GitHub",
      privateNotice:
        "Running in daily production for a private client. To protect business data and confidentiality, the live URL and repository are not public; all screenshots use fictional data.",
      galleryTitle: "Application screenshots",
      galleryHint: "Click any screenshot to inspect full screen",
      zoomLabel: "Expand",
      closeLightbox: "Close",
      prevImage: "Previous",
      nextImage: "Next",
      problemTitle: "Context & problem",
      solutionTitle: "What I built",
      architectureTitle: "Architecture",
      decisionsTitle: "Engineering decisions & trade-offs",
      highlightsTitle: "Implementation notes",
      stackTitle: "Tech stack",
      moreProjectsTitle: "Other projects",
      ctaTitle: "Hiring a backend engineer or need help with a project?",
      ctaSubtitle:
        "Send me a quick note about what you're building and we can talk through it.",
      ctaButton: "Go to contact",
    },
    skills: {
      eyebrow: "Tooling",
      title: "Technical stack",
      subtitle:
        "The technologies I use across my current projects and daily workflow.",
      groups: {
        backend: "Backend & languages",
        data: "Databases & APIs",
        workflow: "Web & dev workflow",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in touch",
      subtitle:
        "If you're hiring for a backend role or looking for help on an Upwork project, reach out directly via email or LinkedIn.",
      copyEmailCta: "Copy email",
      emailCopied: "Email copied",
      sendEmailCta: "Send email",
      responseBadge: "Argentina (GMT-3) · Remote · EN / ES",
      upworkLabel: "View Upwork profile",
    },
    footer: {
      rights: "Valentín Carniel",
      builtWith: "Next.js · TypeScript",
    },
  },
} as const

export type Translations = (typeof translations)[Language]
