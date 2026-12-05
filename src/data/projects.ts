import type { ImageMetadata } from 'astro';
import type { Lang, Text } from '../i18n/ui';
import albaPoster from '../assets/projects/alba-poster.png';
import elRocioLogin from '../assets/projects/el-rocio-login.png';
import kioskoLogin from '../assets/projects/kiosko-login.png';
import ripleyPipeline from '../assets/projects/ripley-pipeline.png';
import cauceDashboard from '../assets/projects/cauce-dashboard.png';

/**
 * Imagen o video de la VISTA PREVIA. `private` muestra un aviso en lugar de capturas.
 * `noteIcon` acompaña a la nota (por defecto 🔒, pensado para avisos de privacidad).
 */
export type ProjectMedia =
  | { type: 'image'; src: ImageMetadata; alt: Text; note?: Text; noteIcon?: string }
  /** `src` es una ruta de public/; el póster se ve mientras carga y con movimiento reducido */
  | { type: 'video'; src: string; poster: ImageMetadata; alt: Text; note?: Text; noteIcon?: string }
  | { type: 'private'; note: Text };

/** Aviso para los proyectos con datos de clientes */
const loginOnly: Text = {
  es: 'Los datos son privados del cliente: solo se muestra el inicio de sesión.',
  en: "The data is the client's and private: only the sign-in screen is shown.",
};

export interface Project {
  slug: string;
  title: Text;
  /** Frase corta que aparece bajo el título */
  tagline: Text;
  /** Tipo de proyecto: proyecto real, académico, personal… */
  kind: Text;
  /** Rol / qué hice */
  role?: Text;
  description: Text;
  highlights: Text[];
  stack: Text[];
  /** URL del repo. Se omite cuando el repo es privado (`privateRepo`). */
  repo?: string;
  /** Texto del enlace al repo (por si es una rama concreta) */
  repoLabel?: Text;
  /** El código está en un repo privado: se muestra un candado en vez del enlace */
  privateRepo?: boolean;
  /** Proyecto todavía en desarrollo */
  inProgress?: boolean;
  demo?: string;
  /** Dificultad del 1 al 5 (decorativo) */
  difficulty: number;
  /** Icono pixel (emoji) */
  icon: string;
  featured?: boolean;
  /** Captura, video o aviso de privacidad (solo en BOSS LEVELS) */
  media?: ProjectMedia;
}

/** Devuelve el texto en el idioma pedido. Un string simple es igual en ambos idiomas. */
export const tr = (t: Text, lang: Lang): string => (typeof t === 'string' ? t : t[lang]);

