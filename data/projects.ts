export type Language = "es" | "en"

export type LocalizedText = {
  es: string
  en: string
}

export type ProjectCategory = "backend" | "fullstack" | "mobile"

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
    category: "backend",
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
    slug: "stock-llaves-qr",
    featured: true,
    isPrivate: true,
    year: "2026",
    category: "mobile",
    title: "Gestión de Stock & Etiquetas QR",
    role: {
      es: "Kotlin / Android & Firebase Sync",
      en: "Kotlin / Android & Firebase Sync",
    },
    tagline: {
      es: "App Android nativa en Kotlin y Jetpack Compose desplegada en producción con Firebase, descargable como APK (lista para Google Play Store), con foto individual por llave, escáner QR y pedidos al proveedor.",
      en: "Native Kotlin & Jetpack Compose Android app deployed in production with Firebase, distributable as an APK (Google Play Store ready), featuring per-key photography, live QR scanning, and supplier orders.",
    },
    shortDescription: {
      es: "App Android nativa en producción (v2.7) conectada a Firebase y descargable como APK (lista para Play Store): cada llave, placa y contactor tiene su propia foto sincronizada, búsqueda por SKU/chip/OEM, escáner QR (CameraX + ML Kit) y pedidos por WhatsApp/PDF.",
      en: "Production native Android app (v2.7) backed by Firebase and packaged as an installable APK (Play Store ready): individual synced photos for every key/part, SKU/chip/OEM search, CameraX + ML Kit QR scanner, and WhatsApp/PDF restock orders.",
    },
    problem: {
      es: "Controlar cientos de carcasas, llaves con chip, placas de telemando y contactores en bolsitas y cajas físicas generaba faltantes imprevistos, confusiones visuales entre modelos muy parecidos y pedidos manuales lentos al proveedor.",
      en: "Managing hundreds of key shells, transponder keys, remote boards, and ignition switches across physical bins caused unexpected stockouts, visual mix-ups between similar key models, and slow manual supplier ordering.",
    },
    solution: {
      es: "Desarrollé una app Android nativa en Kotlin + Jetpack Compose (Material 3) compilada como APK instalable (lista para publicar en Google Play Store) y desplegada en producción con Firebase. Cada llave y repuesto guarda su propia fotografía sincronizada en la nube, opera offline-first sobre SQLite y genera etiquetas QR físicas para escanear y ajustar stock en un toque.",
      en: "Built a native Kotlin + Jetpack Compose (Material 3) Android app packaged as an installable APK (ready for Google Play Store release) and deployed in production with Firebase. Every key and part stores its own cloud-synced photo, runs offline-first on SQLite, and prints physical QR labels for instant scan-to-adjust stock tracking.",
    },
    architecture: {
      es: "App Android nativa en Kotlin (SDK 24–35) con Jetpack Compose, Navigation Compose y Coil para carga optimizada de la fotografía de cada llave/repuesto. Combina SQLite local (offline-first) con sincronización en producción sobre Firebase mediante OkHttp 4 + Gson (incluyendo imágenes en Base64/URI), CameraX 1.4 + ML Kit para escaneo QR y ZXing + AndroidX PrintHelper para etiquetas físicas.",
      en: "Native Kotlin Android app (SDK 24–35) with Jetpack Compose, Navigation Compose, and Coil for fast photo rendering on every key and part. Pairs local offline-first SQLite with production Firebase cloud sync via OkHttp 4 + Gson (including synced images), CameraX 1.4 + ML Kit live QR scanning, and ZXing + AndroidX PrintHelper physical labels.",
    },
    decisions: [
      {
        title: {
          es: "Offline-first en SQLite + sincronización en producción con Firebase",
          en: "Offline-first SQLite + production Firebase cloud sync",
        },
        detail: {
          es: "El inventario tiene que responder en milisegundos incluso si falla el Wi-Fi del depósito. Toda lectura y movimiento impacta primero en SQLite local y sincroniza productos, fotografías individuales y movimientos entre todos los celulares mediante Firebase, con sanitización defensiva del modelo (Product.sanitized).",
          en: "Inventory lookups must respond instantly even when workshop Wi-Fi drops. Every read and update writes locally to SQLite first and syncs products, individual photos, and stock movements across phones via Firebase, backed by defensive model sanitization (Product.sanitized).",
        },
      },
      {
        title: {
          es: "Foto individual por llave/repuesto y dominio adaptativo (u. vs paq.)",
          en: "Per-key photography & adaptive domain model (units vs packs)",
        },
        detail: {
          es: "Cada llave, placa o contactor almacena su propia foto (visible en tarjetas, ficha técnica y pedidos al proveedor por WhatsApp), eliminando errores al identificar carcasas o fichas similares. Además, la UI adapta campos y unidades dinámicamente por sección: Llaves (u.), Placas (paq.) y Contactores (u.).",
          en: "Every key, board, or ignition switch stores its own photo (shown across catalog cards, detail views, and WhatsApp supplier orders), preventing look-alike part mistakes. Forms and units also adapt per section: Keys (units), Boards (packs), and Ignition Switches (units).",
        },
      },
      {
        title: {
          es: "APK nativo listo para Play Store + escaneo QR con CameraX y ML Kit",
          en: "Play Store-ready native APK + CameraX & ML Kit QR scanning",
        },
        detail: {
          es: "La app se distribuye como APK instalable con actualizaciones in-place sin perder fotos ni historial (y arquitectura Android nativa lista para subir a Google Play Store). Cada bolsa física lleva su etiqueta QR generada con ZXing para sumar o descontar stock al instante.",
          en: "Distributed as an installable Android APK supporting seamless in-place updates without losing photos or history (and structured natively for Google Play Store publication). Each physical bag carries a ZXing QR label for one-tap scan-to-adjust inventory.",
        },
      },
    ],
    highlights: {
      es: [
        "Desplegada en producción con Firebase y en uso comercial diario (v2.7); por seguridad y confidencialidad del negocio, la base real y el APK/repositorio se mantienen privados (capturas generadas con datos ficticios).",
        "Distribuible como APK Android instalable y preparada arquitectónicamente para publicación en Google Play Store.",
        "Fotografía individual para cada llave, placa y contactor (renderizada con Coil y sincronizada en la nube entre dispositivos, e incluida al enviar pedidos al proveedor por WhatsApp).",
        "Escáner QR en vivo con CameraX 1.4 + ML Kit, etiquetas físicas con ZXing + AndroidX PrintHelper e historial auditable de movimientos (StockMovement) + reporte PDF de stock mínimo.",
      ],
      en: [
        "Deployed in production with Firebase and used daily in commercial operations (v2.7); to protect business data, live sync endpoints and source code remain private (screenshots use fictional data).",
        "Distributable as an installable Android APK and structured natively for publication on the Google Play Store.",
        "Individual product photo for every key, remote board, and ignition switch—loaded with Coil, synced across devices in the cloud, and attached automatically to WhatsApp supplier orders.",
        "Live CameraX 1.4 + ML Kit QR scanner, ZXing + AndroidX PrintHelper bag/box labels, auditable StockMovement history, and low-stock PDF replenishment reports.",
      ],
    },
    metrics: [
      {
        value: "APK · Play Ready",
        label: { es: "Kotlin + Compose v2.7", en: "Kotlin + Compose v2.7" },
      },
      {
        value: "Firebase + SQLite",
        label: { es: "En producción · Sync", en: "Production · Cloud Sync" },
      },
      {
        value: "QR + Fotos",
        label: { es: "Foto por llave y ML Kit", en: "Per-key photo & ML Kit" },
      },
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Android",
      "Firebase",
      "SQLite",
      "CameraX",
      "ML Kit",
      "ZXing QR",
      "OkHttp",
    ],
    coverImage: "/projects/stock-llaves-qr/catalog.png",
    screenshots: [
      {
        src: "/projects/stock-llaves-qr/catalog.png",
        alt: {
          es: "Catálogo de stock con foto individual por llave y ficha de repuesto en app Kotlin Jetpack Compose",
          en: "Inventory catalog with individual key photos and part detail screen in Kotlin Jetpack Compose app",
        },
        caption: {
          es: "Catálogo multicategoría (Llaves, Placas, Contactores) con foto individual por artículo sincronizada en Firebase, búsqueda por SKU/marca/chip/OEM y ajuste rápido +/-. (Datos ficticios).",
          en: "Multi-section catalog (Keys, Boards, Ignition Switches) with Firebase-synced photos on every item, SKU/brand/chip/OEM search, and quick +/- stock controls. (Fictional data).",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/stock-llaves-qr/qr-scanner.png",
        alt: {
          es: "Escáner QR en vivo con CameraX y ML Kit junto a etiquetas imprimibles ZXing",
          en: "Live CameraX + ML Kit QR scanner and printable ZXing storage labels",
        },
        caption: {
          es: "Escáner QR con CameraX + ML Kit para registrar salidas/ingresos en 1 toque y etiquetas físicas generadas con ZXing + Android PrintHelper.",
          en: "CameraX + ML Kit QR scanner for one-tap stock adjustments alongside physical bag/box labels generated with ZXing + Android PrintHelper.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/stock-llaves-qr/low-stock.png",
        alt: {
          es: "Módulo de alertas de stock mínimo y pedidos al proveedor por WhatsApp y PDF",
          en: "Low-stock alert screen and WhatsApp/PDF supplier replenishment order",
        },
        caption: {
          es: "Alertas de stock mínimo con cantidades sugeridas por unidad/paquete y exportación directa del pedido en PDF o WhatsApp adjuntando la foto de cada llave/repuesto.",
          en: "Low-stock alerts with unit/pack reorder quantities and one-tap export to PDF or WhatsApp attaching each key/part photo.",
        },
        aspect: "desktop",
      },
      {
        src: "/projects/stock-llaves-qr/architecture.png",
        alt: {
          es: "Arquitectura Android nativa en Kotlin, Jetpack Compose, SQLite y Firebase en producción",
          en: "Native Android architecture with Kotlin, Jetpack Compose, SQLite, and production Firebase",
        },
        caption: {
          es: "Arquitectura offline-first desplegada en producción con Firebase, distribuible como APK y lista para Play Store.",
          en: "Offline-first architecture deployed in production with Firebase, distributable as an APK and Play Store ready.",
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
