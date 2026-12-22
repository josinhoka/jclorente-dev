import type { L } from "@/lib/i18n";
import type { ProjectCategory } from "@/types/project";

export const PROJECT_CATEGORIES: Record<ProjectCategory, L> = {
  ai: { es: "Aplicaciones con IA", en: "AI Applications" },

  backend: { es: "Aplicaciones backend", en: "Backend Applications" },

  automation: { es: "Automatización de procesos", en: "Business Automation" },

  engineering: { es: "Ingeniería de software", en: "Software Engineering" },
};
