import type { L } from "@/lib/i18n";

export type ProjectCategory =
  | "ai"
  | "backend"
  | "automation"
  | "engineering";

/** Apartado de texto de un caso práctico. body es markdown (listas, negritas, enlaces). */
export interface ProjectSection {
  title: string;
  body: string;
}

/** Diagramas disponibles (componentes en components/projects/diagrams). */
export type ProjectDiagram = "7rings";

/** Proyecto tal como se guarda en data/projects.ts (textos en los dos idiomas). */
export interface ProjectEntry {
  slug: string;
  title: L;
  description: L;
  technologies: string[];
  featured: boolean;
  /** Oculto en todas las listas y sin página propia (se conserva por si se quiere recuperar). */
  hidden?: boolean;
  year: string;
  github?: string;
  private?: boolean;
  /** Texto bajo «Repositorio privado». Sin él: «Herramienta interna de empresa». */
  privateNote?: L;
  status?: L;
  /** Apartados del caso práctico, entre el resumen y las funcionalidades. */
  sections?: L<ProjectSection[]>;
  diagram?: ProjectDiagram;
  features?: L<string[]>;
  architecture?: L;
  images?: string[];
  /** Versiones en modo oscuro de images (mismo orden), si las hay. */
  imagesDark?: string[];
  /** "phone": capturas verticales de móvil (tarjetas más estrechas). Por defecto, apaisadas. */
  imageShape?: "wide" | "phone";
  /** Pie de cada imagen, en el mismo orden que images. Sin él se usa el nombre del archivo. */
  captions?: L<string[]>;
  /** Vídeo corto en bucle (mp4 H.264) y la imagen que se ve mientras carga. */
  video?: { src: string; poster?: string };
  category?: ProjectCategory;
}

/** Proyecto ya traducido, listo para pintar. */
export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  featured: boolean;
  year: string;
  github?: string;
  private?: boolean;
  privateNote?: string;
  status?: string;
  sections?: ProjectSection[];
  diagram?: ProjectDiagram;
  features?: string[];
  architecture?: string;
  images?: string[];
  imagesDark?: string[];
  imageShape?: "wide" | "phone";
  captions?: string[];
  video?: { src: string; poster?: string };
  category?: ProjectCategory;
}
