"use client";

import { usePathname } from "next/navigation";
import { getDictionary } from "@/data/ui";
import { locales, localePath, stripLang, type Lang } from "@/lib/i18n";

// ES | EN: enlaza a la misma página en el otro idioma.
// Con <a> y no con <Link>: cada idioma tiene su propio layout raíz (app/[lang]/layout.tsx), así que cambiar de
// idioma es cargar una página nueva. Con <Link>, React pintaba el layout nuevo en el navegador, con el script del
// tema dentro, y en desarrollo avisaba de que un <script> pintado así no se ejecuta.
export default function LanguageSwitcher({ lang }: { lang: Lang }) {
  const path = stripLang(usePathname() || "/");
  const t = getDictionary(lang).language;

  return (
    <div
      role="group"
      aria-label={t.label}
      className="inline-flex h-9 items-center rounded-lg border border-line p-0.5 text-xs font-semibold"
    >
      {locales.map((l) =>
        l === lang ? (
          <span
            key={l}
            aria-current="true"
            className="rounded-md bg-surface-2 px-2 py-1.5 uppercase text-fg"
          >
            {l}
          </span>
        ) : (
          <a
            key={l}
            href={localePath(l, path)}
            hrefLang={l}
            lang={l}
            title={t.switchTo}
            className="rounded-md px-2 py-1.5 uppercase text-muted hover:text-accent"
          >
            {l}
          </a>
        ),
      )}
    </div>
  );
}
