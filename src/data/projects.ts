export interface Project {
  slug: string;
  title: string;
  /** Frase corta que aparece bajo el título */
  tagline: string;
  /** Tipo de proyecto: cliente real, académico, personal… */
  kind: string;
  /** Rol / qué hice */
  role?: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo: string;
  /** Texto del enlace al repo (por si es una rama concreta) */
  repoLabel?: string;
  demo?: string;
  /** Dificultad del 1 al 5 (decorativo) */
  difficulty: number;
  /** Icono pixel (emoji) */
  icon: string;
  featured?: boolean;
}

export const projects: Project[] = [
  // ───────────── BOSS LEVELS (destacados) ─────────────
  {
    slug: 'el-rocio',
    title: 'El Rocío · Predictor de Riego',
    tagline: 'Machine learning que decide cuánta agua necesita un campo de paltos.',
    kind: 'Proyecto real · Hackathon',
    role: 'Desarrollo full-stack y ML',
    description:
      'Aplicación web para el Grupo El Rocío (AvoPeru y Talsa). Un modelo entrenado con el historial de riego y con datos de clima y de sensores de suelo y planta, obtenidos de las APIs de WeatherLink y Phytech, propone cada día el número de ciclos, los m³/ha, la duración y el horario por turno. El encargado revisa y publica el plan, el programador lo confirma en campo y el subgerente puede pedir correcciones.',
    highlights: [
      'Modelos con XGBoost, LightGBM y CatBoost, cargados con verificación sha256',
      'Ingesta diaria automática desde las APIs de WeatherLink y Phytech',
      'Flujo por roles con versiones, auditoría, correos y exportación a PDF y Excel',
      'Seguridad: argon2id, JWT, RLS en PostgreSQL y cabeceras de seguridad',
      'Desplegado en Vercel + Render + Supabase; instalable como PWA',
    ],
    stack: ['FastAPI', 'SQLAlchemy 2', 'Alembic', 'PostgreSQL', 'Supabase', 'XGBoost', 'LightGBM', 'CatBoost', 'React 19', 'TypeScript', 'Tailwind', 'ECharts', 'APScheduler'],
    repo: 'https://github.com/Fabrix265/ElRocio-PredictorDeRiego',
    difficulty: 5,
    icon: '🥑',
    featured: true,
  },
  {
    slug: 'kiosko',
    title: 'Project K.I.O.S.K.O',
    tagline: 'Sistema de ventas e inventario con arquitectura hexagonal.',
    kind: 'Cliente real · Equipo de 4',
    role: 'Responsable del Módulo D: documentos, reportes, notificaciones e infraestructura',
    description:
      'Sistema de gestión de tienda desarrollado para un cliente real. Es un monorepo dividido en cuatro módulos, uno por integrante. Cada módulo del backend sigue arquitectura hexagonal (dominio, aplicación, infraestructura) y se comunica con los demás mediante contratos públicos.',
    highlights: [
      'Notificaciones multicanal por Telegram Bot API y SMTP, con contrato público para los demás módulos',
      'Reportes de ventas exportables a Excel y boletas generadas en PNG',
      'Respaldos automáticos diarios subidos a Google Drive',
      'Dashboard de reportes en React + TypeScript con gráficos interactivos',
      'Backend en Google Cloud Run + Cloud SQL; frontend en Vercel',
    ],
    stack: ['FastAPI', 'Arquitectura hexagonal', 'SQLAlchemy async', 'PostgreSQL', 'Docker', 'Google Cloud Run', 'Google Drive API', 'React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/Kodiak-Technologies/Project-K.I.O.S.K.O',
    difficulty: 4,
    icon: '🏪',
    featured: true,
  },
  {
    slug: 'ripley',
    title: 'Big Data · Sentimiento Ripley',
    tagline: 'Qué opina internet de una marca, procesado a escala.',
    kind: 'Académico · Equipo',
    role: 'Limpieza de datos, orquestación del ETL y privacidad',
    description:
      'Pipeline Big Data que extrae comentarios de YouTube y Reddit sobre Ripley Perú, los guarda en Hadoop HDFS, los limpia y transforma con PySpark, y analiza sentimiento y tendencias para detectar posibles crisis de reputación.',
    highlights: [
      'Módulo de limpieza: normalización de texto, filtro de spam, detección de idioma y migración de JSON a Parquet',
      'Orquestación del ETL completo (extracción, transformación y carga) sobre HDFS',
      'Privacidad diferencial con ruido de Laplace antes del análisis',
      'Análisis de sentimiento en español con el modelo BETO',
    ],
    stack: ['PySpark', 'Hadoop HDFS', 'YARN', 'Airflow', 'Parquet', 'BETO', 'YouTube API', 'Reddit API', 'pandas'],
    repo: 'https://github.com/clever109719/BIG-DATA-CASO-RIPLEY-G9',
    difficulty: 4,
    icon: '📊',
    featured: true,
  },
  {
    slug: 'alba',
    title: 'Alba-vt',
    tagline: 'Una VTuber que reacciona en vivo a lo que hace tu agente de código.',
    kind: 'Proyecto personal',
    role: 'Diseño y desarrollo completo',
    description:
      'Alba es un personaje 2D que teclea cuando el agente programa, se enoja cuando hay errores, celebra cuando termina y se duerme cuando se lo pides. Funciona como modelo Live2D en VTube Studio o como mascota PNGTuber en una ventana transparente del escritorio.',
    highlights: [
      'Arquitectura con bus de eventos, motor de reglas, director de escena y adapters intercambiables',
      'Servidor MCP propio por stdio, plugin para opencode, CLI y API HTTP',
      'Modo mascota de escritorio con Electron y WebSocket',
      'Todo se configura con JSON validado por schemas y recarga en caliente',
      '21 archivos de tests con el test runner nativo de Node',
    ],
    stack: ['Node.js 24', 'Electron', 'WebSocket', 'MCP', 'Live2D', 'VTube Studio API', 'JSON Schema'],
    repo: 'https://github.com/Fabrix265/Alba-vt/tree/petVT',
    repoLabel: 'Repo (rama petVT)',
    difficulty: 4,
    icon: '🎀',
    featured: true,
  },

  // ───────────── SIDE QUESTS ─────────────
  {
    slug: 'savvybuy',
    title: 'SavvyBuy',
    tagline: 'Agente que compara precios en tiendas peruanas y te explica cuál conviene.',
    kind: 'Proyecto personal',
    description:
      'Agente conversacional en tres fases: entrevista al usuario con preguntas simples, busca en paralelo en tiendas peruanas y analiza los productos para dar un veredicto en lenguaje simple.',
    highlights: [
      'Búsqueda con fallback automático: Tavily → SerpAPI → DuckDuckGo',
      'API oficial de MercadoLibre y scraping de Falabella, Ripley, Oechsle, Sodimac y más',
      'Respuestas en tiempo real con Server-Sent Events',
    ],
    stack: ['FastAPI', 'Pydantic v2', 'SSE', 'BeautifulSoup', 'httpx', 'React', 'Vite'],
    repo: 'https://github.com/Fabrix265/SavvyBuy',
    difficulty: 3,
    icon: '🛒',
  },
  {
    slug: 'iot',
    title: 'IoT · Banda Transportadora',
    tagline: 'Hardware, nube, web y app móvil en un solo proyecto.',
    kind: 'Académico',
    description:
      'Un ESP32 cuenta y clasifica objetos por tamaño con sensores ultrasónicos, detiene la cinta cuando la caja se llena y reporta cada evento a una API en la nube. Los turnos y la cinta se controlan desde la web o la app móvil.',
    highlights: [
      'Firmware para ESP32 con sensores HC-SR04, motores con L293D, LEDs y buzzer',
      'API REST en Flask desplegada en Render, con exportación a Excel y PDF',
      'App móvil en Flutter con gráficos e historial de turnos',
    ],
    stack: ['ESP32', 'Arduino C++', 'Flask', 'PostgreSQL', 'Flutter', 'Dart', 'Render'],
    repo: 'https://github.com/Fabrix265/IoT_Automatizacion_G9/tree/desplegado',
    repoLabel: 'Repo (rama desplegado)',
    difficulty: 3,
    icon: '🤖',
  },
  {
    slug: 'nutriscan',
    title: 'NutriScan',
    tagline: 'Toma una foto de un snack y la IA te dice si es saludable.',
    kind: 'Proyecto personal',
    description:
      'App web mobile-first para control nutricional escolar. Gemini identifica el producto en la foto, muestra su tabla nutricional y, si no es saludable, propone 5 alternativas.',
    highlights: [
      'Visión por computadora con Gemini API',
      'Rotación automática de API keys si una falla',
      'Diseño mobile-first',
    ],
    stack: ['FastAPI', 'Gemini API', 'React 19', 'Vite', 'Tailwind'],
    repo: 'https://github.com/Fabrix265/NutriScan',
    difficulty: 2,
    icon: '🍎',
  },
  {
    slug: 'visualia',
    title: 'Visualia',
    tagline: 'Fichas y láminas para docentes de inicial, generadas con IA.',
    kind: 'Hackathon',
    description:
      'Generador de recursos visuales para docentes de nivel inicial: fichas, hojas gráficas, afiches y láminas, con biblioteca personal, opción de compartir y modo proyección.',
    highlights: [
      'Generación de contenido con plantillas para Gemini',
      'Biblioteca personal y recursos compartidos entre docentes',
    ],
    stack: ['FastAPI', 'SQLAlchemy', 'Supabase', 'Gemini API', 'React 19', 'Tailwind'],
    repo: 'https://github.com/Fabrix265/Visualia',
    difficulty: 2,
    icon: '🎨',
  },
  {
    slug: 'minimarket',
    title: 'Minimarket OK',
    tagline: 'Predicción de demanda y rentabilidad para un minimarket.',
    kind: 'Académico',
    description:
      'Sistema de análisis para un minimarket: predicción de ventas y stock, análisis de rentabilidad por producto y análisis de canasta (qué se compra junto).',
    highlights: [
      'Modelos de predicción con scikit-learn',
      'Reglas de asociación con mlxtend',
      'Dashboard en Streamlit y versión de escritorio empaquetada como .exe',
    ],
    stack: ['Python', 'scikit-learn', 'mlxtend', 'pandas', 'Streamlit', 'Plotly'],
    repo: 'https://github.com/Fabrix265/Project_Minimarket-OK',
    difficulty: 2,
    icon: '🧺',
  },
  {
    slug: 'agents-team',
    title: 'opencode Agents Team',
    tagline: 'Un equipo de agentes de IA que trabajan como un equipo humano.',
    kind: 'Experimento',
    description:
      'Equipo de agentes para opencode en patrón orquestador-trabajadores: planificador, programador, tester y documentador, coordinados por un orquestador.',
    highlights: [
      'Roles con permisos y responsabilidades definidas',
      'Criterios de aceptación en formato BDD (Given/When/Then)',
      'Plan para errores, credenciales faltantes y ejecuciones cortadas',
    ],
    stack: ['opencode', 'Multiagente', 'BDD', 'ATDD'],
    repo: 'https://github.com/Fabrix265/opencode-agentsTeam',
    difficulty: 1,
    icon: '🧠',
  },
];

export const skills = [
  { group: 'Backend', items: ['Python', 'FastAPI', 'Flask', 'SQLAlchemy', 'Pydantic', 'Node.js'], level: 5 },
  { group: 'Datos y ML', items: ['PySpark', 'Hadoop HDFS', 'Airflow', 'scikit-learn', 'XGBoost', 'pandas'], level: 4 },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Tailwind', 'Angular', 'Flutter'], level: 3 },
  { group: 'Bases de datos', items: ['PostgreSQL', 'Supabase', 'Alembic'], level: 4 },
  { group: 'Infra y nube', items: ['Docker', 'Docker Compose', 'Google Cloud Run', 'DigitalOcean', 'Render', 'Vercel'], level: 3 },
  { group: 'IA y automatización', items: ['Gemini API', 'Agentes', 'MCP', 'n8n'], level: 4 },
];

export const profile = {
  name: 'Fabrizio Vidal Rodríguez',
  short: 'FABRIZIO',
  headline: 'Estudiante de Ingeniería de Computación y Sistemas',
  email: 'fabrix336@gmail.com',
  github: 'https://github.com/Fabrix265',
  linkedin: 'https://www.linkedin.com/in/fabrizio-vidal-rodr%C3%ADguez-220b3b29a',
};
