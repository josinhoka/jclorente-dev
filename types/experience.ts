import type { L } from "@/lib/i18n";

/** Experiencia tal como se guarda en data/experience.ts (textos en los dos idiomas). */
export interface ExperienceEntry {
  /** Nombre propio (igual en los dos idiomas) o texto traducible. */
  company: string | L;
  role: L;
  start: string;
  /** Año de fin, o "present" si sigue en curso. Si coincide con start, se muestra un solo año. */
  end: string;
  location: string | L;
  /** Markdown. */
  description: L;
  /** Nombres de tecnologías, o textos traducibles para las habilidades que no son tecnologías. */
  technologies: (string | L)[];
}

/** Experiencia ya traducida, lista para pintar. */
export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  description: string;
  technologies: string[];
}
