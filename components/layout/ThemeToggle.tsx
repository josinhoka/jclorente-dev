import { Moon, Sun } from "lucide-react";
import { getDictionary } from "@/data/ui";
import type { Lang } from "@/lib/i18n";

// Botón sin lógica de React: el clic lo atiende el script del tema de app/[lang]/layout.tsx
// (por el atributo data-theme-toggle), y el icono y el texto se eligen con CSS (dark:).
export default function ThemeToggle({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).theme;

  return (
    <button
      type="button"
      data-theme-toggle
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted hover:text-accent hover:border-accent/50 transition-colors"
    >
      <Sun aria-hidden className="hidden dark:block h-4.5 w-4.5" />
      <Moon aria-hidden className="dark:hidden h-4.5 w-4.5" />
      <span className="sr-only dark:hidden">{t.toDark}</span>
      <span className="sr-only hidden dark:inline">{t.toLight}</span>
    </button>
  );
}
