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
  isPrivate?: boolean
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
    slug: "gestion-vehicular-qr",
    featured: true,
    isPrivate: true,
    year: "2026",
    category: "fullstack",
    title: "Gestión Vehicular & Stickers QR",
    role: {
      es: "Backend, Arquitectura & App Android",
      en: "Backend, Architecture & Android App",
    },
    tagline: {
      es: "Sistema operativo en producción diaria para un taller automotor: órdenes en tiempo real, stickers QR imprimibles, presupuestos PDF y app Android.",
      en: "Daily production workshop management system for an automotive repair business: real-time work orders, printable QR stickers, PDF quotes, and Android APK.",
    },
    shortDescription: {
      es: "Software privado en uso comercial diario (Web + APK Android) con aislamiento por sector técnico, fotos de inspección sin crashes OOM, stickers QR para el parabrisas y avisos automatizados por WhatsApp.",
      en: "Private commercial production software (Web + Android APK) featuring technician-sector isolation, OOM-safe in-app camera capture, printable windshield QR stickers, and automated WhatsApp updates.",
    },
    problem: {
      es: "Un taller especializado con distintos sectores (inyección diésel y electrónica) necesitaba digitalizar la recepción de vehículos, registrar fotos del estado de ingreso, aislar los trabajos de cada técnico y entregarle al cliente un comprobante trazable con QR y presupuesto claro sin exponer datos internos.",
      en: "A multi-sector automotive workshop (diesel injection & electronics) needed to digitize vehicle check-ins, capture inspection photos reliably on Android phones, isolate work orders per technician sector, and provide customers with scannable QR service stickers and clear PDF quotes.",
    },
    solution: {
      es: "Diseñé y desplegué una plataforma multiplataforma (Web + APK Android con Capacitor) sincronizada en tiempo real con Firebase Realtime Database y Firebase Hosting. Incluye 5 etapas de seguimiento por vehículo, cámara integrada en la app, generación de stickers QR imprimibles con cálculo automático de próximo service, presupuestos vectorizados en PDF y 5 plantillas de WhatsApp.",
      en: "Engineered and shipped a cross-platform Web + Capacitor Android app synced in real time via Firebase Realtime Database and Firebase Hosting. It covers 5-stage order tracking, an in-app camera capture workflow, printable windshield QR stickers with next-service mileage calculation, vectorized PDF quotes, and 5 structured WhatsApp notification templates.",
    },
    architecture: {
      es: "Aplicación React 19 + TypeScript + Tailwind empaquetada para Android con Capacitor 8 (Gradle) y servida en web mediante Firebase Hosting. La persistencia en tiempo real corre sobre Firebase Realtime Database con saneamiento recursivo de payloads (cleanForFirebase), normalización defensiva de arrays de imágenes y rutas públicas separadas por nivel de privacidad (/qr/:id sin precios vs. /ficha/:id y /presupuesto/:id).",
      en: "React 19 + TypeScript + Tailwind application packaged as an Android APK via Capacitor 8 (Gradle) and deployed to web on Firebase Hosting. Real-time persistence runs on Firebase Realtime Database with recursive payload sanitization (cleanForFirebase), defensive image-array normalization, and privacy-segmented public routes (/qr/:id without pricing vs. /ficha/:id and /presupuesto/:id).",
    },
    decisions: [
      {
        title: {
          es: "Doble ruta pública para proteger privacidad (/qr/:id vs /ficha/:id)",
          en: "Split public routes for street-level privacy (/qr/:id vs /ficha/:id)",
        },
        detail: {
          es: "Como el sticker QR pegado en el parabrisas puede escanearlo cualquier tercero en la calle, separé la ficha del QR (/qr/:id) para mostrar únicamente fotos, kilometraje, diagnóstico y repuestos instalados sin precios. El desglose financiero (/ficha/:id y PDF) solo se envía por WhatsApp al dueño.",
          en: "Because a windshield QR sticker can be scanned by anyone on the street, /qr/:id displays only inspection photos, mileage, diagnosis, and installed parts—zero pricing. Full financial breakdowns (/ficha/:id and PDF) are only shared directly with the vehicle owner via WhatsApp.",
        },
      },
      {
        title: {
          es: "Cámara in-app WebRTC + borrador anticaídas en Android",
          en: "In-app WebRTC camera + crash-proof draft persistence on Android",
        },
        detail: {
          es: "En celulares Motorola y Xiaomi con cámaras de 50–108MP, abrir la cámara externa disparaba el Low Memory Killer de Android y reiniciaba el WebView perdiendo el formulario. Lo resolví con un visor integrado vía getUserMedia, compresión Canvas a ~75KB y guardado síncrono del borrador de texto (<2KB) en localStorage antes de capturar.",
          en: "On Motorola/Xiaomi phones with 50–108MP cameras, launching the external camera app triggered Android's Low Memory Killer and wiped in-progress check-in forms. I built an embedded getUserMedia camera modal with Canvas compression (~75KB) and synchronous <2KB text draft backup in localStorage.",
        },
      },
      {
        title: {
          es: "Sanitización para Firebase RTDB y aislamiento estricto por sector",
          en: "Firebase RTDB sanitization & strict sector isolation",
        },
        detail: {
          es: "Implementé cleanForFirebase() para purgar propiedades undefined rechazadas por RTDB (como kilometraje de egreso aún vacío), normalización defensiva de arrays que RTDB devuelve como objetos indexados, y bloqueo por rol para que cada mecánico vea y cree órdenes solo de su sector.",
          en: "Built recursive cleanForFirebase() sanitization to strip undefined fields rejected by RTDB, defensive normalization for photo arrays returned as indexed objects, and role-level isolation so technicians only see and create orders for their own department.",
        },
      },
    ],
    highlights: {
      es: [
        "En uso comercial real todos los días; por seguridad y confidencialidad del negocio, la URL de producción, los datos y el repositorio se mantienen privados (capturas generadas con datos ficticios).",
        "Resolución inteligente de enlaces públicos al compartir por WhatsApp desde el APK Android, filtrando orígenes internos capacitor:// y localhost.",
        "Presupuestos vectorizados en PDF generados con jsPDF + AutoTable y vista A4 responsiva imprimible.",
        "Control nativo de Safe Areas e insets en Android 14/15 (WindowInsetsCompat en MainActivity.java) e iOS Safari.",
      ],
      en: [
        "Running in daily commercial production; to protect business data and privacy, production URLs, credentials, and source code remain private (all screenshots use fictional demo data).",
        "Public URL resolver for WhatsApp sharing from the Android APK, filtering out internal capacitor:// and localhost WebView origins.",
        "Vectorized PDF quote generation using jsPDF + AutoTable alongside a responsive A4 print view.",
        "Native Android 14/15 edge-to-edge Safe Area handling (WindowInsetsCompat in MainActivity.java) and iOS Safari insets.",
      ],
    },
    metrics: [
      {
        value: "Web + APK",
        label: { es: "Capacitor 8 Android", en: "Capacitor 8 Android" },
      },
      {
        value: "Firebase",
        label: { es: "RTDB + Hosting en vivo", en: "RTDB + Live Hosting" },
      },
      {
        value: "Privado",
        label: { es: "Uso comercial diario", en: "Daily commercial use" },
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "Capacitor",
      "Android",
      "Firebase RTDB",
      "Firebase Hosting",
      "Tailwind CSS",
      "jsPDF",
      "QRCode",
    ],
    coverImage: "/projects/gestion-vehicular/dashboard.png",
    screenshots: [
      {
        src: "/projects/gestion-vehicular/dashboard.png",
        alt: {
          es: "Tablero de órdenes de trabajo de Gestión Vehicular con datos ficticios",
          en: "Workshop work-orders dashboard with sanitized demo data",
        },
        caption: {
          es: "Tablero operativo con patentes Mercosur, barra de progreso en 5 etapas, aislamiento por sector y accesos rápidos a Sticker QR, WhatsApp y PDF. (Capturas sanitizadas con datos ficticios).",
          en: "Operational board with license plates, 5-stage progress bars, sector isolation, and quick actions for QR Sticker, WhatsApp, and PDF. (Sanitized demo data).",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/gestion-vehicular/sticker-qr.png",
        alt: {
          es: "Generador de sticker imprimible de parabrisas con código QR",
          en: "Printable windshield QR service sticker generator",
        },
        caption: {
          es: "Generador de sticker físico para el parabrisas con cálculo automático del próximo kilometraje de service y código QR enlazado a la vista pública sin precios.",
          en: "Printable windshield sticker generator with automatic next-service mileage calculation and QR linked to the price-free public inspection view.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/gestion-vehicular/qr-mobile.png",
        alt: {
          es: "Vista móvil pública al escanear el código QR del vehículo",
          en: "Public mobile view when scanning the vehicle QR sticker",
        },
        caption: {
          es: "Ficha digital móvil (/qr/:id) accesible desde cualquier celular sin instalar app: kilometraje, motivo de ingreso, diagnóstico, repuestos instalados y fotos sin exponer montos.",
          en: "Mobile digital record (/qr/:id) accessible with no app install: mileage, intake reason, technical diagnosis, installed parts, and photos without exposing pricing.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/gestion-vehicular/architecture.png",
        alt: {
          es: "Arquitectura técnica de Gestión Vehicular con Capacitor, Firebase RTDB y rutas QR",
          en: "Technical architecture diagram with Capacitor, Firebase RTDB, and QR routing",
        },
        caption: {
          es: "Resumen arquitectónico: app Android + Web, sincronización con Firebase RTDB, rutas segmentadas por privacidad y problemas reales de producción resueltos.",
          en: "Architecture overview: Android + Web client, Firebase RTDB sync, privacy-segmented routes, and real production edge cases solved.",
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
