export type Language = "es" | "en"

export type LocalizedText = {
  es: string
  en: string
}

export type ProjectCategory = "backend" | "fullstack" | "ai"

export type ProjectScreenshot = {
  src: string
  alt: LocalizedText
  caption: LocalizedText
  aspect?: "desktop" | "mobile"
}

export type ProjectMetric = {
  value: string
  label: LocalizedText
}

export type EngineeringDecision = {
  title: LocalizedText
  detail: LocalizedText
}

export type Project = {
  slug: string
  featured: boolean
  year: string
  category: ProjectCategory
  title: string
  role: LocalizedText
  tagline: LocalizedText
  shortDescription: LocalizedText
  problem: LocalizedText
  solution: LocalizedText
  architecture: LocalizedText
  decisions?: EngineeringDecision[]
  highlights: {
    es: string[]
    en: string[]
  }
  metrics: ProjectMetric[]
  stack: string[]
  repoLink?: string
  demoLink?: string
  coverImage: string
  screenshots: ProjectScreenshot[]
}

/**
 * Para agregar un nuevo proyecto en el futuro:
 * 1. Guardá tus screenshots en /public/projects/<slug>/ (ej. cover.png, screen-1.png)
 * 2. Agregá un nuevo objeto al array `projects` siguiendo esta estructura.
 * Se generará automáticamente su card en Home, en /proyectos y su página /proyectos/<slug>.
 */
