// ============================================================
// PROJECTS DATA — Edit this array to add/remove/reorder projects
// Each entry renders as a card in the #projects section.
// To add a project: copy an entry, fill in your data.
// To remove one: delete or comment out the entry.
// 
// Required fields per project:
//   id: unique string
//   category: "professional" | "academic" | "personal"
//   title: { es, en }
//   description: { es, en }        — short text shown on the card
//   long: { es, en }               — longer text shown when expanded
//   year: string
//   role: { es, en }
//   image: path or "images/myPics/logo-2.png" as placeholder
//   links: { github, itchio, steam, external, website } — set null if not available
//   tags: array of strings (max 4 — renderer also slices to 4)
//
// Filters use `category`. Renderer groups by category for "all",
// or shows one category when a filter is active.
// ============================================================

const projectsData = [
  // ========== PROFESSIONAL ==========
  {
    id: "poblarte",
    category: "professional",
    title: {
      es: "PoblARte — Realidad Aumentada",
      en: "PoblARte — Augmented Reality"
    },
    description: {
      es: "App de Realidad Aumentada (Android/iOS) para poner en valor el patrimonio cultural. Liderada por INVELON.",
      en: "Augmented Reality app (Android/iOS) showcasing cultural heritage. Led by INVELON."
    },
    long: {
      es: "Product & technical lead de una aplicación de Realidad Aumentada que acerca el patrimonio cultural al público. Lideré la definición de requisitos con el Ayuntamiento de Belmonte de Miranda, coordiné la integración de UI y la supervisión de arte, y gestioné el lanzamiento en Google Play y App Store. Proyecto financiado por MITECO (TED/1358/2021) con la colaboración del grupo LLABOR de la Universidad de Oviedo.",
      en: "Product & technical lead of an Augmented Reality app that brings cultural heritage closer to the public. I led requirements definition with Belmonte de Miranda's town hall, coordinated UI integration and art supervision, and managed the Google Play and App Store launches. Project funded by MITECO (TED/1358/2021) with the LLABOR group of Universidad de Oviedo."
    },
    year: "2025",
    role: {
      es: "Product & Technical Lead, Unity Developer",
      en: "Product & Technical Lead, Unity Developer"
    },
    image: "images/myPics/poblarte-screenshot.png",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://play.google.com/store/apps/details?id=com.invelon.TTPoblarte&hl=es"
    },
    tags: ["AR", "Unity", "Android", "iOS"]
  },
  {
    id: "funper",
    category: "professional",
    title: {
      es: "FUNPER — Rehabilitación con IA y VR",
      en: "FUNPER — AI & VR Rehabilitation"
    },
    description: {
      es: "Sistema gamificado de rehabilitación para parálisis cerebral. IA + visión artificial + VR. Premio IA de AEMETIC 2024.",
      en: "Gamified rehab system for cerebral palsy. AI + computer vision + VR. AEMETIC AI Prize 2024."
    },
    long: {
      es: "Desarrollé el sistema FUNPER en ITCL junto a Fundación Personas y la Universidad de Jaén: una herramienta terapéutica que combina IA y realidad virtual para la rehabilitación de extremidades superiores en pacientes con parálisis cerebral. Implementé UI, avatares virtuales, comunicación Docker/MQTT y la capa de gamificación, y lideré las pruebas y el despliegue en Fundación Personas. El proyecto recibió el Premio IA de AEMETIC 2024.",
      en: "I developed FUNPER at ITCL with Fundación Personas and Universidad de Jaén: a therapeutic tool combining AI and virtual reality for upper-limb rehabilitation of cerebral-palsy patients. I implemented the UI, virtual avatars, Docker/MQTT communication and the gamification layer, and led testing and deployment at Fundación Personas. The project won the AEMETIC AI Prize 2024."
    },
    year: "2024",
    role: {
      es: "XR Developer (ITCL)",
      en: "XR Developer (ITCL)"
    },
    image: "images/myPics/funper-screenshot.png",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://fundacionpersonas.es/proyectos/funper/"
    },
    tags: ["VR", "AI", "Rehab", "Serious Game"]
  },
  {
    id: "genius",
    category: "professional",
    title: {
      es: "GENIUS — IA Emocional para Vehículos",
      en: "GENIUS — Emotional AI for Vehicles"
    },
    description: {
      es: "Sistema de IA que reconoce estados emocionales y cognitivos del usuario del vehículo y adapta la cabina. Antolín + ITCL.",
      en: "AI system that reads vehicle occupants' emotional and cognitive states and adapts the cabin. Antolín + ITCL."
    },
    long: {
      es: "Participé en GENIUS (Case I) durante mi etapa en ITCL: un proyecto de 1,95M€ cofinanciado por CDTI y FEDER, liderado por Antolín. El sistema correlaciona datos biométricos con estados cognitivos y emocionales mediante sensores, y actúa sobre iluminación, sonido y aromas para mejorar la experiencia a bordo. Colaboraron también GIB, Infinitia, AITEX e ICAI.",
      en: "I contributed to GENIUS (Case I) during my time at ITCL: a €1.95M project co-funded by CDTI and FEDER and led by Antolín. The system correlates biometric data with cognitive and emotional states via sensors, then adjusts lighting, sound and scents to improve the in-vehicle experience. GIB, Infinitia, AITEX and ICAI also collaborated."
    },
    year: "2024",
    role: {
      es: "XR Developer (ITCL)",
      en: "XR Developer (ITCL)"
    },
    image: "images/myPics/genius-screenshot.png",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://www.antolin.com/es/antolin-lanza-el-proyecto-genius-para-desarrollar-sistemas-basados-en-inteligencia-artificial-que"
    },
    tags: ["AI", "Automotive", "Biometrics", "R&D"]
  },
  {
    id: "vrfp-alta-tension",
    category: "professional",
    title: {
      es: "Simulador VR — Media y Alta Tensión",
      en: "VR Simulator — Medium & High Voltage"
    },
    description: {
      es: "Simulador VR para entrenar mantenimiento en instalaciones de media y alta tensión. Aulas Ateca (Meta Quest 2).",
      en: "VR simulator for training on high/medium voltage maintenance. Aulas Ateca (Meta Quest 2)."
    },
    long: {
      es: "Simulador de Realidad Virtual para el programa Aulas Ateca que moderniza la Formación Profesional en España. Los alumnos practican procedimientos críticos de seguridad: uso de EPIs, reglas de oro, proceso de descargo, mantenimiento en subestaciones y sustitución de componentes en convertidores, todo en un entorno inmersivo seguro y conforme a normativa.",
      en: "VR simulator for the Aulas Ateca program modernizing Spanish vocational training. Students practice critical safety procedures: PPE use, golden rules, discharge process, substation maintenance and converter component replacement, all in a safe, standards-compliant immersive environment."
    },
    year: "2022",
    role: {
      es: "Unity VR Developer",
      en: "Unity VR Developer"
    },
    image: "images/myPics/vrfp-alta-tension.jpg",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://vrfp.es/simuladores/trabajos-en-media-y-alta-tension/"
    },
    tags: ["VR", "Unity", "Meta Quest 2", "FP"]
  },
  {
    id: "vrfp-jardineria",
    category: "professional",
    title: {
      es: "Simulador VR — Jardinería y Forestal",
      en: "VR Simulator — Gardening & Forestry"
    },
    description: {
      es: "Simulador VR para herramientas de jardinería y forestal, plataforma elevadora y EPIs. Aulas Ateca.",
      en: "VR simulator for gardening and forestry tools, aerial platforms and PPE. Aulas Ateca."
    },
    long: {
      es: "Segundo simulador VRFP del programa Aulas Ateca: permite al alumnado practicar de forma segura con herramientas de gasolina y eléctricas, manejar una plataforma elevadora, y familiarizarse con el corte en altura y la gestión del vértigo. Incluye formación en EPIs, protocolos de actuación y tala guiada.",
      en: "Second VRFP simulator of the Aulas Ateca program: students safely practice with petrol and electric tools, operate an aerial platform, and get used to cutting at height and managing vertigo. Includes PPE training, action protocols and guided tree felling."
    },
    year: "2022",
    role: {
      es: "Unity VR Developer",
      en: "Unity VR Developer"
    },
    image: "images/myPics/vrfp-jardineria.jpg",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://vrfp.es/simuladores/jardineria-y-forestal/"
    },
    tags: ["VR", "Unity", "Meta Quest 2", "FP"]
  },

  // ========== ACADEMIC ==========
  {
    id: "hatintime",
    category: "academic",
    title: {
      es: "A Hat In Time — Stand Virtual RA",
      en: "A Hat In Time — AR Virtual Stand"
    },
    description: {
      es: "Escena 3D de RA para demostrar el uso de Realidad Aumentada en marketing y publicidad.",
      en: "AR 3D scene demonstrating Augmented Reality for marketing and advertising."
    },
    long: {
      es: "Proyecto académico en el que modelé, texturicé y animé una escena inspirada en 'A Hat In Time' como demostración de aplicación de Realidad Aumentada para marketing y publicidad. El resultado se publicó en Sketchfab como modelo 3D interactivo.",
      en: "Academic project where I modeled, textured and animated a scene inspired by 'A Hat In Time' as a demonstration of Augmented Reality applied to marketing and advertising. Published on Sketchfab as an interactive 3D model."
    },
    year: "2020",
    role: {
      es: "Artista 3D",
      en: "3D Artist"
    },
    image: "images/myPics/ar_hatintime_work.jpg",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://sketchfab.com/3d-models/ra-scene-virtual-stand-a-hat-in-time-b60c6d69fa144c36ad03ca74a0afd083"
    },
    tags: ["3D Art", "AR", "Sketchfab", "Marketing"]
  },
  {
    id: "tempus-runit",
    category: "academic",
    title: {
      es: "Tempus Runit",
      en: "Tempus Runit"
    },
    description: {
      es: "Endless Run y Trivial para móviles. Productor, diseñador y programador.",
      en: "Endless runner & trivia mobile game. Producer, designer and programmer."
    },
    long: {
      es: "Endless Runner con modo Trivial para dispositivos móviles: el objetivo es obtener la mayor puntuación esquivando y saltando obstáculos. Asumí los roles de productor, diseñador y programador del proyecto, publicado en itch.io.",
      en: "Endless runner with a trivia mode for mobile devices: the goal is to get the highest score while dodging and jumping over obstacles. I took on producer, designer and programmer roles, published on itch.io."
    },
    year: "2020",
    role: {
      es: "Productor, Diseñador & Programador",
      en: "Producer, Designer & Programmer"
    },
    image: "images/myPics/tempus-runit-work.jpg",
    links: {
      github: null,
      itchio: "https://dakkua.itch.io/tempus-runit",
      steam: null,
      external: null
    },
    tags: ["Unity", "Mobile", "Android", "Endless Runner"]
  },
  {
    id: "super-frogger",
    category: "academic",
    title: {
      es: "Super Fr#gger",
      en: "Super Fr#gger"
    },
    description: {
      es: "Recreación del clásico Frogger en .NET sin motor gráfico.",
      en: "Recreation of the classic Frogger in .NET without a game engine."
    },
    long: {
      es: "Videojuego desarrollado sobre el framework .NET sin motor gráfico: una recreación del clásico Frogger de Atari con gráficos actualizados. Fue un ejercicio de programación pura en C# con renderizado propio.",
      en: "Game built on the .NET framework without a game engine: a recreation of the classic Atari Frogger with updated graphics. A pure C# programming exercise with custom rendering."
    },
    year: "2019",
    role: {
      es: "Desarrollador",
      en: "Developer"
    },
    image: "images/myPics/super-frogger-work.jpg",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://www.youtube.com/watch?v=rParZHkI3eY"
    },
    tags: [".NET", "C#", "2D", "Retro"]
  },
  {
    id: "brid-mizmace",
    category: "academic",
    title: {
      es: "Brid Mizmace",
      en: "Brid Mizmace"
    },
    description: {
      es: "Videojuego pixel-art sobre un insecto que busca a su familia.",
      en: "Pixel-art game about a lost insect searching for its family."
    },
    long: {
      es: "Brid es un pequeño insecto que ha perdido a su familia y debe regresar con ellos. El juego destaca por su estética pixel-art colorida que recuerda a los clásicos 8-bits. Desarrollé el diseño y la programación durante su desarrollo.",
      en: "Brid is a small insect that has lost its family and must return to them. The game stands out for its colorful pixel-art aesthetic reminiscent of classic 8-bit titles. I handled design and programming during development."
    },
    year: "2018",
    role: {
      es: "Diseñador & Programador",
      en: "Designer & Programmer"
    },
    image: "images/myPics/brid-mizmace-work.jpg",
    links: {
      github: null,
      itchio: "https://dakkua.itch.io/brief-mizmace",
      steam: null,
      external: null
    },
    tags: ["Unity", "Pixel Art", "2D", "Plataformas"]
  },

  // ========== PERSONAL ==========
  {
    id: "nookling",
    category: "personal",
    title: {
      es: "Nookling: hogar idle acogedor",
      en: "Nookling: A Cozy Idle Home"
    },
    description: {
      es: "Juego idle acogedor para móviles: toca para crear Botones, contrata ayudantes y convierte una habitación vacía en tu pequeño hogar.",
      en: "A cozy mobile idle game: tap to make Buttons, hire helpers and turn an empty room into your own tiny home."
    },
    long: {
      es: "Mi juego móvil publicado en Google Play. Decora cuatro hogares con muebles, plantas y mascotas; los pequeños ayudantes siguen trabajando mientras estás fuera. Acceso anticipado, con compras opcionales y anuncios con recompensa que decides ver.",
      en: "My mobile game, now available on Google Play. Decorate four homes with furniture, plants and pets; little helpers keep working while you're away. In early access, with optional in-app purchases and rewarded ads you choose to watch."
    },
    year: "2026",
    role: {
      es: "Creador & Desarrollador",
      en: "Creator & Developer"
    },
    image: "images/myPics/nookling-gameplay.gif",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://play.google.com/store/apps/details?id=com.dakkua.nookling&hl=es_419",
      website: "https://dakkuadev.github.io/nookling-website/"
    },
    tags: ["Unity", "Mobile", "Idle Game", "Android"]
  },
  {
    id: "bot-horizon",
    category: "personal",
    title: {
      es: "Bot Horizon — Gamificación para bots de Hermes",
      en: "Bot Horizon — Gamification for Hermes bots"
    },
    description: {
      es: "Plugin que convierte a tus bots de Hermes Agent en un pueblo vivo: ganan XP, suben de nivel y desbloquean logros mientras trabajan.",
      en: "A plugin that turns your Hermes Agent bots into a living town: they earn XP, level up and unlock badges while doing their real job."
    },
    long: {
      es: "Bot Horizon convierte tu flota de bots de Hermes Agent en un pueblo vivo: cada bot tiene su propia casa que crece con su nivel y puedes ver en tiempo real qué está haciendo (trabajando, hablando, pensando, durmiendo…). Sus rutinas y crons se convierten en misiones, ganan XP por trabajar, suben de nivel (Piedra → Mítico) y desbloquean insignias. Incluye racha diaria, tienda de sombreros, decoraciones y mascotas con bonificaciones. 100% local y gratuito: sin servidores, sin API keys y sin coste de tokens.",
      en: "Bot Horizon turns your Hermes Agent bot fleet into a living town: every bot gets its own house that grows with its level, and you can watch live what each bot is doing (working, talking, thinking, sleeping…). Their routines and crons become quests, they earn XP for working, level up (Stone → Mythic) and unlock badges. Includes a daily streak, a store with hats, decorations and pets with bonuses. 100% local and free: no servers, no API keys and no token cost."
    },
    year: "2026",
    role: {
      es: "Creador & Desarrollador",
      en: "Creator & Developer"
    },
    image: "images/myPics/bot-horizon-banner.jpg",
    links: {
      github: "https://github.com/DakkuaDev/hermes-bot-horizon",
      itchio: null,
      steam: null,
      external: null
    },
    tags: ["Hermes Agent", "Plugin", "Gamification", "Automation"]
  },
  {
    id: "photomask",
    category: "personal",
    title: {
      es: "PhotoMask",
      en: "PhotoMask"
    },
    description: {
      es: "Juego desarrollado en la Global Game Jam 2026 con Godot Engine.",
      en: "Game developed at Global Game Jam 2026 with Godot Engine."
    },
    long: {
      es: "Nunca Photoshop me había dado tantos problemas... Juego creado durante la Global Game Jam 2026 con Godot Engine, donde en un fin de semana diseñamos, desarrollamos y pulimos una experiencia completa en torno al tema propuesto por la jam.",
      en: "Photoshop never gave me so many problems... Game created during Global Game Jam 2026 with Godot Engine, where in a single weekend we designed, developed and polished a complete experience around the jam's theme."
    },
    year: "2026",
    role: {
      es: "Desarrollador",
      en: "Developer"
    },
    image: "images/myPics/photomask-screenshot.jpg",
    links: {
      github: null,
      itchio: null,
      steam: null,
      external: "https://globalgamejam.org/games/2026/photomask-1"
    },
    tags: ["Godot", "Game Jam", "GGJ 2026", "Windows"]
  },
  {
    id: "worldlabs",
    category: "personal",
    title: {
      es: "Unity WorldLabs.ai API Client Tool",
      en: "Unity WorldLabs.ai API Client Tool"
    },
    description: {
      es: "Middleware para Unity 6 que genera e importa entornos Gaussian Splat desde un prompt.",
      en: "Unity 6 middleware to generate and import Gaussian Splat environments from a prompt."
    },
    long: {
      es: "Herramienta de editor para Unity 6 que integra la API de World Labs: genera entornos 3D Gaussian Splat a partir de un prompt de texto y los importa automáticamente con jerarquía de escena, colliders y coordenadas reales. Publicada como repositorio open-source.",
      en: "Unity 6 editor middleware integrating the World Labs API: generate Gaussian Splat 3D environments from a text prompt and import them automatically with scene hierarchy, collider meshes and real-world coordinates. Published as an open-source repository."
    },
    year: "2025",
    role: {
      es: "Desarrollador Unity",
      en: "Unity Developer"
    },
    image: "images/myPics/worldlabs-screenshot.jpg",
    links: {
      github: "https://github.com/DakkuaDev/unity-worldlabs.ai-API-client-tool",
      itchio: null,
      steam: null,
      external: null
    },
    tags: ["Unity", "C#", "AI", "Gaussian Splat"]
  },
  {
    id: "haunted-mansion",
    category: "personal",
    title: {
      es: "The Haunted Mansion",
      en: "The Haunted Mansion"
    },
    description: {
      es: "Juego de la Indie Dev Jam con Godot Engine 4.0. Desarrollador y coordinador de arte.",
      en: "Indie Dev Jam game with Godot Engine 4.0. Developer and art coordinator."
    },
    long: {
      es: "Desarrollado en la Indie Dev Jam bajo la temática 'Cuando cae la noche', con Godot Engine 4.0. Durante la semana de desarrollo asumí la programación del juego y coordiné al equipo de arte.",
      en: "Developed at the Indie Dev Jam under the theme 'When night falls', with Godot Engine 4.0. During the week-long development I handled game programming and coordinated the art team."
    },
    year: "2023",
    role: {
      es: "Desarrollador & Coordinador de Arte",
      en: "Developer & Art Coordinator"
    },
    image: "images/myPics/the-haunted-mansion-work.jpg",
    links: {
      github: null,
      itchio: "https://dakkuadev.itch.io/the-haunted-mansion",
      steam: null,
      external: null
    },
    tags: ["Godot", "Game Jam", "2D", "Pixel Art"]
  },
  {
    id: "harriet",
    category: "personal",
    title: {
      es: "Harriet: From Slave To Hero",
      en: "Harriet: From Slave To Hero"
    },
    description: {
      es: "Serious game de estrategia por turnos sobre Harriet Tubman. Productor y programador.",
      en: "Turn-based strategy serious game about Harriet Tubman. Producer and programmer."
    },
    long: {
      es: "Serious game de estrategia por turnos desarrollado por KKO Team, centrado en contar experiencias basadas en hechos históricos reales. Nació de nuestro trabajo de fin de grado y lo llevé como productor y programador, gestionando el equipo y el desarrollo del juego sobre la vida de Harriet Tubman.",
      en: "Turn-based strategy serious game developed by KKO Team, focused on telling stories based on real historical events. Born from our university capstone, I took it on as producer and programmer, managing the team and the development of the game about Harriet Tubman's life."
    },
    year: "2021",
    role: {
      es: "Productor & Programador",
      en: "Producer & Programmer"
    },
    image: "images/myPics/harriet-workv2.jpg",
    links: {
      github: null,
      itchio: "https://kko-team.itch.io/harriet-from-slave-to-hero-beta",
      steam: null,
      external: null
    },
    tags: ["Unity", "C#", "Serious Game", "Estrategia"]
  },
  {
    id: "connected",
    category: "personal",
    title: {
      es: "Connected — Global Game Jam",
      en: "Connected — Global Game Jam"
    },
    description: {
      es: "Videojuego de la Global Game Jam 2019 bajo la temática 'Hogar'.",
      en: "Global Game Jam 2019 game under the theme 'Home'."
    },
    long: {
      es: "Pequeño videojuego desarrollado durante la Global Game Jam, evento donde en un fin de semana se desarrolla un juego en torno a una temática — ese año, 'Hogar'. Con la temática como punto de partida, diseñamos y programamos 'Connected' en tiempo récord.",
      en: "A small game developed during Global Game Jam, an event where in one weekend a game is built around a theme — that year, 'Home'. Using the theme as a starting point, we designed and programmed 'Connected' in record time."
    },
    year: "2019",
    role: {
      es: "Desarrollador",
      en: "Developer"
    },
    image: "images/myPics/Connected-work.jpg",
    links: {
      github: null,
      itchio: "https://dakkua.itch.io/connected",
      steam: null,
      external: null
    },
    tags: ["Game Jam", "Unity", "WebGL"]
  }
];

