import type { Lang } from "@/lib/i18n";
import type { Project, ProjectEntry } from "@/types/project";

const entries: ProjectEntry[] = [
  {
    slug: "7rings",
    title: { es: "7rings · alemán de oído", en: "7rings · German by ear" },
    description: {
      es: "App web para aprender alemán de oído a partir de un curso en audio sin transcribir. Transcribí los audios con Whisper, enriquecí el contenido con Claude Code y añadí repaso espaciado. La usamos a diario en casa y se corrige con los avisos que enviamos desde la propia app.",
      en: "Web app for learning German by ear from an audio course with no transcripts. I transcribed the audio with Whisper, enriched the content with Claude Code and added spaced repetition. We use it every day at home, and it gets fixed from the reports we send from inside the app.",
    },
    technologies: ["Java 21", "Spring Boot", "Flyway", "SQLite", "PostgreSQL", "Python", "faster-whisper", "JavaScript", "Claude Code", "Playwright"],
    featured: true,
    year: "2026",
    github: "private",
    private: true,
    privateNote: { es: "Uso familiar; el código no es público", en: "Family use; the code is not public" },
    status: { es: "En uso diario", en: "In daily use" },
    sections: {
      es: [
        {
          title: "Punto de partida",
          body: "Estudiaba alemán con un curso de pago. Al año, una actualización de su aplicación borró mi progreso y tuve que empezar de cero. A partir de ahí las lecciones se volvieron repetitivas y dejé de avanzar, así que al terminar el segundo año lo dejé. Mis apuntes desaparecieron con la aplicación y solo me quedaron los audios del curso: unos 15.000, sin transcripción y sin forma de repasarlos. Con eso empecé 7rings.",
        },
        {
          title: "Cómo está hecha",
          body: "Dos piezas separadas que comparten una base de datos, y cada una escribe solo en sus tablas:\n\n- **Procesador de audios (Python).** Indexa los audios, los transcribe con Whisper large-v3 en GPU y añade traducción, pronunciación para hispanohablantes, IPA, nivel MCER y notas de gramática. Resultado: 8.952 audios transcritos, 5.967 tarjetas y 299 conversaciones, todas revisadas.\n- **App web (Java 21 / Spring Boot).** Un perfil por persona, tarjetas con repaso espaciado tipo Leitner en los dos sentidos (entender y decir), 7 niveles, entrenamiento de oído, conversaciones en tres pasadas y estadísticas de tiempo de estudio. Una tarjeta fallada vuelve al día siguiente y una aprendida, a 1, 3, 7 y 21 días.",
        },
        {
          title: "Cómo se mejora",
          body: "Quien la usa marca con ⚠️ lo que falla o no le gusta. Cada aviso lo reproduzco, lo corrijo con Claude Code, lo pruebo con tests y en navegador, y queda documentado. Algunos ejemplos:\n\n- «Al repasar, que no me machaque con la misma tarjeta» → la tarjeta fallada vuelve al día siguiente.\n- «Lo que me sé lo tengo que saber decir, no solo entender» → una tarjeta cuenta como sabida solo si se domina en los dos sentidos.\n- «En el móvil no cabe sin hacer scroll» → opción «Ver detalles» por dispositivo, y el botón de aviso pasa a una esquina.\n- «Quiero repasar todo lo visto de un vistazo» → cuadrícula de tarjetas que se giran, por páginas.\n- Whisper confundía «Sie/sie» o se comía la última frase de algunos audios → corregido con una regla documentada y revisado en bloque.",
        },
        {
          title: "Decisiones técnicas",
          body: "- El enriquecimiento se hace sin API de pago: lotes JSON validados con un esquema dentro de la sesión de Claude Code.\n- Migraciones con Flyway para SQLite y para PostgreSQL.\n- HTTPS con certificado propio para usarla desde el móvil en casa; la contraseña del certificado no está en el código.",
        },
        {
          title: "Pruebas",
          body: "Tests de integración, una pasada en navegador con un perfil de pruebas (las capturas son de ese perfil) y copia de la base de datos antes de cualquier cambio de datos.",
        },
      ],
      en: [
        {
          title: "Starting point",
          body: "I was studying German with a paid course. After a year, an update to its app wiped my progress and I had to start from scratch. From then on the lessons became repetitive and I stopped making progress, so I quit at the end of the second year. My notes disappeared with the app and all I had left was the course audio: about 15,000 files, with no transcripts and no way to review them. That is what I started 7rings with.",
        },
        {
          title: "How it is built",
          body: "Two separate parts that share one database, each writing only to its own tables:\n\n- **Audio processor (Python).** Indexes the audio, transcribes it with Whisper large-v3 on the GPU and adds a translation, pronunciation for Spanish speakers, IPA, CEFR level and grammar notes. Result: 8,952 audio files transcribed, 5,967 cards and 299 conversations, all reviewed.\n- **Web app (Java 21 / Spring Boot).** One profile per person, Leitner-style spaced-repetition cards in both directions (understand and say), 7 levels, listening practice, conversations in three passes and study-time statistics. A missed card comes back the next day and a learned one after 1, 3, 7 and 21 days.",
        },
        {
          title: "How it improves",
          body: "Users flag anything wrong or annoying with ⚠️. I reproduce each report, fix it with Claude Code, test it with automated tests and in a browser, and document it. Some examples:\n\n- \"When reviewing, don't keep hitting me with the same card\" → a failed card comes back the next day.\n- \"If I know it, I need to be able to say it, not just understand it\" → a card only counts as known when it is mastered in both directions.\n- \"On my phone it doesn't fit without scrolling\" → a per-device \"Show details\" option, and the report button moves to a corner.\n- \"I want to review everything I've seen at a glance\" → a paged grid of flip cards.\n- Whisper mixed up \"Sie/sie\" or dropped the last sentence of some files → fixed with a documented rule and reviewed in bulk.",
        },
        {
          title: "Technical decisions",
          body: "- Enrichment runs without a paid API: JSON batches validated against a schema inside the Claude Code session.\n- Flyway migrations for both SQLite and PostgreSQL.\n- HTTPS with a self-signed certificate so it works on phones at home; the certificate password is not in the code.",
        },
        {
          title: "Testing",
          body: "Integration tests, a browser pass with a test profile (the screenshots come from that profile) and a database backup before any data change.",
        },
      ],
    },
    diagram: "7rings",
    imageShape: "phone",
    images: [
      "/images/projects/7rings/aprender.webp",
      "/images/projects/7rings/repaso.webp",
      "/images/projects/7rings/conversaciones.webp",
      "/images/projects/7rings/dialogo.webp",
      "/images/projects/7rings/progreso.webp",
      "/images/projects/7rings/estado.webp",
    ],
    captions: {
      es: ["Tarjeta con audio, pronunciación y gramática", "Repaso de lo visto en cuadrícula", "Conversaciones por nivel", "Conversación en la tercera pasada", "Nivel y tiempo de estudio", "Estado del contenido y avisos"],
      en: ["Card with audio, pronunciation and grammar", "Grid review of everything seen", "Conversations by level", "Conversation on the third pass", "Level and study time", "Content status and reports"],
    },
    category: "ai",
  },

  {
    slug: "waterman",
    title: { es: "Waterman", en: "Waterman" },
    description: {
      es: "Aplicación de gestión para una escuela de deportes náuticos en la que trabajé, que lo llevaba todo a mano: reservas, calendario de clases por instructor, alumnos, packs de horas y facturación. 134 tests automáticos.",
      en: "Management app for a water sports school I worked at, where everything was done by hand: bookings, class calendar per instructor, students, hour packs and invoicing. 134 automated tests.",
    },
    technologies: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind CSS", "Alpine.js", "Claude Code"],
    featured: true,
    year: "2026",
    github: "private",
    private: true,
    privateNote: { es: "Aplicación para una escuela; el código no es público", en: "Built for a school; the code is not public" },
    sections: {
      es: [
        {
          title: "Punto de partida",
          body: "Trabajé en una escuela de deportes náuticos que lo llevaba todo a mano: quién da clase, a quién, con qué viento, qué falta por cobrar y qué instructor está libre.",
        },
        {
          title: "Cómo se ha hecho",
          body: "Cada mejora sale de una necesidad de la operativa diaria. La desarrollo con Claude Code, la cubro con tests (134 en 25 ficheros) y la documento en el commit y en la página «Funcionamiento» de la propia app.\n\nOtras piezas: cancelación de clases con motivo sin borrar el histórico, y tiempo de espera hasta el cobro de cada clase (mediana, por instructor).",
        },
        {
          title: "Lo que viene",
          body: "Las reservas online llegarán a través de [Waterman API](/projects/waterman-api) (Spring Boot + Kafka). Hoy se piden por teléfono.",
        },
      ],
      en: [
        {
          title: "Starting point",
          body: "I worked at a water sports school that did everything by hand: who teaches, whom, in what wind, what is still unpaid and which instructor is free.",
        },
        {
          title: "How it was built",
          body: "Every improvement comes from a need in daily operations. I build it with Claude Code, cover it with tests (134 across 25 files) and document it in the commit and on the app's own \"How it works\" page.\n\nOther pieces: cancelling classes with a reason without deleting history, and the waiting time until each class is paid (median, per instructor).",
        },
        {
          title: "What comes next",
          body: "Online bookings will arrive through [Waterman API](/en/projects/waterman-api) (Spring Boot + Kafka). Today they come in by phone.",
        },
      ],
    },
    features: {
      es: [
        "Panel del día: clases, viento, equipo y avisos",
        "Calendario por mes, semana y día con huecos libres",
        "Instructor recomendado por idioma y día libre",
        "Ficha de cliente con historial y packs de horas",
        "Facturación de clases, alquileres y packs",
        "Fichaje de instructores, roles y permisos",
      ],
      en: [
        "Daily dashboard: classes, wind, staff and alerts",
        "Month, week and day calendar with free slots",
        "Instructor suggested by language and day off",
        "Customer record with history and hour packs",
        "Invoicing for classes, rentals and packs",
        "Instructor clock-in, roles and permissions",
      ],
    },
    architecture: {
      es: "Aplicación monolítica en Laravel organizada por módulos: reservas, calendario, clientes, facturación y personal.",
      en: "Monolithic Laravel application organised by module: bookings, calendar, customers, invoicing and staff.",
    },
    status: {
      es: "En desarrollo",
      en: "In development",
    },
    images: [
      "/images/projects/waterman/dashboard.webp",
      "/images/projects/waterman/calendario-semana.webp",
      "/images/projects/waterman/calendario-mes.webp",
      "/images/projects/waterman/cliente.webp",
      "/images/projects/waterman/factura.webp",
    ],
    captions: {
      es: ["Panel del día: equipo, viento y avisos", "Calendario semanal por instructor", "Calendario mensual con previsión de viento", "Ficha de cliente con packs e historial", "Factura con registro de pago"],
      en: ["Daily dashboard: staff, wind and alerts", "Weekly calendar per instructor", "Monthly calendar with wind forecast", "Customer record with packs and history", "Invoice with payment record"],
    },
    category: "backend",
  },

  {
    slug: "charla",
    title: { es: "Charla · conversación por voz", en: "Charla · voice conversation" },
    description: {
      es: "Aplicación de escritorio para practicar inglés y alemán hablando con una IA que corre en local: reconocimiento de voz, modelo de lenguaje y voz sintética en la GPU del PC, sin nube ni claves de API.",
      en: "Desktop app for practising English and German by talking to an AI that runs locally: speech recognition, language model and synthetic voice on the PC's GPU, with no cloud and no API keys.",
    },
    technologies: ["Python", "PySide6", "faster-whisper", "Ollama", "gemma4", "Kokoro", "Piper", "Silero VAD", "SQLite", "Claude Code"],
    featured: true,
    year: "2026",
    github: "private",
    private: true,
    privateNote: { es: "En desarrollo; el código aún no es público", en: "In development; the code is not public yet" },
    status: { es: "En desarrollo", en: "In development" },
    sections: {
      es: [
        {
          title: "Punto de partida",
          body: "Para soltarse en un idioma hay que hablar, y no siempre hay con quién. Las apps en la nube cuestan dinero y suben tu voz a servidores de terceros.",
        },
        {
          title: "Cómo funciona",
          body: "Micrófono → detección de voz (Silero VAD) → Whisper → modelo de lenguaje local (Ollama) → voz sintética, frase a frase. El motor corre en cuatro hilos (escuchar, responder, hablar y tareas auxiliares) y la interfaz solo recibe eventos.\n\n- Las correcciones aparecen escritas debajo de cada frase, sin cortar la conversación.\n- Modo clase: vocabulario, preguntas, corrección hablada y repaso de los errores de la clase anterior.\n- Si Whisper duda de una palabra, la subraya; «No dije eso» deshace el turno.\n- Historial guardado en SQLite y lista de errores frecuentes.",
        },
        {
          title: "Medidas",
          body: "- Desde que el detector da tu frase por terminada hasta que la IA empieza a hablar: 330–660 ms, desglosados por paso en la propia ventana.\n- Tres modelos probados con las mismas frases: gemma4:12b acertó 7 de 7 correcciones; qwen3.5:9b y ministral-3:14b, 6 de 7.\n- Whisper, el modelo de lenguaje y la voz caben juntos en una GPU de 16 GB: unos 12 GB medidos con nvidia-smi.",
        },
        {
          title: "Fallos que hubo que resolver",
          body: "- Con altavoces, la IA se oía a sí misma y se contestaba. Ahora, si detecta voz mientras habla, se pausa: si la voz sigue, eras tú; si no, era eco y continúa.\n- En Windows, la librería de Whisper (CTranslate2) busca cuBLAS 12 y la versión de PyTorch para las GPU más nuevas trae cuBLAS 13: se instaló cuBLAS 12 aparte y se añade su carpeta al arrancar.\n- Whisper corrige la gramática del alumno al transcribir, justo lo que hay que detectar: un texto inicial con frases con errores lo reduce (medido), aunque no del todo.",
        },
        {
          title: "Pruebas",
          body: "35 tests que no necesitan GPU, pruebas de extremo a extremo con la voz del alumno sintetizada y capturas de la interfaz generadas sin pantalla.",
        },
      ],
      en: [
        {
          title: "Starting point",
          body: "To get fluent you have to speak, and there isn't always someone to speak with. Cloud apps cost money and upload your voice to third-party servers.",
        },
        {
          title: "How it works",
          body: "Microphone → voice detection (Silero VAD) → Whisper → local language model (Ollama) → synthetic voice, sentence by sentence. The engine runs on four threads (listen, respond, speak and helper tasks) and the UI only receives events.\n\n- Corrections appear in writing under each sentence, without interrupting the conversation.\n- Lesson mode: vocabulary, questions, spoken correction and a review of the previous lesson's mistakes.\n- When Whisper is unsure of a word it underlines it; \"I didn't say that\" undoes the turn.\n- History stored in SQLite and a list of frequent mistakes.",
        },
        {
          title: "Measurements",
          body: "- From the moment the detector decides you have finished to when the AI starts speaking: 330–660 ms, broken down by step in the window itself.\n- Three models tested with the same sentences: gemma4:12b got 7 of 7 corrections right; qwen3.5:9b and ministral-3:14b, 6 of 7.\n- Whisper, the language model and the voice fit together on a 16 GB GPU: about 12 GB measured with nvidia-smi.",
        },
        {
          title: "Problems I had to solve",
          body: "- With speakers, the AI heard itself and answered itself. Now, when it detects a voice while speaking, it pauses: if the voice continues it was you; if not, it was echo and it carries on.\n- On Windows, Whisper's library (CTranslate2) looks for cuBLAS 12, while the PyTorch build for the newest GPUs ships cuBLAS 13: cuBLAS 12 is installed separately and its folder is added at startup.\n- Whisper fixes the learner's grammar while transcribing, which is exactly what needs detecting: an initial prompt with incorrect sentences reduces it (measured), though not completely.",
        },
        {
          title: "Testing",
          body: "35 tests that need no GPU, end-to-end tests with a synthesised learner voice and UI screenshots generated without a display.",
        },
      ],
    },
    images: [
      "/images/projects/charla/inicio-light.webp",
      "/images/projects/charla/conversacion-ingles-light.webp",
      "/images/projects/charla/clase-aleman-light.webp",
      "/images/projects/charla/errores-frecuentes-light.webp",
    ],
    imagesDark: [
      "/images/projects/charla/inicio-dark.webp",
      "/images/projects/charla/conversacion-ingles-dark.webp",
      "/images/projects/charla/clase-aleman-dark.webp",
      "/images/projects/charla/errores-frecuentes-dark.webp",
    ],
    captions: {
      es: ["Inicio: charla libre o practicar un tema", "Conversación en inglés con correcciones", "Clase de alemán con resumen", "Errores frecuentes por tipo"],
      en: ["Start: free chat or practise a topic", "English conversation with corrections", "German lesson with summary", "Frequent mistakes by type"],
    },
    category: "ai",
  },

  {
    slug: "waterman-api",
    title: { es: "Waterman API", en: "Waterman API" },
    description: {
      es: "API REST en Spring Boot con mensajería en Kafka. Está pensada para recibir las reservas online de Waterman, que hoy se piden por teléfono; de momento contiene la base mínima.",
      en: "REST API in Spring Boot with Kafka messaging. It is meant to receive Waterman's online booking requests, which today come in by phone; for now it holds the minimal base.",
    },
    technologies: ["Java", "Spring Boot", "Kafka"],
    featured: false,
    year: "2026",
    github: "https://github.com/josinhoka/waterman-api",
    category: "backend",
  },

  {
    slug: "position-management-tool",
    title: { es: "Gestión de posiciones de stock", en: "Stock Position Management Tool" },
    description: {
      es: "Herramienta interna en Java para los almacenes de Inditex: crea las posiciones de stock con consultas SQL en lugar de a mano. La resolución de estas incidencias pasó de días a minutos.",
      en: "Internal Java tool for Inditex warehouses: it creates stock positions with SQL queries instead of by hand. Resolving these incidents went from days to minutes.",
    },
    technologies: ["Java", "Swing"],
    featured: false,
    year: "2016",
    images: [
      "/images/projects/position-management-tool/stook_management_gui.webp",
    ],
    github: "Private project",
    private: true,
    category: "automation",
  },

  {
    slug: "derecho-publicidad",
    title: { es: "Derecho de la Publicidad", en: "Derecho de la Publicidad" },
    description: {
      es: "Portal para un grupo universitario de Derecho de la Publicidad: el profesorado publica y edita sus contenidos sin depender de un informático.",
      en: "Portal for a university Advertising Law group: lecturers publish and edit their own content without needing a developer.",
    },
    technologies: ["PHP", "CodeIgniter", "MySQL"],
    featured: false,
    year: "2011",
    category: "backend",
  },

  {
    slug: "fuse-maze",
    title: { es: "Fuse Maze · motor de juego 2D en Java", en: "Fuse Maze · Java 2D game engine" },
    description: {
      es: "Juego de laberinto y bombas escrito desde cero en Java puro (AWT/Swing), sin motores de terceros: bucle de juego propio en un hilo aparte, máquina de estados, colisiones, enemigos, objetos y niveles que se cargan desde ficheros de texto.",
      en: "Maze-and-bomb game written from scratch in plain Java (AWT/Swing), with no third-party engine: its own game loop on a separate thread, a state machine, collisions, enemies, items and levels loaded from text files.",
    },
    technologies: ["Java", "Swing", "OOP", "Game Loop", "Multithreading"],
    architecture: {
      es: "Cuatro capas: presentación, controlador del juego, modelo de dominio y utilidades. El dibujado, la lógica del juego y las entidades van en clases separadas.",
      en: "Four layers: presentation, game controller, domain model and utilities. Rendering, game logic and entities live in separate classes.",
    },
    features: {
      es: [
        "Bucle de juego a 60 FPS en un hilo propio",
        "Máquina de estados: menú, partida, cambio de nivel, fin",
        "Niveles por casillas leídos de ficheros de texto",
        "Movimiento suave con animación por spritesheet",
        "Detección de colisiones",
        "Enemigos con movimiento propio",
        "Objetos: vida extra, +1 de alcance, +1 bomba",
        "Puerta de salida que se desbloquea",
        "Marcador de vidas, bombas, puntos, fase y tiempo",
        "Efectos de sonido",
      ],
      en: [
        "60 FPS game loop on its own thread",
        "State machine: menu, play, level change, end",
        "Tile-based levels read from text files",
        "Smooth movement with spritesheet animation",
        "Collision detection",
        "Enemies that move on their own",
        "Items: extra life, +1 range, +1 bomb",
        "Exit door that unlocks",
        "HUD with lives, bombs, score, stage and time",
        "Sound effects",
      ],
    },
    featured: true,
    year: "2026",
    github: "https://github.com/josinhoka/fuse-maze",
    video: {
      src: "/images/projects/fuse-maze/gameplay.mp4",
      poster: "/images/projects/fuse-maze/gameplay-poster.webp",
    },
    images: [
      "/images/projects/fuse-maze/menu.webp",
      "/images/projects/fuse-maze/bomba.webp",
      "/images/projects/fuse-maze/explosion.webp",
      "/images/projects/fuse-maze/objeto-vida.webp",
      "/images/projects/fuse-maze/objetos-y-puerta.webp",
      "/images/projects/fuse-maze/puerta-abierta.webp",
    ],
    captions: {
      es: ["Menú de inicio", "Bomba colocada", "Explosión en cruz", "Objeto de vida extra", "Objetos y puerta cerrada", "Puerta de salida abierta"],
      en: ["Start menu", "Bomb placed", "Cross-shaped explosion", "Extra life item", "Items and locked door", "Exit door open"],
    },
    category: "engineering",
  },

  {
    slug: "froggy",
    title: { es: "Froggy · de 2008 a la IA", en: "Froggy · from 2008 to AI" },
    description: {
      es: "Mi práctica de Java de 2008 y dos versiones nuevas hechas en 2026 con Claude Code a partir del mismo código, cada una con un solo prompt y unos 16 minutos de trabajo del agente. Las tres están en ramas del mismo repositorio para compararlas.",
      en: "My 2008 Java assignment and two new versions built in 2026 with Claude Code from the same code, each from a single prompt and about 16 minutes of agent work. All three live in branches of the same repository so they can be compared.",
    },
    status: { es: "Original de 2008 · versiones con IA de 2026", en: "Original from 2008 · AI versions from 2026" },
    sections: {
      es: [
        {
          title: "Tres versiones del mismo juego",
          body: "En 2008 programé este juego como práctica de la universidad, en Java 1.6 con Swing, y me llevó unas dos semanas. En 2026 lo subí tal cual a GitHub y le pedí a Claude Code dos versiones nuevas, cada una con un solo prompt. Claude Code tardó unos 16 minutos en cada una, incluidas la compilación, las pruebas y un commit por cada hito.\n\n- **2008 · `main`.** Java 1.6 y Swing. Cinco coches, cada uno en su propio hilo, y la velocidad atada a `sleep(40)`. Una vida, un solo cruce y muchas horas de tutorías.\n- **Modernización · `modernizacion-ia`.** Java 21 con Maven, el modelo del juego separado de Swing y un único bucle de paso fijo (1/120 s) en lugar de un hilo por coche. Añade pantallas de inicio y pausa, niveles de 4 a 8 carriles, 3 vidas, récord guardado y 29 pruebas. Los gráficos y los sonidos son los de 2008.\n- **Salto audiovisual · `modernizacion-ia-audiovisual`.** Los vehículos, el escenario, la tipografía y el sonido (un sintetizador de 8 bits) se generan por código, sin ningún archivo de imagen ni de sonido. Añade partículas, textos flotantes, combos, relojes de tiempo extra, tabla de los 5 mejores récords y 41 pruebas.\n\nEl código de 2008 sigue intacto en `main`, y el historial de cada rama muestra los cambios paso a paso.",
        },
        {
          title: "Comparativa",
          body: "| | 2008 | Modernización | Audiovisual |\n|---|---|---|---|\n| Java | 1.6 | 21 | 21 |\n| Movimiento | Un hilo por coche | Un bucle de paso fijo | Igual |\n| Objetivo | Cruzar una vez | Niveles y récord | Niveles, combos y 5 mejores récords |\n| Vidas | 1 | 3 | 3 |\n| Archivos de imagen y sonido | 12 | 12 | 0 |\n| Pruebas | 0 | 29 | 41 |\n| Tiempo de desarrollo | Unas 2 semanas (yo) | Unos 16 min (Claude Code) | Unos 16 min (Claude Code) |\n\n![Las tres versiones, de izquierda a derecha: 2008, modernización y salto audiovisual](/images/projects/froggy/comparativa.webp)",
        },
      ],
      en: [
        {
          title: "Three versions of the same game",
          body: "In 2008 I wrote this game as a university assignment, in Java 1.6 with Swing, and it took me about two weeks. In 2026 I pushed it to GitHub unchanged and asked Claude Code for two new versions, each from a single prompt. Claude Code took about 16 minutes for each one, including compiling, testing and a commit per milestone.\n\n- **2008 · `main`.** Java 1.6 and Swing. Five cars, each on its own thread, and the speed tied to `sleep(40)`. One life, a single crossing and many hours of tutor meetings.\n- **Modernisation · `modernizacion-ia`.** Java 21 with Maven, the game model separated from Swing and a single fixed-step loop (1/120 s) instead of one thread per car. Adds start and pause screens, levels with 4 to 8 lanes, 3 lives, a saved high score and 29 tests. The graphics and sounds are the 2008 ones.\n- **Audiovisual leap · `modernizacion-ia-audiovisual`.** Vehicles, scenery, typeface and sound (an 8-bit synthesizer) are generated in code, with no image or sound files at all. Adds particles, floating texts, combos, extra-time clocks, a top-5 high score table and 41 tests.\n\nThe 2008 code is untouched in `main`, and each branch's history shows the changes step by step.",
        },
        {
          title: "Comparison",
          body: "| | 2008 | Modernisation | Audiovisual |\n|---|---|---|---|\n| Java | 1.6 | 21 | 21 |\n| Movement | One thread per car | One fixed-step loop | Same |\n| Goal | Cross once | Levels and high score | Levels, combos and top-5 scores |\n| Lives | 1 | 3 | 3 |\n| Image and sound files | 12 | 12 | 0 |\n| Tests | 0 | 29 | 41 |\n| Development time | About 2 weeks (me) | About 16 min (Claude Code) | About 16 min (Claude Code) |\n\n![The three versions, left to right: 2008, modernisation and audiovisual leap](/images/projects/froggy/comparativa.webp)",
        },
      ],
    },
    prompts: {
      intro: {
        es: "Estos son los dos prompts, tal cual los escribí. Claude Code los ejecutó de principio a fin.",
        en: "These are the two prompts exactly as I wrote them (in Spanish). Claude Code carried each one out from start to finish.",
      },
      items: [
        {
          title: { es: "Prompt 1 · modernización", en: "Prompt 1 · modernisation" },
          branch: "modernizacion-ia",
          duration: { es: "unos 16 minutos", en: "about 16 minutes" },
          text: "Ahora crea y cámbiate a una nueva rama llamada `modernizacion-ia` a partir de `main`.\n\nEn esta rama quiero demostrar lo que un agente de IA actual puede hacer partiendo de esta práctica de 2008:\n1. Analiza la arquitectura original en `src/frogger/` (clases Main, Juego, Rana, Coche y el sistema de eventos PosicionXListener/PosicionXEvent).\n2. Moderniza el código a Java 21+ con una arquitectura limpia (separando lógica del juego, renderizado y entrada de teclado), corrigiendo posibles problemas de concurrencia o refresco de pantalla, pero reutilizando los sprites GIF y sonidos WAV originales.\n3. Añade mejoras jugables modernas: pantalla de inicio/pausa, sistema de puntuación y récord persistente, niveles de dificultad progresivos (más velocidad/carriles) y una HUD limpia.\n4. Incluye un script o configuración (Maven/Gradle o script actualizado) para compilarlo y ejecutarlo fácilmente hoy en día, y actualiza el `README.md` con una tabla comparativa detallada entre la versión de 2008 (`main`) y esta versión (`modernizacion-ia`).\n\nVe paso a paso, verifica que compila sin errores y haz commits separados por cada hito importante.",
        },
        {
          title: { es: "Prompt 2 · salto audiovisual", en: "Prompt 2 · audiovisual leap" },
          branch: "modernizacion-ia-audiovisual",
          duration: { es: "unos 16 minutos", en: "about 16 minutes" },
          text: "Ahora crea y cámbiate a una nueva rama llamada `modernizacion-ia-audiovisual` a partir de la actual : `modernizacion-ia`.\nPartiendo del estado actual de esta rama, quiero dar un salto audiovisual completo y dejar atrás los recursos estáticos (GIFs y WAVs) de 2008:\n\n1. Rediseño visual procedural (Java2D / Graphics2D):\n   - Reemplaza los sprites GIF de los coches por vehículos vectoriales dibujados por código con detalle (carrocería, parabrisas, faros delanteros con haz de luz, luces de freno, ruedas y distintos tipos: deportivos, camiones o taxis de diferentes colores).\n   - Mejora la carretera y el entorno: añade textura de asfalto, arcenes con relieve, marcas viales más realistas, vegetación o nenúfares animados en la meta y un efecto visual de explosión/partículas cuando la rana es atropellada.\n\n2. Mensajes y feedback visual dinámico:\n   - Añade textos flotantes animados en pantalla (+100 pts, ¡TIEMPO EXTRA!, ¡COMBO!, ¡APLASTADA!) que suban y se desvanezcan suavemente.\n   - Crea pantallas con estilo arcade (Inicio con controles y tabla de récords, Pausa translúcida y Game Over con resumen de estadísticas de la partida) usando una tipografía y paleta de colores coherentes.\n\n3. Sonidos sintetizados (8-bit Chiptune por código):\n   - Sustituye los antiguos archivos .wav generando efectos de sonido retro en tiempo real mediante `javax.sound.sampled` (salto, choque, moneda/puntos, subida de nivel y una breve melodía de victoria/derrota), e incluye una tecla (M) para silenciar/activar el audio.\n\n4. Cierre y comparativa:\n   - Verifica que todo compila y funciona fluido a 60 FPS sin depender de ningún archivo externo .gif o .wav.\n   - Haz commits separados por bloque (gráficos, interfaz/mensajes y audio) y actualiza el `README.md` documentando esta segunda evolución.",
        },
      ],
    },
    video: {
      src: "/images/projects/froggy/audiovisual/gameplay.mp4",
      poster: "/images/projects/froggy/audiovisual/gameplay-poster.webp",
    },
    galleries: [
      {
        title: { es: "Capturas · 2008", en: "Screenshots · 2008" },
        images: ["/images/projects/froggy/2008/partida.webp", "/images/projects/froggy/2008/cruzando.webp"],
        captions: { es: ["La rana en la acera antes de cruzar", "La rana cruza entre los coches"], en: ["The frog on the pavement before crossing", "The frog crossing between cars"] },
      },
      {
        title: { es: "Capturas · modernización", en: "Screenshots · modernisation" },
        images: ["/images/projects/froggy/modernizacion/inicio.webp", "/images/projects/froggy/modernizacion/partida.webp", "/images/projects/froggy/modernizacion/pausa.webp", "/images/projects/froggy/modernizacion/atropello.webp"],
        captions: { es: ["Pantalla de inicio", "Partida en el nivel 3", "Pantalla de pausa", "La rana atropellada"], en: ["Start screen", "Playing level 3", "Pause screen", "The frog run over"] },
        shape: "tall",
      },
      {
        title: { es: "Capturas · salto audiovisual", en: "Screenshots · audiovisual leap" },
        images: ["/images/projects/froggy/audiovisual/inicio.webp", "/images/projects/froggy/audiovisual/partida-combo.webp", "/images/projects/froggy/audiovisual/tiempo-extra.webp", "/images/projects/froggy/audiovisual/pausa.webp", "/images/projects/froggy/audiovisual/nivel-superado.webp", "/images/projects/froggy/audiovisual/atropello.webp", "/images/projects/froggy/audiovisual/game-over.webp"],
        captions: { es: ["Pantalla de inicio con récords y controles", "Combo de cinco avances en el nivel 4", "La rana recoge un reloj de tiempo extra", "Pantalla de pausa", "Nivel superado", "La rana atropellada", "Fin de partida con el resumen"], en: ["Start screen with high scores and controls", "Five-hop combo on level 4", "The frog picks up an extra-time clock", "Pause screen", "Level complete", "The frog run over", "Game over with the summary"] },
        shape: "tall",
      },
    ],
    technologies: ["Java 21", "Java 1.6", "Swing", "Java2D", "javax.sound", "Maven", "JUnit 5", "Claude Code"],
    featured: false,
    year: "2026",
    github: "https://github.com/josinhoka/froggy-2008-vs-ai",
    category: "engineering",
  },
];