export const projects: Project[] = [
  // ───────────── BOSS LEVELS (destacados) ─────────────
  {
    slug: 'el-rocio',
    title: { es: 'El Rocío · Predictor de Riego', en: 'El Rocío · Irrigation Planner' },
    tagline: {
      es: 'Machine learning que decide cuánta agua necesita un campo de paltos.',
      en: 'Machine learning that decides how much water an avocado farm needs.',
    },
    kind: { es: 'Proyecto real · Hackathon', en: 'Real-world project · Hackathon' },
    role: { es: 'Desarrollo full-stack y ML', en: 'Full-stack and ML development' },
    description: {
      es: 'Aplicación web para el Grupo El Rocío (AvoPeru y Talsa). Un modelo entrenado con el historial de riego y con datos de clima y de sensores de suelo y planta, obtenidos de las APIs de WeatherLink y Phytech, propone cada día el número de ciclos, los m³/ha, la duración y el horario por turno. El encargado revisa y publica el plan, el programador lo confirma en campo y el subgerente puede pedir correcciones.',
      en: 'Web app for Grupo El Rocío (AvoPeru and Talsa). A model trained on irrigation history plus weather, soil and plant sensor data from the WeatherLink and Phytech APIs proposes, every day, the number of cycles, m³/ha, duration and schedule for each shift. The field manager reviews and publishes the plan, the operator confirms it in the field and the deputy manager can request changes.',
    },
    highlights: [
      {
        es: 'Modelos con XGBoost, LightGBM y CatBoost, cargados con verificación sha256',
        en: 'XGBoost, LightGBM and CatBoost models, loaded with sha256 verification',
      },
      {
        es: 'Ingesta diaria automática desde las APIs de WeatherLink y Phytech',
        en: 'Automatic daily ingestion from the WeatherLink and Phytech APIs',
      },
      {
        es: 'Flujo por roles con versiones, auditoría, correos y exportación a PDF y Excel',
        en: 'Role-based workflow with versioning, audit log, emails and PDF/Excel export',
      },
      {
        es: 'Seguridad: argon2id, JWT, RLS en PostgreSQL y cabeceras de seguridad',
        en: 'Security: argon2id, JWT, PostgreSQL RLS and security headers',
      },
      {
        es: 'Desplegado en Vercel + Render + Supabase; instalable como PWA',
        en: 'Deployed on Vercel + Render + Supabase; installable as a PWA',
      },
    ],
    stack: ['FastAPI', 'SQLAlchemy 2', 'Alembic', 'PostgreSQL', 'Supabase', 'XGBoost', 'LightGBM', 'CatBoost', 'React 19', 'TypeScript', 'Tailwind', 'ECharts', 'APScheduler'],
    repo: 'https://github.com/Fabrix265/ElRocio-PredictorDeRiego',
    difficulty: 5,
    icon: '🥑',
    featured: true,
    media: {
      type: 'image',
      src: elRocioLogin,
      alt: {
        es: 'Pantalla de inicio de sesión de iTAL, la app de riego del Grupo El Rocío',
        en: 'Sign-in screen of iTAL, the Grupo El Rocío irrigation app',
      },
      note: {
        es: 'Los datos son privados de la empresa: solo se muestra el inicio de sesión.',
        en: "The data is the company's and private: only the sign-in screen is shown.",
      },
    },
  },
  {
    slug: 'kiosko',
    title: 'Project K.I.O.S.K.O',
    tagline: {
      es: 'Sistema de ventas e inventario con arquitectura hexagonal.',
      en: 'Sales and inventory system with hexagonal architecture.',
    },
    kind: { es: 'Cliente real · Equipo de 4', en: 'Real client · Team of 4' },
    role: {
      es: 'Responsable del Módulo D: documentos, reportes, notificaciones e infraestructura',
      en: 'Owner of Module D: documents, reports, notifications and infrastructure',
    },
    description: {
      es: 'Sistema de gestión de tienda desarrollado para un cliente real. Es un monorepo dividido en cuatro módulos, uno por integrante. Cada módulo del backend sigue arquitectura hexagonal (dominio, aplicación, infraestructura) y se comunica con los demás mediante contratos públicos.',
      en: 'Store management system built for a real client. It is a monorepo split into four modules, one per team member. Each backend module follows hexagonal architecture (domain, application, infrastructure) and talks to the others through public contracts.',
    },
    highlights: [
      {
        es: 'Notificaciones multicanal por Telegram Bot API y SMTP, con contrato público para los demás módulos',
        en: 'Multi-channel notifications via Telegram Bot API and SMTP, with a public contract for the other modules',
      },
      {
        es: 'Reportes de ventas exportables a Excel y boletas generadas en PNG',
        en: 'Sales reports exportable to Excel and receipts generated as PNG',
      },
      {
        es: 'Respaldos automáticos diarios subidos a Google Drive',
        en: 'Automatic daily backups uploaded to Google Drive',
      },
      {
        es: 'Dashboard de reportes en React + TypeScript con gráficos interactivos',
        en: 'Reports dashboard in React + TypeScript with interactive charts',
      },
      {
        es: 'Backend en Google Cloud Run + Cloud SQL; frontend en Vercel',
        en: 'Backend on Google Cloud Run + Cloud SQL; frontend on Vercel',
      },
    ],
    stack: ['FastAPI', { es: 'Arquitectura hexagonal', en: 'Hexagonal architecture' }, 'SQLAlchemy async', 'PostgreSQL', 'Docker', 'Google Cloud Run', 'Google Drive API', 'React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/Kodiak-Technologies/Project-K.I.O.S.K.O',
    difficulty: 4,
    icon: '🏪',
    featured: true,
    media: {
      type: 'image',
      src: kioskoLogin,
      alt: { es: 'Pantalla de inicio de sesión del sistema de la tienda', en: "Sign-in screen of the store's system" },
      note: loginOnly,
    },
  },
  {
    slug: 'ripley',
    title: { es: 'Big Data · Sentimiento Ripley', en: 'Big Data · Ripley Sentiment' },
    tagline: {
      es: 'Qué opina internet de una marca, procesado a escala.',
      en: 'What the internet thinks about a brand, processed at scale.',
    },
    kind: { es: 'Académico · Equipo', en: 'Academic · Team' },
    role: {
      es: 'Limpieza de datos, orquestación del ETL y privacidad',
      en: 'Data cleaning, ETL orchestration and privacy',
    },
    description: {
      es: 'Pipeline Big Data que extrae comentarios de YouTube y Reddit sobre Ripley Perú, los guarda en Hadoop HDFS, los limpia y transforma con PySpark, y analiza sentimiento y tendencias para detectar posibles crisis de reputación.',
      en: 'Big Data pipeline that pulls YouTube and Reddit comments about Ripley Peru, stores them in Hadoop HDFS, cleans and transforms them with PySpark, and analyzes sentiment and trends to spot potential reputation crises.',
    },
    highlights: [
      {
        es: 'Módulo de limpieza: normalización de texto, filtro de spam, detección de idioma y migración de JSON a Parquet',
        en: 'Cleaning module: text normalization, spam filtering, language detection and JSON-to-Parquet migration',
      },
      {
        es: 'Orquestación del ETL completo (extracción, transformación y carga) sobre HDFS',
        en: 'Orchestration of the full ETL (extract, transform, load) on HDFS',
      },
      {
        es: 'Privacidad diferencial con ruido de Laplace sobre las métricas de tendencias',
        en: 'Differential privacy with Laplace noise on the trend metrics',
      },
      {
        es: 'Análisis de sentimiento en español con el modelo BETO',
        en: 'Spanish sentiment analysis with the BETO model',
      },
    ],
    stack: ['PySpark', 'Hadoop HDFS', 'YARN', 'Airflow', 'Parquet', 'BETO', 'YouTube API', 'Reddit API', 'pandas'],
    repo: 'https://github.com/clever109719/BIG-DATA-CASO-RIPLEY-G9',
    difficulty: 4,
    icon: '📊',
    featured: true,
    media: {
      type: 'image',
      src: ripleyPipeline,
      alt: {
        es: 'Diagrama del pipeline: ingesta de YouTube y Reddit, HDFS, limpieza con PySpark, sentimiento con BETO, tendencias con privacidad diferencial y Power BI',
        en: 'Pipeline diagram: YouTube and Reddit ingestion, HDFS, PySpark cleaning, BETO sentiment, trends with differential privacy and Power BI',
      },
    },
  },
  {
    slug: 'cauce',
    title: 'CAUCE · Caja Trujillo',
    tagline: {
      es: 'Machine learning que anticipa qué clientes caerán en mora por las lluvias.',
      en: 'Machine learning that predicts which borrowers will fall behind because of heavy rains.',
    },
    kind: { es: 'Cajathon, hackathon de Caja Trujillo · Equipo de 4', en: 'Cajathon, the Caja Trujillo hackathon · Team of 4' },
    role: {
      es: 'Datos y ML: extracción y limpieza de datos, cartera sintética, diseño de los modelos y pruebas',
      en: 'Data and ML: data extraction and cleaning, synthetic portfolio, model design and testing',
    },
    description: {
      es: 'Plataforma creada en la Cajathon, la hackathon de Caja Trujillo, para su desafío de riesgos: anticipar cómo las lluvias e inundaciones afectan a los microempresarios de su cartera. Un modelo climático estima la probabilidad de una emergencia por lluvias en cada distrito del Perú a 1–6 meses, y un modelo crediticio usa ese pronóstico para predecir en qué tramo de atraso estará cada crédito, su categoría SBS y la provisión que requerirá. El asesor recibe una lista priorizada de clientes y el jefe de zona, el gasto esperado en provisiones por agencia.',
      en: "Platform built at Cajathon, the hackathon of Caja Trujillo (a Peruvian microfinance bank), for its risk challenge: anticipating how heavy rains and floods hit the small-business owners in its loan portfolio. A climate model estimates the probability of a rain emergency in every district of Peru 1–6 months ahead, and a credit model uses that forecast to predict each loan's arrears bucket, its SBS (Peru's banking regulator) risk category and the provision it will require. Loan officers get a prioritized client list and zone managers get the expected provisioning cost per branch.",
    },
    highlights: [
      {
        es: 'Ingesta y limpieza de datos climáticos reales (SENAMHI, INDECI, ENFEN, CENEPRED): 1891 distritos por mes de 2003 a 2025, sin fuga de información',
        en: 'Ingestion and cleaning of real climate data (SENAMHI, INDECI, ENFEN, CENEPRED): 1,891 districts per month from 2003 to 2025, with no data leakage',
      },
      {
        es: 'Cartera sintética de 3000 clientes y más de 10 mil créditos, donde las lluvias reales golpean los ingresos según el rubro y el tipo de negocio',
        en: 'Synthetic portfolio of 3,000 clients and 10,702 loans, where real rainfall hits income depending on each business sector and type',
      },
      {
        es: 'Comparación de RF, XGBoost, LightGBM, CatBoost, stacking y más con partición temporal y SHAP: ganó CatBoost (ROC-AUC 0,855 a un mes)',
        en: 'Benchmark of RF, XGBoost, LightGBM, CatBoost, stacking and more on a time-based split with SHAP: CatBoost won (0.855 ROC-AUC one month ahead)',
      },
      {
        es: 'Modelo crediticio-climático con AUC de deterioro de 0,883 (línea base 0,660) y 93,9 % de acierto en la categoría SBS',
        en: 'Climate-aware credit model with 0.883 deterioration AUC (baseline 0.660) and 93.9% SBS category accuracy',
      },
      {
        es: 'Pruebas unitarias con pytest de la ingesta, el dataset, las reglas SBS, el pronóstico y la API',
        en: 'Unit tests with pytest for the ingestion, the dataset, the SBS rules, the forecast and the API',
      },
    ],
    stack: ['Python', 'polars', 'scikit-learn', 'CatBoost', 'XGBoost', 'LightGBM', 'SHAP', 'Shapely', 'FastAPI', 'Celery', 'Supabase', 'React', 'pytest'],
    repo: 'https://github.com/bragyan156/HackatonCajaTrujillo',
    difficulty: 5,
    icon: '🌧️',
    featured: true,
    media: {
      type: 'image',
      src: cauceDashboard,
      alt: {
        es: 'Panel de CAUCE: saldo de la cartera, su evolución y los créditos por nivel de riesgo',
        en: 'CAUCE dashboard: portfolio balance, its trend and loans by risk level',
      },
      note: {
        es: 'Cartera sintética: los clientes y montos no son reales.',
        en: 'Synthetic portfolio: the clients and amounts are not real.',
      },
      noteIcon: 'ℹ️',
    },
  },
  {
    slug: 'alba',
    title: 'Alba-vt',
    tagline: {
      es: 'Una VTuber que reacciona en vivo a lo que hace tu agente de código.',
      en: 'A VTuber that reacts live to what your coding agent is doing.',
    },
    kind: { es: 'Proyecto personal', en: 'Personal project' },
    role: { es: 'Diseño y desarrollo completo', en: 'Full design and development' },
    description: {
      es: 'Alba es un personaje 2D que teclea cuando el agente programa, se enoja cuando hay errores, celebra cuando termina y se duerme cuando se lo pides. Funciona como modelo Live2D en VTube Studio o como mascota PNGTuber en una ventana transparente del escritorio.',
      en: 'Alba is a 2D character who types while the agent codes, gets angry on errors, celebrates when it finishes and goes to sleep when you tell her to. She runs as a Live2D model in VTube Studio or as a PNGTuber pet in a transparent desktop window.',
    },
    highlights: [
      {
        es: 'Arquitectura con bus de eventos, motor de reglas, director de escena y adapters intercambiables',
        en: 'Architecture with an event bus, rules engine, scene director and swappable adapters',
      },
      {
        es: 'Servidor MCP propio por stdio, plugin para opencode, CLI y API HTTP',
        en: 'Custom stdio MCP server, opencode plugin, CLI and HTTP API',
      },
      {
        es: 'Modo mascota de escritorio con Electron y WebSocket',
        en: 'Desktop pet mode with Electron and WebSocket',
      },
      {
        es: 'Todo se configura con JSON validado por schemas y recarga en caliente',
        en: 'Everything is configured with schema-validated JSON and hot reload',
      },
      {
        es: '21 archivos de tests con el test runner nativo de Node',
        en: '21 test files using the native Node test runner',
      },
    ],
    stack: ['Node.js 24', 'Electron', 'WebSocket', 'MCP', 'Live2D', 'VTube Studio API', 'JSON Schema'],
    repo: 'https://github.com/Fabrix265/Alba-vt/tree/petVT',
    repoLabel: { es: 'Repo (rama petVT)', en: 'Repo (petVT branch)' },
    difficulty: 4,
    icon: '🎀',
    featured: true,
    media: {
      type: 'video',
      src: '/media/alba-demo.webm',
      poster: albaPoster,
      alt: {
        es: 'Demo: la terminal corre la demo de Alba y ella pasa por pensar, programar, responder, error y celebración',
        en: 'Demo: the terminal runs the Alba demo and she goes through thinking, coding, answering, error and celebration',
      },
    },
  },
  {
    slug: 'myd-erp',
    title: 'MYD ERP',
    tagline: {
      es: 'ERP con facturación electrónica y cotizaciones para una empresa real.',
      en: 'ERP with e-invoicing and quotations for a real company.',
    },
    kind: { es: 'Prácticas preprofesionales · Equipo de 4', en: 'Internship · Team of 4' },
    role: {
      es: 'Backend: cotizaciones, ventas, integraciones externas y pruebas',
      en: 'Backend: quotations, sales, external integrations and testing',
    },
    description: {
      es: 'ERP que estoy desarrollando con mi equipo de prácticas para la empresa MYD. El backend es una API REST en Laravel 12 con Repository Pattern, Services y FormRequests, y el frontend una SPA en React 19 organizada por features. Ya cubre clientes, catálogos SUNAT, cotizaciones, comprobantes de venta con facturación electrónica vía Factiliza y reportes de campo; inventario y finanzas llegan en las siguientes fases.',
      en: "ERP I'm building with my internship team for the company MYD. The backend is a Laravel 12 REST API using the Repository Pattern, Services and FormRequests, and the frontend is a React 19 SPA organized by features. It already covers customers, SUNAT catalogs, quotations, sales documents with e-invoicing through Factiliza and field reports; inventory and finance come in the next phases.",
    },
    highlights: [
      {
        es: 'Módulo de cotizaciones: búsqueda global, filtros, conteo por estado, aprobación y rechazo, condiciones comerciales y márgenes encadenados',
        en: 'Quotations module: global search, filters, per-state counts, approval and rejection, commercial terms and chained margins',
      },
      {
        es: 'Consultas de DNI, RUC, carnet de extranjería, SOAT y licencias: primero la BD, luego Factiliza, y se guarda el resultado',
        en: 'DNI, RUC, foreign ID, SOAT and driver license lookups: database first, then Factiliza, and the result is stored',
      },
      {
        es: 'Búsqueda predictiva de clientes por razón social, nombre o dirección con índices B-Tree',
        en: 'Predictive customer search by business name, full name or address with B-Tree indexes',
      },
      {
        es: 'Comprobantes de venta con filtros de búsqueda y descarga e impresión en PDF',
        en: 'Sales documents with search filters plus PDF download and printing',
      },
      {
        es: 'Pruebas unitarias y E2E con PHPUnit: auth, roles y permisos, catálogos, cotizaciones y ventas',
        en: 'Unit and E2E tests with PHPUnit: auth, roles and permissions, catalogs, quotations and sales',
      },
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Sanctum', 'Spatie Permission', 'DomPDF', 'PHPUnit', 'Factiliza API', 'React 19', 'TypeScript', 'Zustand', 'Tailwind', 'shadcn/ui'],
    privateRepo: true,
    inProgress: true,
    difficulty: 5,
    icon: '🧾',
    featured: true,
    media: {
      type: 'private',
      note: {
        es: 'Sistema privado de la empresa: sin capturas por confidencialidad.',
        en: 'Private company system: no screenshots, for confidentiality.',
      },
    },
  },

  // ───────────── SIDE QUESTS ─────────────
  {
    slug: 'savvybuy',
    title: 'SavvyBuy',
    tagline: {
      es: 'Agente que compara precios en tiendas peruanas y te explica cuál conviene.',
      en: 'An agent that compares prices across Peruvian stores and explains which one is worth it.',
    },
    kind: { es: 'Proyecto personal', en: 'Personal project' },
    description: {
      es: 'Agente conversacional en tres fases: entrevista al usuario con preguntas simples, busca en paralelo en tiendas peruanas y analiza los productos para dar un veredicto en lenguaje simple.',
      en: 'Three-phase conversational agent: it interviews the user with simple questions, searches Peruvian stores in parallel and analyzes the products to give a plain-language verdict.',
    },
    highlights: [
      {
        es: 'Búsqueda con fallback automático: Tavily → SerpAPI → DuckDuckGo',
        en: 'Search with automatic fallback: Tavily → SerpAPI → DuckDuckGo',
      },
      {
        es: 'API oficial de MercadoLibre y scraping de Falabella, Ripley, Oechsle, Sodimac y más',
        en: 'Official MercadoLibre API plus scraping of Falabella, Ripley, Oechsle, Sodimac and more',
      },
      {
        es: 'Respuestas en tiempo real con Server-Sent Events',
        en: 'Real-time responses with Server-Sent Events',
      },
    ],
    stack: ['FastAPI', 'Pydantic v2', 'SSE', 'BeautifulSoup', 'httpx', 'React', 'Vite'],
    repo: 'https://github.com/Fabrix265/SavvyBuy',
    difficulty: 3,
    icon: '🛒',
  },
  {
    slug: 'iot',
    title: { es: 'IoT · Banda Transportadora', en: 'IoT · Conveyor Belt' },
    tagline: {
      es: 'Hardware, nube, web y app móvil en un solo proyecto.',
      en: 'Hardware, cloud, web and mobile app in a single project.',
    },
    kind: { es: 'Académico', en: 'Academic' },
    description: {
      es: 'Un ESP32 cuenta y clasifica objetos por tamaño con sensores ultrasónicos, detiene la cinta cuando la caja se llena y reporta cada evento a una API en la nube. Los turnos y la cinta se controlan desde la web o la app móvil.',
      en: 'An ESP32 counts and sorts objects by size using ultrasonic sensors, stops the belt when the bin is full and reports every event to a cloud API. Shifts and the belt are controlled from the web or the mobile app.',
    },
    highlights: [
      {
        es: 'Firmware para ESP32 con sensores HC-SR04, motores con L293D, LEDs y buzzer',
        en: 'ESP32 firmware with HC-SR04 sensors, L293D-driven motors, LEDs and a buzzer',
      },
      {
        es: 'API REST en Flask desplegada en Render, con exportación a Excel y PDF',
        en: 'Flask REST API deployed on Render, with Excel and PDF export',
      },
      {
        es: 'App móvil en Flutter con gráficos e historial de turnos',
        en: 'Flutter mobile app with charts and shift history',
      },
    ],
    stack: ['ESP32', 'Arduino C++', 'Flask', 'PostgreSQL', 'Flutter', 'Dart', 'Render'],
    repo: 'https://github.com/Fabrix265/IoT_Automatizacion_G9/tree/desplegado',
    repoLabel: { es: 'Repo (rama desplegado)', en: 'Repo (desplegado branch)' },
    difficulty: 3,
    icon: '🤖',
  },
  {
    slug: 'nutriscan',
    title: 'NutriScan',
    tagline: {
      es: 'Toma una foto de un snack y la IA te dice si es saludable.',
      en: 'Snap a photo of a snack and the AI tells you if it is healthy.',
    },
    kind: { es: 'Proyecto personal', en: 'Personal project' },
    description: {
      es: 'App web mobile-first para control nutricional escolar. Gemini identifica el producto en la foto, muestra su tabla nutricional y, si no es saludable, propone 5 alternativas.',
      en: 'Mobile-first web app for school nutrition control. Gemini identifies the product in the photo, shows its nutrition facts and, if it is not healthy, suggests 5 alternatives.',
    },
    highlights: [
      { es: 'Visión por computadora con Gemini API', en: 'Computer vision with the Gemini API' },
      { es: 'Rotación automática de API keys si una falla', en: 'Automatic API key rotation if one fails' },
      { es: 'Diseño mobile-first', en: 'Mobile-first design' },
    ],
    stack: ['FastAPI', 'Gemini API', 'React 19', 'Vite', 'Tailwind'],
    repo: 'https://github.com/Fabrix265/NutriScan',
    difficulty: 2,
    icon: '🍎',
  },
  {
    slug: 'visualia',
    title: 'Visualia',
    tagline: {
      es: 'Fichas y láminas para docentes de inicial, generadas con IA.',
      en: 'AI-generated worksheets and posters for preschool teachers.',
    },
    kind: 'Hackathon',
    description: {
      es: 'Generador de recursos visuales para docentes de nivel inicial: fichas, hojas gráficas, afiches y láminas, con biblioteca personal, opción de compartir y modo proyección.',
      en: 'Visual resource generator for preschool teachers: worksheets, activity sheets, posters and charts, with a personal library, sharing and a projection mode.',
    },
    highlights: [
      { es: 'Generación de contenido con plantillas para Gemini', en: 'Content generation with Gemini prompt templates' },
      {
        es: 'Biblioteca personal y recursos compartidos entre docentes',
        en: 'Personal library and resources shared between teachers',
      },
    ],
    stack: ['FastAPI', 'SQLAlchemy', 'Supabase', 'Gemini API', 'React 19', 'Tailwind'],
    repo: 'https://github.com/Fabrix265/Visualia',
    difficulty: 2,
    icon: '🎨',
  },
  {
    slug: 'minimarket',
    title: 'Minimarket OK',
    tagline: {
      es: 'Predicción de demanda y rentabilidad para un minimarket.',
      en: 'Demand and profitability forecasting for a convenience store.',
    },
    kind: { es: 'Académico', en: 'Academic' },
    description: {
      es: 'Sistema de análisis para un minimarket: predicción de ventas y stock, análisis de rentabilidad por producto y análisis de canasta (qué se compra junto).',
      en: 'Analytics system for a convenience store: sales and stock forecasting, per-product profitability and market basket analysis (what gets bought together).',
    },
    highlights: [
      { es: 'Modelos de predicción con scikit-learn', en: 'Forecasting models with scikit-learn' },
      { es: 'Reglas de asociación con mlxtend', en: 'Association rules with mlxtend' },
      {
        es: 'Dashboard en Streamlit y versión de escritorio empaquetada como .exe',
        en: 'Streamlit dashboard and a desktop version packaged as an .exe',
      },
    ],
    stack: ['Python', 'scikit-learn', 'mlxtend', 'pandas', 'Streamlit', 'Plotly'],
    repo: 'https://github.com/Fabrix265/Project_Minimarket-OK',
    difficulty: 2,
    icon: '🧺',
  },
  {
    slug: 'agents-team',
    title: 'opencode Agents Team',
    tagline: {
      es: 'Un equipo de agentes de IA que trabajan como un equipo humano.',
      en: 'A team of AI agents that works like a human team.',
    },
    kind: { es: 'Experimento', en: 'Experiment' },
    description: {
      es: 'Equipo de agentes para opencode en patrón orquestador-trabajadores: planificador, programador, tester y documentador, coordinados por un orquestador.',
      en: 'A team of opencode agents in an orchestrator-worker pattern: planner, coder, tester and docs writer, coordinated by an orchestrator.',
    },
    highlights: [
      { es: 'Roles con permisos y responsabilidades definidas', en: 'Roles with defined permissions and responsibilities' },
      {
        es: 'Criterios de aceptación en formato BDD (Given/When/Then)',
        en: 'Acceptance criteria in BDD format (Given/When/Then)',
      },
      {
        es: 'Plan para errores, credenciales faltantes y ejecuciones cortadas',
        en: 'Handling for errors, missing credentials and interrupted runs',
      },
    ],
    stack: ['opencode', { es: 'Multiagente', en: 'Multi-agent' }, 'BDD', 'ATDD'],
    repo: 'https://github.com/Fabrix265/opencode-agentsTeam',
    difficulty: 1,
    icon: '🧠',
  },
];

export const skills: { group: Text; items: Text[]; level: number }[] = [
  { group: 'Backend', items: ['Python', 'FastAPI', 'Flask', 'SQLAlchemy', 'Pydantic', 'Node.js'], level: 5 },
  { group: { es: 'Datos y ML', en: 'Data & ML' }, items: ['PySpark', 'Hadoop HDFS', 'Airflow', 'scikit-learn', 'XGBoost', 'pandas'], level: 4 },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Tailwind', 'Angular', 'Flutter'], level: 3 },
  { group: { es: 'Bases de datos', en: 'Databases' }, items: ['SQL', 'PostgreSQL', 'Supabase', 'Alembic'], level: 4 },
  { group: { es: 'Infra y nube', en: 'Infra & cloud' }, items: ['Docker', 'Docker Compose', 'Google Cloud Run', 'DigitalOcean', 'Render', 'Vercel'], level: 3 },
  { group: { es: 'IA y automatización', en: 'AI & automation' }, items: ['Gemini API', { es: 'Agentes', en: 'Agents' }, 'MCP', 'opencode', 'n8n'], level: 4 },
  { group: { es: 'Herramientas', en: 'Tools' }, items: ['Git', 'GitHub', { es: 'APIs REST', en: 'REST APIs' }, 'Notion', 'Linear', 'Trello'], level: 4 },
];

export const profile = {
  name: 'Fabrizio Vidal Rodríguez',
  short: 'FABRIZIO',
  email: 'fabrix336@gmail.com',
  github: 'https://github.com/Fabrix265',
  linkedin: 'https://www.linkedin.com/in/fabrizio-vidal-rodr%C3%ADguez-220b3b29a',
};