// ============================================================
// FILTER STATE
// ============================================================

let activeFilter = "all";

function setProjectFilter(cat) {
  activeFilter = cat || "all";
  // Update active button styles
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === activeFilter);
  });
  // Re-render
  if (typeof currentLang !== "undefined") {
    renderProjects(currentLang);
  } else {
    renderProjects("es");
  }
}

// ============================================================
// PROJECT RENDERER — renders projects into the DOM
// Called on page load, on language switch, and on filter change.
// Shows a flat grid; when a specific category is active,
// only that category's projects are shown (no headers).
// ============================================================

function renderProjects(lang) {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  let list;
  if (activeFilter === "all") {
    list = projectsData.slice();
    list.sort((a, b) => parseInt(b.year) - parseInt(a.year));
  } else {
    list = projectsData.filter(p => (p.category || "personal") === activeFilter);
    list.sort((a, b) => parseInt(b.year) - parseInt(a.year));
  }

  if (!list.length) {
    container.innerHTML = `<p class="text-center" style="color:#999;padding:30px 0;">${(i18n[lang] && i18n[lang]["projects.empty"]) || "No projects"}</p>`;
    return;
  }

  container.innerHTML = list.map(project => projectCard(project, lang)).join("");
}

function projectCard(project, lang) {
  const title = project.title[lang] || project.title.en;
  const desc = project.description[lang] || project.description.en;
  const longDesc = (project.long && (project.long[lang] || project.long.en)) || "";
  const role = project.role[lang] || project.role.en;

  // Build link buttons for available platforms
  let linksHtml = "";
  if (project.links.github) {
    linksHtml += `<a href="${project.links.github}" target="_blank" class="project-link github" title="GitHub"><i class="fa fa-github"></i></a>`;
  }
  if (project.links.itchio) {
    linksHtml += `<a href="${project.links.itchio}" target="_blank" class="project-link itchio" title="itch.io"><i class="fa fa-gamepad"></i></a>`;
  }
  if (project.links.steam) {
    linksHtml += `<a href="${project.links.steam}" target="_blank" class="project-link steam" title="Steam"><i class="fa fa-steam"></i></a>`;
  }
  if (project.links.external) {
    linksHtml += `<a href="${project.links.external}" target="_blank" class="project-link external" title="${lang === 'es' ? 'Ver proyecto' : 'View project'}"><i class="fa fa-external-link"></i></a>`;
  }
  if (project.links.website) {
    const websiteLabel = (i18n[lang] && i18n[lang]["projects.website"]) || "Game website";
    linksHtml += `<a href="${project.links.website}" target="_blank" rel="noopener noreferrer" class="project-link website" title="${websiteLabel}"><i class="fa fa-globe"></i></a>`;
  }

  // Tags — max 4
  const tagsHtml = (project.tags || []).slice(0, 4)
    .map(t => `<span class="project-tag">${t}</span>`).join("");

  // Expandable long description
  let longHtml = "";
  if (longDesc) {
    const moreLabel = (i18n[lang] && i18n[lang]["projects.read_more"]) || "Read more";
    const lessLabel = (i18n[lang] && i18n[lang]["projects.read_less"]) || "Read less";
    longHtml = `
      <div class="project-long" hidden>${longDesc}</div>
      <button type="button" class="project-more" data-more="${moreLabel}" data-less="${lessLabel}">${moreLabel} <span class="pm-arrow">▾</span></button>
    `;
  }

  return `
    <article class="project-card has-animation animate-in" data-delay="0">
      <div class="project-image">
        <img src="${project.image}" alt="${title}" loading="lazy" onerror="this.src='images/myPics/logo-2.png'">
      </div>
      <div class="project-content">
        <div class="project-meta">
          <span class="project-year">${project.year}</span>
          <span class="project-role">${role}</span>
        </div>
        <h3 class="project-title">${title}</h3>
        <p class="project-description">${desc}</p>
        <div class="project-tags">${tagsHtml}</div>
        ${longHtml}
        <div class="project-links">${linksHtml}</div>
      </div>
    </article>
  `;
}

// ============================================================
// Expand/collapse handler (event delegation — survives re-render)
// ============================================================

document.addEventListener("click", function(e) {
  const btn = e.target.closest(".project-more");
  if (!btn) return;
  const card = btn.closest(".project-card");
  const long = card.querySelector(".project-long");
  if (!long) return;

  const wasHidden = long.hidden;
  long.hidden = !wasHidden;
  // btn.dataset.more = "Read more …", btn.dataset.less = "Read less"
  btn.innerHTML = wasHidden
    ? `${btn.dataset.less} <span class="pm-arrow">▴</span>`
    : `${btn.dataset.more} <span class="pm-arrow">▾</span>`;
  e.preventDefault();
});
