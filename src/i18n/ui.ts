export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];

/** Texto traducible: un string si es igual en ambos idiomas, o un objeto { es, en }. */
export type Text = string | { es: string; en: string };

/** Ruta de inicio de cada idioma */
export const homePath: Record<Lang, string> = {
  es: '/',
  en: '/en/',
};

export const ui = {
  es: {
    metaTitle: 'Fabrizio Vidal · Portafolio',
    metaDescription:
      'Portafolio de Fabrizio Vidal Rodríguez: backend, datos e IA. Proyectos con FastAPI, PySpark, machine learning y más.',

    navHome: 'Inicio',
    navMain: 'Principal',
    navProjects: 'Proyectos',
    navQuests: 'Side quests',
    navSkills: 'Skills',
    navContact: 'Contacto',
    crtTitle: 'Activar o quitar las líneas CRT',
    langSwitch: 'Ver en inglés',

    ready: 'PLAYER 1 · READY',
    role: 'Backend · Datos · IA',
    intro:
      '¡Hola! Soy Fabrizio, estudiante de Ingeniería de Sistemas en la UPAO. Construyo backends con FastAPI, muevo datos a escala y le meto IA a todo lo que se deja. Abajo están los niveles que ya superé.',
    start: '▶ Start',
    contact: '✉ Contacto',

    charLabel: 'Ficha del personaje',
    charTitle: 'PERSONAJE',
    avatarHint: 'Pasa el cursor para quitar los pixeles',
    avatarAlt: 'Avatar de FAB.EXE: unas gafas de visión',
    charName: 'NOMBRE',
    charClass: 'CLASE',
    barBackend: 'Backend',
    barData: 'Datos / ML',
    barFrontend: 'Frontend',
    barCoffee: 'Café',
    levels: 'niveles',
    techs: 'techs',
    hackathons: 'hackathons',
    scrollDown: 'Bajar a los proyectos',

    bossKicker: 'WORLD 1 · PROYECTOS DESTACADOS',
    bossSub:
      'Los proyectos más grandes: un proyecto real de hackathon, un sistema para un cliente, Big Data, riesgo climático en la Cajathon de Caja Trujillo, un experimento que se volvió muy personal y el ERP de mis prácticas, que sigue en batalla.',
    questKicker: 'WORLD 2 · OTROS PROYECTOS',
    questSub:
      'Agentes de IA, hardware, visión por computadora y machine learning. Proyectos más chicos donde probé cosas nuevas.',
    invKicker: 'WORLD 3 · HABILIDADES',
    invTitle: 'INVENTARIO',
    invSub: 'Las herramientas que llevo en la mochila. Los corazones dicen cuánto las he usado.',
    level: (n: number) => `Nivel ${n} de 5`,

    contactText:
      '¿Tienes un proyecto, una práctica o solo quieres hablar de código? Escríbeme y te responderé lo antes posible. ¡Rápido, o necesitarás otra moneda!',
    insertCoin: 'INSERT COIN',

    footerMade: 'Hecho con café y pixeles',

    achievement: 'LOGRO DESBLOQUEADO',
    achEnd: 'Llegaste al final del portafolio',
    achKonami: 'Código Konami · +30 vidas',

    // Tarjetas
    difficulty: (n: number) => `Dificultad ${n} de 5`,
    myRole: 'MI ROL:',
    loot: 'LOOT OBTENIDO',
    lootCount: (n: number) => `${n} logros`,
    tech: 'Tecnologías',
    viewCode: 'Ver código',
    moreInfo: '+ Más info',
    inProgress: 'EN PROCESO',
    privateRepo: 'Repo privado',
    privateRepoTitle: 'Es código de una empresa: el repositorio de GitHub es privado',
    zoom: 'Ampliar',
    close: 'Cerrar',
    preview: 'VISTA PREVIA',
    previewImage: 'imagen',
    previewVideo: 'video',
    previewPrivate: 'privada',
  },
  en: {
    metaTitle: 'Fabrizio Vidal · Portfolio',
    metaDescription:
      'Portfolio of Fabrizio Vidal Rodríguez: backend, data and AI. Projects with FastAPI, PySpark, machine learning and more.',

    navHome: 'Home',
    navMain: 'Main',
    navProjects: 'Projects',
    navQuests: 'Side quests',
    navSkills: 'Skills',
    navContact: 'Contact',
    crtTitle: 'Toggle CRT scanlines',
    langSwitch: 'Ver en español',

    ready: 'PLAYER 1 · READY',
    role: 'Backend · Data · AI',
    intro:
      "Hi! I'm Fabrizio, a Systems Engineering student at UPAO (Peru). I build backends with FastAPI, move data at scale and add AI to anything that lets me. Below are the levels I've already cleared.",
    start: '▶ Start',
    contact: '✉ Contact',

    charLabel: 'Character sheet',
    charTitle: 'CHARACTER',
    avatarHint: 'Hover to remove the pixels',
    avatarAlt: 'FAB.EXE avatar: a pair of vision goggles',
    charName: 'NAME',
    charClass: 'CLASS',
    barBackend: 'Backend',
    barData: 'Data / ML',
    barFrontend: 'Frontend',
    barCoffee: 'Coffee',
    levels: 'levels',
    techs: 'techs',
    hackathons: 'hackathons',
    scrollDown: 'Scroll down to the projects',

    bossKicker: 'WORLD 1 · FEATURED PROJECTS',
    bossSub:
      "The biggest ones: a real-world hackathon project, a system for a client, Big Data, climate risk at Caja Trujillo's Cajathon, an experiment that became very personal and the ERP from my internship, still mid-battle.",
    questKicker: 'WORLD 2 · MORE PROJECTS',
    questSub:
      'AI agents, hardware, computer vision and machine learning. Smaller projects where I tried new things.',
    invKicker: 'WORLD 3 · SKILLS',
    invTitle: 'INVENTORY',
    invSub: 'The tools in my backpack. The hearts show how much I have used them.',
    level: (n: number) => `Level ${n} of 5`,

    contactText:
      "Got a project, an internship or just want to talk code? Message me and I'll get back to you as soon as I can. Hurry, or you'll need another coin!",
    insertCoin: 'INSERT COIN',

    footerMade: 'Made with coffee and pixels',

    achievement: 'ACHIEVEMENT UNLOCKED',
    achEnd: 'You reached the end of the portfolio',
    achKonami: 'Konami Code · +30 lives',

    difficulty: (n: number) => `Difficulty ${n} of 5`,
    myRole: 'MY ROLE:',
    loot: 'LOOT EARNED',
    lootCount: (n: number) => `${n} highlights`,
    tech: 'Technologies',
    viewCode: 'View code',
    moreInfo: '+ More info',
    inProgress: 'IN PROGRESS',
    privateRepo: 'Private repo',
    privateRepoTitle: "It's company code: the GitHub repository is private",
    zoom: 'Enlarge',
    close: 'Close',
    preview: 'PREVIEW',
    previewImage: 'image',
    previewVideo: 'video',
    previewPrivate: 'private',
  },
} as const;

export const useT = (lang: Lang) => ui[lang];
