import type { Lang } from "@/lib/i18n";

// Textos de la interfaz (menús, botones, títulos de sección). El contenido largo vive en los demás data/*.ts.

const es = {
  nav: {
    projects: "Proyectos",
    experience: "Experiencia",
    about: "Sobre mí",
    contact: "Contacto",
    home: "Inicio",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    main: "Navegación principal",
  },
  theme: {
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
  },
  language: {
    label: "Idioma",
    switchTo: "Ver en inglés",
  },
  meta: {
    siteTitle: "José Carlos Lorente · Desarrollador backend y full stack",
    titleTemplate: "%s · José Carlos Lorente",
  },
  home: {
    viewProjects: "Ver proyectos",
    experience: "Experiencia",
    whatIBring: "Lo que aporto",
    highlights: [
      {
        title: "Soporte a usuarios",
        text: "De 2013 a 2021 resolví incidencias de los almacenes de Inditex, de aplicaciones financieras de General Electric y de la plataforma de vídeo Tiivii, tratando directamente con quien las reportaba.",
      },
      {
        title: "Desarrollo con Claude Code",
        text: "Lo uso a diario en mis proyectos. Yo decido qué se cambia, reviso el código y lo pruebo con tests automáticos y en un navegador real (Playwright) antes de publicar.",
      },
      {
        title: "Backend, bases de datos y Linux",
        text: "Java con Spring Boot, PHP con Laravel, SQL (MySQL, Oracle, DB2), servidores Linux y scripts en Python y Shell. Leo y corrijo el código que genera la IA.",
      },
    ],
    selectedProjects: "Proyectos destacados",
    viewAll: "Ver todos los proyectos",
    howIWork: "Cómo trabajo con IA",
    ai: {
      title: "Cómo trabajo con IA",
      intro: "Uso Claude Code en todos mis proyectos, incluido este portfolio. Así trabajo, desde que empieza un proyecto hasta que lo mantengo.",
      steps: [
        {
          title: "Parto de una idea",
          text: "Fijo el objetivo: qué tiene que resolver o conseguir. Después elijo la arquitectura (en 7rings, un procesador de audios en Python y una app en Java que comparten la base de datos) y preparo el entorno de trabajo y las skills de Claude Code.",
        },
        {
          title: "Cada proyecto tiene un CLAUDE.md",
          text: "Recoge la arquitectura, las decisiones tomadas y los fallos conocidos. Claude Code lo lee al empezar cada sesión, y cualquier persona del equipo también puede leerlo. Cada cambio queda además explicado en su commit.",
        },
        {
          title: "Lo que se repite, lo escribo como skill",
          text: "Por ejemplo, resolver\u2011incidencias en 7rings recoge el ciclo completo de un aviso, desde que alguien lo envía desde la app hasta que queda resuelto y cerrado: reproducirlo, corregirlo, probarlo y cerrarlo. Las creo con skill\u2011creator.",
        },
        {
          title: "Cuando el proyecto crece, lo mapeo con graphify",
          text: "Cuando el código empieza a crecer, genero con graphify un grafo del proyecto: qué archivos, clases y funciones se relacionan entre sí. Claude Code lo consulta para ir directo a la parte que afecta a cada cambio, sin recorrer todo el código. Lo uso en 7rings y en Waterman.",
        },
        {
          title: "Pruebo antes de publicar",
          text: "Tests automáticos en cada cambio, y la app la reviso yo. Cuando Claude Code necesita ver la pantalla, le doy un navegador con Playwright para que compruebe el resultado él mismo, en vez de enviarle capturas.",
        },
        {
          title: "Cuido los datos",
          text: "Copia de la base de datos antes de tocarla, contraseñas fuera del código, un perfil de pruebas para no tocar datos reales y cada componente escribe solo en sus tablas.",
        },
      ],
    },
  },
  projects: {
    title: "Proyectos",
    badge: "Portfolio técnico",
    intro: "Herramientas y productos que he construido: qué problema resolvían, cómo están hechos y cómo los he probado.",
    scrollLeft: "Ver anteriores",
    scrollRight: "Ver siguientes",
    enlarge: "Ampliar imagen",
    close: "Cerrar (Esc)",
  },
  project: {
    back: "Volver a proyectos",
    featured: "Destacado",
    overview: "Resumen",
    features: "Funcionalidades",
    architecture: "Arquitectura",
    gallery: "Galería",
    video: "Partida en vídeo",
    videos: "En vídeo",
    prompts: "Los prompts",
    branch: "Rama",
    techStack: "Tecnologías",
    privateRepo: "Repositorio privado",
    privateRepoNote: "Herramienta interna de empresa",
    viewOnGithub: "Ver en GitHub",
  },
  experience: {
    title: "Experiencia",
    badge: "En el sector desde 2013",
    intro: "De 2013 a 2021, sistemas y soporte para Inditex, General Electric y la plataforma de vídeo Tiivii. Desde 2024 desarrollo mis propias aplicaciones.",
    software: "Software, sistemas y soporte",
    operations: "Formación, equipos y operaciones",
    present: "Actualidad",
  },
  contact: {
    title: "Contacto",
    text: "¿Buscas a alguien que convierta lo que necesita tu equipo en mejoras reales del sistema? Hablemos.",
    email: "Email",
  },
  notFound: {
    title: "Página no encontrada",
    text: "La página que buscas no existe o se ha movido.",
    back: "Volver al portfolio",
  },
  redirect: {
    from: "Redirigiendo desde",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  nav: {
    projects: "Projects",
    experience: "Experience",
    about: "About",
    contact: "Contact",
    home: "Home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    main: "Main navigation",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  language: {
    label: "Language",
    switchTo: "Ver en español",
  },
  meta: {
    siteTitle: "José Carlos Lorente · Backend & Full Stack Developer",
    titleTemplate: "%s · José Carlos Lorente",
  },
  home: {
    viewProjects: "View projects",
    experience: "Experience",
    whatIBring: "What I Bring",
    highlights: [
      {
        title: "User support",
        text: "From 2013 to 2021 I resolved incidents for Inditex warehouses, General Electric financial applications and the Tiivii video platform, working directly with the people who reported them.",
      },
      {
        title: "Development with Claude Code",
        text: "I use it every day on my projects. I decide what changes, review the code and test it with automated tests and in a real browser (Playwright) before it ships.",
      },
      {
        title: "Backend, databases and Linux",
        text: "Java with Spring Boot, PHP with Laravel, SQL (MySQL, Oracle, DB2), Linux servers and scripts in Python and Shell. I read and fix the code the AI generates.",
      },
    ],
    selectedProjects: "Selected Projects",
    viewAll: "View all projects",
    howIWork: "How I work with AI",
    ai: {
      title: "How I work with AI",
      intro: "I use Claude Code on all my projects, this portfolio included. This is how I work, from the start of a project to its maintenance.",
      steps: [
        {
          title: "I start from an idea",
          text: "I set the goal: what it has to solve or achieve. Then I choose the architecture (in 7rings, an audio processor in Python and a Java app sharing one database) and set up the working environment and the Claude Code skills.",
        },
        {
          title: "Every project has a CLAUDE.md",
          text: "It records the architecture, the decisions made and the known pitfalls. Claude Code reads it at the start of every session, and anyone on the team can read it too. Every change is also explained in its commit.",
        },
        {
          title: "What repeats becomes a skill",
          text: "For example, resolver\u2011incidencias (resolve reports) in 7rings covers the full life of a report, from the moment someone sends it from the app until it is resolved and closed: reproduce it, fix it, test it and close it. I build skills with skill\u2011creator.",
        },
        {
          title: "As the project grows, I map it with graphify",
          text: "When the code starts to grow, I use graphify to build a graph of the project: which files, classes and functions relate to each other. Claude Code queries it to go straight to the part each change affects, without reading through the whole codebase. I use it in 7rings and Waterman.",
        },
        {
          title: "I test before shipping",
          text: "Automated tests on every change, and I review the app myself. When Claude Code needs to see the screen, I give it a browser with Playwright so it can check the result on its own, instead of me sending it screenshots.",
        },
        {
          title: "I look after the data",
          text: "A database backup before touching it, passwords kept out of the code, a test profile so real data stays untouched, and each component writes only to its own tables.",
        },
      ],
    },
  },
  projects: {
    title: "Projects",
    badge: "Technical Portfolio",
    intro: "Tools and products I have built: the problem each one solved, how it is built and how I tested it.",
    scrollLeft: "Scroll left",
    scrollRight: "Scroll right",
    enlarge: "Enlarge image",
    close: "Close (Esc)",
  },
  project: {
    back: "Back to projects",
    featured: "Featured",
    overview: "Overview",
    features: "Features",
    architecture: "Architecture",
    gallery: "Gallery",
    video: "Gameplay video",
    videos: "On video",
    prompts: "The prompts",
    branch: "Branch",
    techStack: "Tech Stack",
    privateRepo: "Private Repository",
    privateRepoNote: "Internal enterprise tool",
    viewOnGithub: "View on GitHub",
  },
  experience: {
    title: "Experience",
    badge: "In the industry since 2013",
    intro: "From 2013 to 2021, systems and support for Inditex, General Electric and the Tiivii video platform. Since 2024 I have been building my own applications.",
    software: "Software, Systems & Support",
    operations: "Teaching, Teams & Operations",
    present: "Present",
  },
  contact: {
    title: "Contact",
    text: "Looking for someone who turns what your team needs into real improvements to the system? Let's talk.",
    email: "Email",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
    back: "Back to portfolio",
  },
  redirect: {
    from: "Redirecting from",
  },
};

const dictionaries: Record<Lang, Dictionary> = { es, en };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}
