import type { L, Lang } from "@/lib/i18n";
import type { Experience, ExperienceEntry } from "@/types/experience";

const software: ExperienceEntry[] = [
  {
    company: { es: "Proyectos propios", en: "Personal Projects" },
    role: {
      es: "Desarrollador full stack con IA",
      en: "Full Stack Developer with AI",
    },
    start: "2024",
    end: "present",
    location: "Pto. Sagunto",
    description: {
      es: "Tres aplicaciones desarrolladas con **Claude Code**: **7rings** (aprendizaje de alemán, en uso diario en casa), **Waterman** (gestión de una escuela de deportes náuticos) y **Charla** (conversación por voz con IA local). Antes, una API con **Java, Spring Boot y Kafka** y un motor de juego 2D en Java puro.",
      en: "Three applications built with **Claude Code**: **7rings** (German learning, used daily at home), **Waterman** (management for a water sports school) and **Charla** (voice conversation with a local AI). Before that, an API with **Java, Spring Boot and Kafka** and a 2D game engine in plain Java.",
    },
    technologies: ["Claude Code", "Java", "Spring Boot", "Laravel", "Python", "SQL", "Kafka", "Git"],
  },
  {
    company: "CINFO",
    role: {
      es: "Sistemas y soporte web",
      en: "Systems Administration & Web Support",
    },
    start: "2021",
    end: "2021",
    location: "La Coruña",
    description: {
      es: "**Resolución de incidencias** en la plataforma de vídeo Tiivii y en webs de alta disponibilidad. Despliegue de servicios en **Docker** sobre Linux, programación de cámaras automáticas para retransmisiones y gestión de usuarios con LDAP.",
      en: "**Resolved incidents** on the Tiivii video platform and high-availability websites. Deployed services in **Docker** on Linux, programmed automated cameras for live broadcasts and managed users with LDAP.",
    },
    technologies: ["Linux", "Docker", "AWS", "PHP", "REST APIs", "LDAP"],
  },
  {
    company: "T-Systems / Inditex",
    role: {
      es: "Ingeniero de sistemas logísticos y automatización",
      en: "Automation & Logistics Systems Engineer",
    },
    start: "2015",
    end: "2020",
    location: "La Coruña",
    description: {
      es: "Soporte a los sistemas de gestión de almacenes (SGA) de Inditex: **incidencias diarias con los equipos de almacén**. Desarrollé en Java una herramienta interna que crea las posiciones de stock con consultas SQL; su resolución pasó **de días a minutos**. Automaticé tareas con Python y AWK y supervisé servidores Red Hat Linux.",
      en: "Supported Inditex's warehouse management systems (WMS): **daily incidents with warehouse teams**. I built an internal Java tool that creates stock positions with SQL queries; resolving them went **from days to minutes**. Automated tasks with Python and AWK and monitored Red Hat Linux servers.",
    },
    technologies: ["Java", "Spring Boot", "Red Hat Linux", "DB2", "SQL", "Python", "AWK", "Jira"],
  },
  {
    company: "Softtek / General Electric",
    role: {
      es: "Sistemas y soporte eBusiness",
      en: "Systems Administration & eBusiness Support",
    },
    start: "2013",
    end: "2015",
    location: "La Coruña",
    description: {
      es: "Soporte a aplicaciones financieras de General Electric, coordinado con equipos de desarrollo en México y China. Escribí scripts de supervisión y **consultas SQL sobre Oracle** para detectar cuellos de botella en los procesos batch.",
      en: "Supported General Electric financial applications, working with development teams in Mexico and China. Wrote monitoring scripts and **SQL queries on Oracle** to spot bottlenecks in batch processes.",
    },
    technologies: ["SQL", "Oracle", "PowerShell", "Windows Server", "Excel"],
  },
];

const operations: ExperienceEntry[] = [
  {
    company: { es: "Mallorca Kiteboarding y Federación de Vela", en: "Mallorca Kiteboarding & Sailing Federation" },
    role: {
      es: "Instructor de vela y coordinador logístico",
      en: "Sailing Instructor & Logistics Coordinator",
    },
    start: "2022",
    end: "2024",
    location: { es: "Varias sedes", en: "Various locations" },
    description: {
      es: "Clases de vela y kite a grupos de distinto nivel. Coordinación logística en competiciones nacionales e internacionales; asistente del comité de regatas y responsable de la línea de llegada en el **Campeonato de Europa de Formula Kite 2024**.",
      en: "Taught sailing and kitesurfing to groups of mixed levels. Handled logistics at national and international competitions; race committee assistant and finish line manager at the **2024 Formula Kite European Championship**.",
    },
    technologies: [
      { es: "Formación", en: "Teaching" },
      { es: "Logística", en: "Logistics" },
      { es: "Comité de regatas", en: "Race Committee" },
    ],
  },
];

const text = (value: string | L, lang: Lang) => (typeof value === "string" ? value : value[lang]);

function localize(entry: ExperienceEntry, lang: Lang): Experience {
  return {
    company: text(entry.company, lang),
    role: entry.role[lang],
    start: entry.start,
    end: entry.end,
    location: text(entry.location, lang),
    description: entry.description[lang],
    technologies: entry.technologies.map((t) => text(t, lang)),
  };
}

export function getSoftwareExperience(lang: Lang): Experience[] {
  return software.map((e) => localize(e, lang));
}

export function getOperationsExperience(lang: Lang): Experience[] {
  return operations.map((e) => localize(e, lang));
}
