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

/** Forma de las tarjetas de una galería: apaisadas, de móvil (412×860) o casi cuadradas (1080×1240). */
export type GalleryShape = "wide" | "phone" | "tall";

/** Vídeo corto en bucle (mp4 H.264), con su póster y un pie opcional. */
export interface ProjectVideoItem {
  src: string;
  poster?: string;
  caption?: string;
}

/** Galería con título propio, para fichas con varias (por ejemplo, una por versión). */
export interface ProjectGalleryItem {
  title: string;
  images: string[];
  captions?: string[];
  shape?: GalleryShape;
}

/** Prompt usado con un agente de IA, tal cual se escribió. */
export interface ProjectPrompt {
  title: string;
  /** Rama o resultado al que dio lugar. */
  branch?: string;
  /** Cuánto tardó el agente, en texto («unos 16 minutos»). */
  duration?: string;
  text: string;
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
  imageShape?: GalleryShape;
  /** Pie de cada imagen, en el mismo orden que images. Sin él se usa el nombre del archivo. */
  captions?: L<string[]>;
  /** Vídeo corto en bucle (mp4 H.264) y la imagen que se ve mientras carga. */
  video?: { src: string; poster?: string };
  /** Varios vídeos, uno junto a otro (por ejemplo, para comparar versiones). */
  videos?: { src: string; poster?: string; caption?: L }[];
  /** Varias galerías con título; se pintan después de images. */
  galleries?: { title: L; images: string[]; captions?: L<string[]>; shape?: GalleryShape }[];
  /** Prompts usados, con un texto de entrada. El prompt se muestra tal cual en los dos idiomas. */
  prompts?: { intro: L; items: { title: L; branch?: string; duration?: L; text: string }[] };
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
  imageShape?: GalleryShape;
  captions?: string[];
  video?: { src: string; poster?: string };
  videos?: ProjectVideoItem[];
  galleries?: ProjectGalleryItem[];
  prompts?: { intro: string; items: ProjectPrompt[] };
  category?: ProjectCategory;
}
