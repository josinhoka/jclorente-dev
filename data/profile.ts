import type { L } from "@/lib/i18n";

export const profile = {
  name: "José Carlos Lorente García",

  shortName: "José Carlos Lorente",

  headline: {
    es: "Desarrollador backend y full\u00A0stack\u00A0· IA\u00A0aplicada\u00A0· Ciberseguridad",
    en: "Backend & Full\u00A0Stack\u00A0Developer\u00A0· Applied\u00A0AI\u00A0· Cybersecurity",
  } satisfies L,

  description: {
    es: "Desarrollo aplicaciones web con Java, Laravel y Python usando Claude Code, y cada cambio pasa por tests y una prueba en navegador antes de publicarse. Antes, ocho años en sistemas y soporte para Inditex y General Electric.",
    en: "I build web applications with Java, Laravel and Python using Claude Code, and every change goes through tests and a browser check before it ships. Before that, eight years in systems and support for Inditex and General Electric.",
  } satisfies L,

  tagline: "Java · Spring Boot · PHP · Laravel · Python · TypeScript · Next.js",

  github: "https://github.com/josinhoka",

  linkedin: "https://linkedin.com/in/josé-carlos-lorente-93b78341",

  email: "josinhoka@gmail.com",

  location: {
    es: "Valencia, España",
    en: "Valencia, Spain",
  } satisfies L,
};