export const projects: Project[] = [
  {
    slug: "aplicocv",
    featured: true,
    year: "2026",
    category: "fullstack",
    title: "AplicoCV",
    role: {
      es: "Backend & Full-Stack",
      en: "Backend & Full-Stack",
    },
    tagline: {
      es: "Analizador de compatibilidad ATS y tablero Kanban de postulaciones IT hecho con Python, FastAPI y PostgreSQL.",
      en: "ATS resume matcher and IT job application Kanban tracker built with Python, FastAPI, and PostgreSQL.",
    },
    shortDescription: {
      es: "Aplicación en producción que parsea CVs en PDF, los compara contra ofertas IT (+200 skills y sinónimos ES/EN) y permite seguir postulaciones en un tablero Kanban con métricas.",
      en: "Production app that parses PDF resumes, scores them against IT job descriptions (200+ skills with ES/EN synonyms), and tracks applications on a Kanban board with live metrics.",
    },
    problem: {
      es: "Al buscar trabajo en sistemas es difícil saber por qué un CV no pasa los filtros iniciales (ATS) y terminar llevando las postulaciones en planillas sueltas hace que se pierda visibilidad de en qué etapa se frenan los procesos.",
      en: "When applying to software roles, it's hard to see why a resume gets filtered out by ATS checks, and tracking applications in spreadsheets hides where interviews drop off.",
    },
    solution: {
      es: "Armé un analizador en Python que extrae el texto del PDF, detecta más de 200 skills con sinónimos en español e inglés, separa requisitos obligatorios de deseables y calcula un porcentaje de compatibilidad. A eso le sumé un tablero Kanban y un dashboard de métricas con acceso directo sin registro.",
      en: "Built a Python analyzer that extracts text from PDFs, matches 200+ skills with ES/EN synonyms, splits required vs. nice-to-have criteria, and returns a concrete match score—paired with a Kanban tracker and analytics dashboard that work immediately without signup.",
    },
    architecture: {
      es: "Backend en Python 3.12 + FastAPI desplegado como funciones serverless en Vercel (/api/*), usando Pydantic v2, SQLAlchemy 2 y psycopg v3 contra PostgreSQL en Supabase. La base usa columnas JSONB con índice GIN, triggers, vistas SQL para estadísticas y políticas RLS. El cliente está hecho en React 19 + TypeScript + Vite y cuenta con CI en GitHub Actions (pytest, ruff, oxlint y tsc).",
      en: "Python 3.12 + FastAPI backend deployed as Vercel serverless functions (/api/*) using Pydantic v2, SQLAlchemy 2, and psycopg v3 against PostgreSQL on Supabase. The database uses JSONB + GIN indexing, triggers, SQL views for analytics, and RLS policies. Frontend built in React 19 + TypeScript + Vite with GitHub Actions CI (pytest, ruff, oxlint, tsc).",
    },
    decisions: [
      {
        title: {
          es: "Acceso sin login usando X-Workspace-Id",
          en: "Zero-login workspaces via X-Workspace-Id",
        },
        detail: {
          es: "En lugar de poner una pantalla de registro que frena a quien quiere probar la app, cada visitante recibe un workspace aislado en PostgreSQL por header con 11 postulaciones y un CV precargados (y botones para resetear o empezar de cero).",
          en: "Instead of putting a signup wall in front of visitors, each user automatically gets an isolated PostgreSQL workspace keyed by header with 11 seeded applications and a sample resume—plus one-click reset or clear.",
        },
      },
      {
        title: {
          es: "Matching preciso sin falsos positivos",
          en: "Accurate skill matching without false positives",
        },
        detail: {
          es: "Un buscador simple de texto confunde Java con JavaScript o React con React Native. Implementé límites de palabra, agrupación de alternativas ('Django o FastAPI'), sinónimos ES/EN y reglas case-sensitive para términos cortos como Go, C, R o SOLID.",
          en: "Naive substring matching confuses Java with JavaScript or React with React Native. I used strict word boundaries, alternative grouping ('Django or FastAPI'), ES/EN synonyms, and case-sensitive rules for short tokens like Go, C, R, and SOLID.",
        },
      },
      {
        title: {
          es: "JSONB + índice GIN y vistas SQL en PostgreSQL",
          en: "JSONB + GIN indexing and SQL views in PostgreSQL",
        },
        detail: {
          es: "Combiné tablas relacionales para las postulaciones con JSONB indexado (GIN) para las skills detectadas y resultados del análisis, resolviendo el embudo y el top de skills directamente con consultas limpias en /api/stats.",
          en: "Combined relational tables for applications with GIN-indexed JSONB for extracted skills and analysis payloads, keeping /api/stats funnel and top-skill queries fast and straightforward.",
        },
      },
    ],
    highlights: {
      es: [
        "Validación real de PDFs con pypdf: controla tamaño máximo, archivos cifrados y detecta PDFs escaneados sin texto seleccionable.",
        "Documentación interactiva OpenAPI disponible directamente en /api/docs.",
        "Tablero Kanban con drag & drop (@dnd-kit) en 6 etapas sincronizado con POST /api/applications/{id}/move.",
        "Tests automatizados en backend con pytest y checks de calidad en cada push con ruff, oxlint y tsc.",
      ],
      en: [
        "Defensive PDF parsing with pypdf: enforces file size limits, rejects encrypted files, and flags scanned PDFs without selectable text.",
        "Interactive OpenAPI documentation exposed directly at /api/docs.",
        "6-stage drag-and-drop Kanban board (@dnd-kit) persisted via POST /api/applications/{id}/move.",
        "Automated backend tests with pytest and CI quality checks on every push via ruff, oxlint, and tsc.",
      ],
    },
    metrics: [
      {
        value: "+200 skills",
        label: { es: "Diccionario ATS ES/EN", en: "ES/EN ATS dictionary" },
      },
      {
        value: "FastAPI + PG",
        label: { es: "Vercel + Supabase", en: "Vercel + Supabase" },
      },
      {
        value: "CI / pytest",
        label: { es: "Tests y lint automático", en: "Automated tests & lint" },
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "SQLAlchemy",
      "Pydantic",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "API REST",
    ],
    repoLink: "https://github.com/ValentinCarniel/aplicocv",
    demoLink: "https://aplicocv.vercel.app/",
    coverImage: "/projects/aplicocv/landing.png",
    screenshots: [
      {
        src: "/projects/aplicocv/landing.png",
        alt: {
          es: "Pantalla principal de AplicoCV y analizador ATS de CVs",
          en: "AplicoCV landing page and ATS resume analyzer",
        },
        caption: {
          es: "Pantalla inicial y analizador ATS: subida de CV en PDF o texto plano sin registro previo.",
          en: "Landing & ATS analyzer: PDF upload or plain text comparison with zero signup.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/aplicocv/analysis.png",
        alt: {
          es: "Resultados detallados del análisis de compatibilidad ATS en AplicoCV",
          en: "Detailed ATS compatibility analysis results in AplicoCV",
        },
        caption: {
          es: "Resultado del análisis: porcentaje de compatibilidad, requisitos obligatorios vs. deseables, cobertura por categoría y estimación de seniority.",
          en: "Analysis output: compatibility score, required vs. nice-to-have skills, category coverage, and seniority estimate.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/aplicocv/board.png",
        alt: {
          es: "Tablero Kanban drag and drop de postulaciones en AplicoCV",
          en: "Drag-and-drop Kanban job tracker board in AplicoCV",
        },
        caption: {
          es: "Tablero Kanban drag & drop (@dnd-kit) en 6 etapas con porcentaje de match, rango salarial y persistencia en PostgreSQL.",
          en: "6-stage drag-and-drop Kanban board (@dnd-kit) with match score, salary range, and PostgreSQL persistence.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/aplicocv/dashboard.png",
        alt: {
          es: "Dashboard de métricas de búsqueda laboral en AplicoCV",
          en: "Job search analytics dashboard in AplicoCV",
        },
        caption: {
          es: "Dashboard alimentado por /api/stats: tasa de respuesta, match promedio, embudo de conversión y actividad semanal.",
          en: "Dashboard powered by /api/stats: response rate, average match, conversion funnel, and weekly activity.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/aplicocv/resumes.png",
        alt: {
          es: "Gestión de versiones de CV y extracción automática de skills en AplicoCV",
          en: "Resume library and automated skill extraction in AplicoCV",
        },
        caption: {
          es: "Sección Mis CVs: carga de archivos PDF con pypdf, experiencia estimada y listado de skills extraídas.",
          en: "My Resumes view: PDF ingestion with pypdf, estimated experience, and extracted skills.",
        },
        aspect: "desktop",
      },
    ],
  },
  {
    slug: "tutorias-app",
    featured: true,
    year: "2025",
    category: "fullstack",
    title: "Tutorías App",
    role: {
      es: "Backend & Full-Stack",
      en: "Backend & Full-Stack",
    },
    tagline: {
      es: "Aplicación web para organizar tutorías, usuarios y reservas de sesiones.",
      en: "Web app for coordinating tutoring sessions, user roles, and bookings.",
    },
    shortDescription: {
      es: "Sistema web de gestión de tutorías con control de usuarios, agenda de sesiones y seguimiento de estado.",
      en: "Tutoring management web app with user roles, session scheduling, and status tracking.",
    },
    problem: {
      es: "Coordinar tutorías por mensajes sueltos o planillas suele generar choques de horarios y pérdida del historial de cada alumno.",
      en: "Coordinating tutoring over scattered messages or spreadsheets easily causes double bookings and lost session history.",
    },
    solution: {
      es: "Modelé las entidades principales (usuarios, tutores y sesiones) con estados claros y endpoints REST para crear, editar y validar horarios desde una sola interfaz.",
      en: "Modeled core domain entities (users, tutors, and sessions) with clear statuses and REST endpoints to create, update, and validate bookings in one place.",
    },
    architecture: {
      es: "Separación entre lógica de negocio, rutas REST y base de datos relacional, desplegado en Vercel.",
      en: "Clean split between business logic, REST routes, and relational storage, deployed on Vercel.",
    },
    highlights: {
      es: [
        "Separación de roles entre tutores y estudiantes.",
        "Creación, edición y seguimiento de estado de cada sesión.",
        "Validaciones consistentes en las operaciones CRUD.",
        "Demo online desplegada en Vercel.",
      ],
      en: [
        "Role separation between tutors and students.",
        "Session creation, updates, and lifecycle status tracking.",
        "Consistent validation across CRUD operations.",
        "Live demo hosted on Vercel.",
      ],
    },
    metrics: [
      {
        value: "CRUD + Auth",
        label: { es: "Usuarios y roles", en: "Users & roles" },
      },
      {
        value: "REST",
        label: { es: "API estructurada", en: "Structured API" },
      },
      {
        value: "Live",
        label: { es: "Online en Vercel", en: "Live on Vercel" },
      },
    ],
    stack: ["JavaScript", "TypeScript", "API REST", "SQL", "Vercel"],
    repoLink: "https://github.com/ValentinCarniel/Tutorias_app",
    demoLink: "https://tutorias-app-demo.vercel.app",
    coverImage: "/projects/tutorias-app/cover.svg",
    screenshots: [
      {
        src: "/projects/tutorias-app/cover.svg",
        alt: {
          es: "Vista previa de Tutorías App",
          en: "Tutorías App preview",
        },
        caption: {
          es: "Vista general del panel de gestión de sesiones y tutores.",
          en: "Overview of session and tutor management.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/tutorias-app/sessions.svg",
        alt: {
          es: "Flujo de entidades y endpoints de Tutorías App",
          en: "Entity and endpoint flow for Tutorías App",
        },
        caption: {
          es: "Esquema de entidades y contratos REST del sistema.",
          en: "Core domain entities and REST API contracts.",
        },
        aspect: "desktop",
      },
    ],
  },
  {
    slug: "chatbot-ai",
    featured: true,
    year: "2025",
    category: "ai",
    title: "Chatbot AI",
    role: {
      es: "Backend & Integración IA",
      en: "Backend & AI Integration",
    },
    tagline: {
      es: "Asistente conversacional conectado a OpenAI GPT a través de un backend intermedio en FastAPI.",
      en: "Conversational assistant connected to OpenAI GPT via a FastAPI backend proxy.",
    },
    shortDescription: {
      es: "Backend proxy en Python/FastAPI para consumir la API de OpenAI de forma segura sin exponer credenciales en el navegador, junto a un chat web.",
      en: "Python/FastAPI backend proxy for calling the OpenAI API safely without exposing keys in the browser, paired with a web chat interface.",
    },
    problem: {
      es: "Llamar a la API de OpenAI directamente desde el navegador expone la API key y no permite controlar prompts de sistema ni errores de forma centralizada.",
      en: "Calling OpenAI directly from client-side code leaks API keys and prevents centralized system prompts or error handling.",
    },
    solution: {
      es: "Armé una capa intermedia en FastAPI que guarda las credenciales en variables de entorno, maneja el contexto de la conversación y devuelve respuestas limpias al cliente web.",
      en: "Built a FastAPI middleware layer that keeps secrets in server environment variables, manages conversation context, and returns clean responses to the web client.",
    },
    architecture: {
      es: "Proxy REST en Python/FastAPI con manejo de secretos vía .env y frontend liviano desplegado en GitHub Pages.",
      en: "Python/FastAPI REST proxy with environment-based secrets and a lightweight frontend deployed on GitHub Pages.",
    },
    highlights: {
      es: [
        "API key de OpenAI resguardada únicamente del lado del servidor.",
        "Manejo de historial conversacional y prompts de sistema desde el backend.",
        "Control de errores y estados de carga en la interfaz de chat.",
      ],
      en: [
        "OpenAI API key kept strictly server-side.",
        "Conversation history and system prompts managed from the backend.",
        "Graceful loading and error states in the chat UI.",
      ],
    },
    metrics: [
      {
        value: "FastAPI",
        label: { es: "Proxy seguro", en: "Secure proxy" },
      },
      {
        value: "OpenAI",
        label: { es: "Integración GPT", en: "GPT integration" },
      },
      {
        value: "Live",
        label: { es: "Demo publicada", en: "Live demo" },
      },
    ],
    stack: ["Python", "FastAPI", "OpenAI", "API REST", "JavaScript"],
    repoLink: "https://github.com/ValentinCarniel/Chatbot-Ai",
    demoLink: "https://ValentinCarniel.github.io/Chatbot-Ai/",
    coverImage: "/projects/chatbot-ai/cover.svg",
    screenshots: [
      {
        src: "/projects/chatbot-ai/cover.svg",
        alt: {
          es: "Interfaz de Chatbot AI",
          en: "Chatbot AI interface",
        },
        caption: {
          es: "Vista de chat conectada al endpoint backend en FastAPI.",
          en: "Chat UI connected to the FastAPI backend endpoint.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/chatbot-ai/pipeline.svg",
        alt: {
          es: "Flujo de arquitectura entre frontend, FastAPI y OpenAI",
          en: "Architecture flow between frontend, FastAPI, and OpenAI",
        },
        caption: {
          es: "Flujo del proxy backend para proteger credenciales y controlar prompts.",
          en: "Backend proxy flow protecting credentials and orchestrating prompts.",
        },
        aspect: "desktop",
      },
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured)
}