function localize(entry: ProjectEntry, lang: Lang): Project {
  return {
    slug: entry.slug,
    title: entry.title[lang],
    description: entry.description[lang],
    technologies: entry.technologies,
    featured: entry.featured,
    year: entry.year,
    github: entry.github,
    private: entry.private,
    privateNote: entry.privateNote?.[lang],
    status: entry.status?.[lang],
    sections: entry.sections?.[lang],
    diagram: entry.diagram,
    features: entry.features?.[lang],
    architecture: entry.architecture?.[lang],
    images: entry.images,
    imagesDark: entry.imagesDark,
    imageShape: entry.imageShape,
    captions: entry.captions?.[lang],
    video: entry.video,
    videos: entry.videos?.map((v) => ({ src: v.src, poster: v.poster, caption: v.caption?.[lang] })),
    galleries: entry.galleries?.map((g) => ({
      title: g.title[lang],
      images: g.images,
      captions: g.captions?.[lang],
      shape: g.shape,
    })),
    prompts: entry.prompts && {
      intro: entry.prompts.intro[lang],
      items: entry.prompts.items.map((p) => ({
        title: p.title[lang],
        branch: p.branch,
        duration: p.duration?.[lang],
        text: p.text,
      })),
    },
    category: entry.category,
  };
}

/** Proyectos visibles, en el idioma dado, del más reciente al más antiguo (el orden de entries desempata). */
export function getProjects(lang: Lang): Project[] {
  return entries
    .filter((e) => !e.hidden)
    .toSorted((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0))
    .map((e) => localize(e, lang));
}

export function getProject(slug: string, lang: Lang): Project | undefined {
  const entry = entries.find((e) => e.slug === slug && !e.hidden);
  return entry && localize(entry, lang);
}
